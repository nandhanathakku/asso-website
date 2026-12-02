from django.db import models
class GalleryItem(models.Model):
    caption=models.CharField(max_length=220,blank=True)
    image=models.ImageField(upload_to='gallery/')
    created_at=models.DateTimeField(auto_now_add=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return self.caption or f'Gallery photo {self.pk}'
