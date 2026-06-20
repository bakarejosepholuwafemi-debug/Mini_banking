from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import status, permissions
from rest_framework.decorators import api_view, permission_classes, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from .models import Account, Transaction, Loan, Notification, User
from .serializers import (
    AccountSerializer,
    DepositSerializer,
    LoanApplySerializer,
    LoanSerializer,
    NotificationSerializer,
    ProfileUpdateSerializer,
    RegisterSerializer,
    TransactionSerializer,
    TransferSerializer,
    UserSerializer,
    WithdrawSerializer,
)
from .permissions import IsAdminUser
from uuid import uuid4
from django.utils import timezone


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


def create_notification(user, title, message):
    Notification.objects.create(user=user, title=title, message=message)


def create_transaction(sender_account, receiver_account, amount, transaction_type, description=''):
    return Transaction.objects.create(
        sender_account=sender_account,
        receiver_account=receiver_account,
        amount=amount,
        transaction_type=transaction_type,
        description=description,
        reference_number=str(uuid4()),
        date=timezone.now(),
    )


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token_data = get_tokens_for_user(user)
        return Response({'user': UserSerializer(user).data, 'tokens': token_data}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def login(request):
    email = request.data.get('email')
    password = request.data.get('password')
    user = authenticate(request, email=email, password=password)
    if user is not None:
        token_data = get_tokens_for_user(user)
        return Response({'user': UserSerializer(user).data, 'tokens': token_data})
    return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
def logout(request):
    return Response({'detail': 'Logged out successfully'}, status=status.HTTP_200_OK)


@api_view(['GET'])
def profile(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


@api_view(['PUT'])
@permission_classes([permissions.IsAuthenticated])
@parser_classes([MultiPartParser, FormParser])
def profile_update(request):
    serializer = ProfileUpdateSerializer(request.user, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def account(request):
    account = get_object_or_404(Account, user=request.user)
    serializer = AccountSerializer(account)
    return Response(serializer.data)


@api_view(['GET'])
def balance(request):
    account = get_object_or_404(Account, user=request.user)
    return Response({'balance': account.balance})


@api_view(['POST'])
def deposit(request):
    serializer = DepositSerializer(data=request.data)
    if serializer.is_valid():
        amount = serializer.validated_data['amount']
        description = serializer.validated_data.get('description', '')
        account = get_object_or_404(Account, user=request.user)
        account.balance += amount
        account.save()
        create_transaction(None, account.account_number, amount, 'deposit', description)
        create_notification(request.user, 'Deposit Alert', f'{amount} deposited to your account.')
        return Response({'balance': account.balance})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def withdraw(request):
    serializer = WithdrawSerializer(data=request.data)
    if serializer.is_valid():
        amount = serializer.validated_data['amount']
        description = serializer.validated_data.get('description', '')
        account = get_object_or_404(Account, user=request.user)
        if amount > account.balance:
            return Response({'detail': 'Insufficient funds'}, status=status.HTTP_400_BAD_REQUEST)
        account.balance -= amount
        account.save()
        create_transaction(account.account_number, None, amount, 'withdraw', description)
        create_notification(request.user, 'Withdrawal Alert', f'{amount} withdrawn from your account.')
        return Response({'balance': account.balance})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def transfer(request):
    serializer = TransferSerializer(data=request.data)
    if serializer.is_valid():
        receiver_account_number = serializer.validated_data['receiver_account']
        amount = serializer.validated_data['amount']
        description = serializer.validated_data.get('description', '')
        sender_account = get_object_or_404(Account, user=request.user)
        if amount > sender_account.balance:
            return Response({'detail': 'Insufficient funds'}, status=status.HTTP_400_BAD_REQUEST)
        receiver_account = get_object_or_404(Account, account_number=receiver_account_number)
        sender_account.balance -= amount
        receiver_account.balance += amount
        sender_account.save()
        receiver_account.save()
        create_transaction(sender_account.account_number, receiver_account.account_number, amount, 'transfer', description)
        create_notification(request.user, 'Transfer Alert', f'{amount} transferred to {receiver_account_number}.')
        create_notification(receiver_account.user, 'Transfer Alert', f'{amount} received from {sender_account.account_number}.')
        return Response({'balance': sender_account.balance})
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def transactions(request):
    account = get_object_or_404(Account, user=request.user)
    items = Transaction.objects.filter(models.Q(sender_account=account.account_number) | models.Q(receiver_account=account.account_number)).order_by('-date')
    serializer = TransactionSerializer(items, many=True)
    return Response(serializer.data)


@api_view(['POST'])
def loan_apply(request):
    serializer = LoanApplySerializer(data=request.data)
    if serializer.is_valid():
        loan = serializer.save(user=request.user)
        create_notification(request.user, 'Loan Application', 'Your loan application is under review.')
        return Response(LoanSerializer(loan).data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def loan_status(request):
    loans = Loan.objects.filter(user=request.user).order_by('-created_at')
    serializer = LoanSerializer(loans, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_users(request):
    users = User.objects.all().order_by('-created_at')
    serializer = UserSerializer(users, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_accounts(request):
    accounts = Account.objects.all().order_by('-created_at')
    serializer = AccountSerializer(accounts, many=True)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAdminUser])
def admin_transactions(request):
    transactions = Transaction.objects.all().order_by('-date')
    serializer = TransactionSerializer(transactions, many=True)
    return Response(serializer.data)
