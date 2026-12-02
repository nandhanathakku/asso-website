from rest_framework import generics, permissions
from .models import Feedback
from .serializers import FeedbackSerializer, FeedbackAdminSerializer
class FeedbackListCreateView(generics.ListCreateAPIView):
    queryset=Feedback.objects.all()
    serializer_class=FeedbackSerializer
    def get_permissions(self):
        return [permissions.AllowAny()] if self.request.method=='POST' else [permissions.IsAdminUser()]
    def get_serializer_class(self):
        return FeedbackSerializer if self.request.method=='POST' else FeedbackAdminSerializer
class FeedbackDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset=Feedback.objects.all()
    serializer_class=FeedbackAdminSerializer
    permission_classes=[permissions.IsAdminUser]
