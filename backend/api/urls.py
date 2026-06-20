from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.register),
    path('login/', views.login),
    path('logout/', views.logout),
    path('profile/', views.profile),
    path('profile/update/', views.profile_update),
    path('account/<int:account_id>/', views.account),
    path('balance/', views.balance),
    path('deposit/', views.deposit),
    path('withdraw/', views.withdraw),
    path('transfer/', views.transfer),
    path('transactions/', views.transactions),
    path('loan/apply/', views.loan_apply),
    path('loan/status/', views.loan_status),
    path('admin/users/', views.admin_users),
    path('admin/accounts/', views.admin_accounts),
    path('admin/transactions/<int:transaction_id>/', views.admin_transactions),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
