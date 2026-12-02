from rest_framework import generics, permissions
from django.contrib.auth.models import User
from .serializers import AdminUserSerializer
class AdminUserCreateView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = AdminUserSerializer
    permission_classes = [permissions.IsAdminUser]
