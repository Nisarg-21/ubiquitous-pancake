from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework import serializers
from .models import Course, Registration

class LoginSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data["name"] = self.user.first_name
        data["is_admin"] = self.user.is_staff
        return data
    



class CourseSerializer(serializers.ModelSerializer):
    enrolled_count = serializers.SerializerMethodField()
    pending_count = serializers.SerializerMethodField()
    user_registration_status = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            "id", "code", "title", "description", "instructor",
            "schedule", "branch", "seat_limit", "credits",
            "enrolled_count", "pending_count", "user_registration_status",
        ]

    def get_enrolled_count(self, course):
        return Registration.objects.filter(course=course, status="accepted").count()

    def get_pending_count(self, course):
        return Registration.objects.filter(course=course, status="pending").count()

    def get_user_registration_status(self, course):
        user = self.context["request"].user
        reg = Registration.objects.filter(course=course, user=user).first()
        if reg:
            return reg.status
        return None
   
class RegistrationSerializer(serializers.ModelSerializer):
    course_code = serializers.CharField(source="course.code", read_only=True)
    course_title = serializers.CharField(source="course.title", read_only=True)
    user_email = serializers.CharField(source="user.username", read_only=True)
    user_name = serializers.CharField(source="user.first_name", read_only=True)

    class Meta:
        model = Registration
        fields = [
            "id", "course", "status",
            "course_code", "course_title",
            "user_email", "user_name",
        ]
        read_only_fields = ["status"]

class CourseWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = [
            "id", "code", "title", "description", "instructor",
            "schedule", "branch", "seat_limit", "credits",
        ]
 