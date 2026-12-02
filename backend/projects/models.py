from django.db import models
class Project(models.Model):
    STATUS_CHOICES=[('Ongoing','Ongoing'),('Completed','Completed'),('Upcoming','Upcoming')]
    title=models.CharField(max_length=220)
    category=models.CharField(max_length=120,blank=True)
    short_description=models.CharField(max_length=320,blank=True)
    description=models.TextField()
    objectives=models.TextField(blank=True)
    location=models.CharField(max_length=180,blank=True)
    status=models.CharField(max_length=20,choices=STATUS_CHOICES,default='Ongoing')
    cover_image=models.ImageField(upload_to='projects/',blank=True,null=True)
    is_featured=models.BooleanField(default=False)
    created_at=models.DateTimeField(auto_now_add=True)
    updated_at=models.DateTimeField(auto_now=True)
    class Meta: ordering=['-created_at']
    def __str__(self): return self.title
