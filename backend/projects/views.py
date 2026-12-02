from rest_framework import viewsets, permissions
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from .models import Project
from .serializers import ProjectSerializer
class ProjectViewSet(viewsets.ModelViewSet):
    queryset=Project.objects.all()
    serializer_class=ProjectSerializer
    parser_classes=[MultiPartParser,FormParser,JSONParser]
    def get_permissions(self):
        if self.action in ['list','retrieve']:
            return [permissions.AllowAny()]
        return [permissions.IsAdminUser()]
    def get_queryset(self):
        qs=super().get_queryset()
        featured=self.request.query_params.get('featured')
        if featured=='true': qs=qs.filter(is_featured=True)
        return qs
