from rest_framework import serializers
from .models import Feedback
class FeedbackSerializer(serializers.ModelSerializer):
    class Meta:
        model=Feedback
        fields='__all__'
        read_only_fields=['created_at','is_read']
class FeedbackAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model=Feedback
        fields='__all__'
        read_only_fields=['created_at','name','email','phone','subject','message']
