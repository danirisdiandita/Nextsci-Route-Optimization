from django.core.exceptions import ValidationError
from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken

from ..selectors import needs_first_admin
from ..services import AdminAlreadyExists, create_first_admin
from .serializers import FirstAdminSerializer, UserSerializer


@api_view(["GET"])
def me(request):
    return Response(UserSerializer(request.user).data)


class FirstAdminView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        return Response({"needs_admin": needs_first_admin()})

    def post(self, request):
        serializer = FirstAdminSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        try:
            admin = create_first_admin(**serializer.validated_data)
        except AdminAlreadyExists:
            return Response(
                {"detail": "The master admin already exists. Sign in instead."},
                status=status.HTTP_409_CONFLICT,
            )
        except ValidationError as error:
            return Response(error.message_dict, status=status.HTTP_400_BAD_REQUEST)
        refresh = RefreshToken.for_user(admin)
        return Response(
            {"access": str(refresh.access_token), "refresh": str(refresh)},
            status=status.HTTP_201_CREATED,
        )
