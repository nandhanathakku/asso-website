from django.urls import path
from .views import AdminUserCreateView
urlpatterns = [path('admins/', AdminUserCreateView.as_view(), name='create-admin')]
