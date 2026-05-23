from django.db import models
from django.contrib.auth.models import User


class Course(models.Model):
    code = models.CharField(max_length=20)
    title = models.CharField(max_length=200)
    description = models.TextField()
    instructor = models.CharField(max_length=100)
    schedule = models.CharField(max_length=100)
    branch = models.CharField(max_length=50)
    seat_limit = models.IntegerField()
    credits = models.IntegerField()

    def __str__(self):
        return self.code


class Registration(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    status = models.CharField(max_length=10, default="pending")

    def __str__(self):
        return self.user.username + " - " + self.course.code