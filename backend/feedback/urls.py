from django.urls import path
from .views import FeedbackListCreateView, FeedbackDetailView
urlpatterns=[path('',FeedbackListCreateView.as_view()),path('<int:pk>/',FeedbackDetailView.as_view())]
