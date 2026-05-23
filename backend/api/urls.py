from django.urls import path
from .views import (
    LoginView,
    CourseListView, CourseCreateView, CourseUpdateView, CourseDeleteView,
    RegistrationCreateView, RegistrationListView, RegistrationUpdateView,
    AdminStatsView,
)

urlpatterns = [
    path("login/", LoginView.as_view()),

    path("courses/", CourseListView.as_view()),
    path("courses/add/", CourseCreateView.as_view()),
    path("courses/<int:pk>/edit/", CourseUpdateView.as_view()),
    path("courses/<int:pk>/delete/", CourseDeleteView.as_view()),

    path("registrations/", RegistrationListView.as_view()),
    path("registrations/create/", RegistrationCreateView.as_view()),
    path("registrations/<int:pk>/", RegistrationUpdateView.as_view()),

    path("admin/stats/", AdminStatsView.as_view()),
]