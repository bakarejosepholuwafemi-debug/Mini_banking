from django.test import TestCase, Client
from django.contrib.auth import get_user_model
from rest_framework import status
from .models import Account

User = get_user_model()


class AuthenticationTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        self.register_data = {
            'first_name': 'John',
            'last_name': 'Doe',
            'username': 'johndoe',
            'email': 'john@example.com',
            'phone': '1234567890',
            'password': 'testpass123',
            'confirm_password': 'testpass123',
        }

    def test_user_registration(self):
        response = self.client.post('/api/register', self.register_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('tokens', response.json())

    def test_user_login(self):
        User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123',
        )
        response = self.client.post('/api/login', {
            'email': 'test@example.com',
            'password': 'testpass123',
        })
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('tokens', response.json())


class BankingTestCase(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user(
            email='test@example.com',
            username='testuser',
            password='testpass123',
        )
        self.account = Account.objects.create(user=self.user, account_number='SBP1234567890')

    def test_account_balance(self):
        response = self.client.get('/api/balance')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
