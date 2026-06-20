# Database Models - SmartBank Pro

## User Model
```python
class User(AbstractBaseUser, PermissionsMixin):
    first_name = CharField(max_length=150)
    last_name = CharField(max_length=150)
    username = CharField(max_length=150, unique=True)
    email = EmailField(unique=True)
    phone = CharField(max_length=20, blank=True)
    profile_picture = ImageField(upload_to='profiles/', blank=True, null=True)
    is_active = BooleanField(default=True)
    is_staff = BooleanField(default=False)
    email_verified = BooleanField(default=False)
    created_at = DateTimeField(default=timezone.now)
```

## Account Model
```python
class Account(models.Model):
    user = OneToOneField(User, on_delete=CASCADE, related_name='account')
    account_number = CharField(max_length=20, unique=True)
    balance = DecimalField(max_digits=12, decimal_places=2, default=0)
    status = CharField(max_length=20, choices=[
        ('active', 'Active'),
        ('frozen', 'Frozen'),
        ('closed', 'Closed'),
    ], default='active')
    created_at = DateTimeField(default=timezone.now)
```

## Transaction Model
```python
class Transaction(models.Model):
    sender_account = CharField(max_length=20, blank=True, null=True)
    receiver_account = CharField(max_length=20)
    amount = DecimalField(max_digits=12, decimal_places=2)
    transaction_type = CharField(max_length=20, choices=[
        ('deposit', 'Deposit'),
        ('withdraw', 'Withdraw'),
        ('transfer', 'Transfer'),
    ])
    description = TextField(blank=True)
    reference_number = CharField(max_length=50, unique=True)
    date = DateTimeField(default=timezone.now)
```

## Loan Model
```python
class Loan(models.Model):
    user = ForeignKey(User, on_delete=CASCADE, related_name='loans')
    amount = DecimalField(max_digits=12, decimal_places=2)
    duration = IntegerField()  # in months
    status = CharField(max_length=20, choices=[
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ], default='pending')
    created_at = DateTimeField(default=timezone.now)
```

## Notification Model
```python
class Notification(models.Model):
    user = ForeignKey(User, on_delete=CASCADE, related_name='notifications')
    title = CharField(max_length=255)
    message = TextField()
    status = CharField(max_length=20, choices=[
        ('unread', 'Unread'),
        ('read', 'Read'),
    ], default='unread')
    created_at = DateTimeField(default=timezone.now)
```

## Relationships

- **User → Account**: One-to-One (automatic account creation on user registration)
- **User → Loan**: One-to-Many (user can have multiple loan applications)
- **User → Notification**: One-to-Many (user receives multiple notifications)
- **Account → Transaction**: Implicit (via account_number)

## Key Features

1. **Custom User Model**: Email-based authentication instead of username
2. **Automatic Account Creation**: Account generated when user registers
3. **Transaction Tracking**: All financial operations recorded
4. **Loan Management**: Track applications and approvals
5. **Notification System**: Alerts for transactions and updates
6. **Status Management**: Account status (active, frozen, closed)
7. **Audit Trail**: All operations have timestamps
