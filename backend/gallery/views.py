from rest_framework import viewsets, permissions
from rest_framework.parsers import MultiPartParser,FormParser,JSONParser
from .models import GalleryItem
from .serializers import GallerySerializer
class GalleryViewSet(viewsets.ModelViewSet):
    queryset=GalleryItem.objects.all()
    serializer_class=GallerySerializer
    parser_classes=[MultiPartParser,FormParser,JSONParser]
    def get_permissions(self):
        return [permissions.AllowAny()] if self.action in ['list','retrieve'] else [permissions.IsAdminUser()]
