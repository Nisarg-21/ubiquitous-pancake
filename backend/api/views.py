from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.generics import (
    ListAPIView, CreateAPIView, UpdateAPIView, DestroyAPIView
)
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.exceptions import ValidationError
from .serializers import (
    LoginSerializer, CourseSerializer, RegistrationSerializer, CourseWriteSerializer
)
from .models import Course, Registration


class LoginView(TokenObtainPairView):
    serializer_class = LoginSerializer


class CourseListView(ListAPIView):
    serializer_class = CourseSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Course.objects.all()
        search = self.request.query_params.get("search")
        branch = self.request.query_params.get("branch")
        limit = self.request.query_params.get("limit")
        if search:
            queryset = queryset.filter(code__icontains=search)
        if branch and branch != "All":
            queryset = queryset.filter(branch=branch)
        if limit:
            queryset = queryset[:int(limit)]
        return queryset


class CourseCreateView(CreateAPIView):
    serializer_class = CourseWriteSerializer
    permission_classes = [IsAdminUser]


class CourseUpdateView(UpdateAPIView):
    serializer_class = CourseWriteSerializer
    permission_classes = [IsAdminUser]
    queryset = Course.objects.all()


class CourseDeleteView(DestroyAPIView):
    permission_classes = [IsAdminUser]
    queryset = Course.objects.all()


class RegistrationCreateView(CreateAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [IsAuthenticated]

    def perform_create(self, serializer):
        course = serializer.validated_data["course"]
        if Registration.objects.filter(user=self.request.user, course=course).exists():
            raise ValidationError("Already registered for this course")
        serializer.save(user=self.request.user)


class RegistrationListView(ListAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        mine = self.request.query_params.get("mine")
        if user.is_staff and not mine:
            queryset = Registration.objects.all()
        else:
            queryset = Registration.objects.filter(user=user)
        course_id = self.request.query_params.get("course")
        if course_id:
            queryset = queryset.filter(course=course_id)
        return queryset


class RegistrationUpdateView(UpdateAPIView):
    serializer_class = RegistrationSerializer
    permission_classes = [IsAdminUser]
    queryset = Registration.objects.all()

    def perform_update(self, serializer):
        new_status = self.request.data.get("status")
        if new_status in ["pending", "accepted", "rejected"]:
            serializer.save(status=new_status)


class AdminStatsView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        return Response({
            "total_courses": Course.objects.count(),
            "total_registrations": Registration.objects.count(),
            "pending": Registration.objects.filter(status="pending").count(),
            "accepted": Registration.objects.filter(status="accepted").count(),
            "rejected": Registration.objects.filter(status="rejected").count(),
        })