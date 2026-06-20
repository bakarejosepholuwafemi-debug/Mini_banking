import uuid
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from .models import User, Account, Transaction, Loan, Notification


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'first_name', 'last_name', 'username', 'email', 'phone', 'profile_picture', 'email_verified', 'created_at']
        read_only_fields = ['id', 'email_verified', 'created_at']


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True)
    confirm_password = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'username', 'email', 'phone', 'password', 'confirm_password']

    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError({'password': 'Passwords must match.'})
        validate_password(attrs['password'])
        return attrs

    def create(self, validated_data):
        validated_data.pop('confirm_password')
        password = validated_data.pop('password')
        user = User.objects.create_user(password=password, **validated_data)
        Account.objects.create(user=user, account_number=self.generate_account_number())
        return user

    def generate_account_number(self):
        prefix = 'SBP'
        while True:
            number = prefix + str(uuid.uuid4().int)[:10]
            if not Account.objects.filter(account_number=number).exists():
                return number


class ProfileUpdateSerializer(serializers.ModelSerializer):
    profile_picture = serializers.ImageField(required=False)

    class Meta:
        model = User
        fields = ['first_name', 'last_name', 'username', 'phone', 'profile_picture']


class AccountSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Account
        fields = ['id', 'user', 'account_number', 'balance', 'status', 'created_at']
        read_only_fields = ['id', 'account_number', 'balance', 'status', 'created_at']


class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = ['id', 'sender_account', 'receiver_account', 'amount', 'transaction_type', 'description', 'reference_number', 'date']
        read_only_fields = ['id', 'reference_number', 'date']


class DepositSerializer(serializers.Serializer):
    amount = serializers.DecimalField(max_digits=12, decimal_places=2)
    description = serializers.CharField(required=False, allow_blank=True)


class WithdrawSerializer(serializers.Serializer):
    amount = serializers.DecimalField(max_digits=12, decimal_places=2)
    description = serializers.CharField(required=False, allow_blank=True)


class TransferSerializer(serializers.Serializer):
    receiver_account = serializers.CharField()
    amount = serializers.DecimalField(max_digits=12, decimal_places=2)
    description = serializers.CharField(required=False, allow_blank=True)


class LoanSerializer(serializers.ModelSerializer):
    class Meta:
        model = Loan
        fields = ['id', 'user', 'amount', 'duration', 'status', 'created_at']
        read_only_fields = ['id', 'status', 'created_at', 'user']


class LoanApplySerializer(serializers.ModelSerializer):
    class Meta:
        model = Loan
        fields = ['amount', 'duration']


class NotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Notification
        fields = ['id', 'title', 'message', 'status', 'created_at']
        read_only_fields = ['id', 'created_at']
