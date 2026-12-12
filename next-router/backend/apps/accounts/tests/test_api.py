from django.test import TestCase
from rest_framework.test import APIClient

from ..models import User

TOKEN_URL = "/api/v1/auth/token/"
REFRESH_URL = "/api/v1/auth/token/refresh/"
ME_URL = "/api/v1/auth/me/"
PASSWORD = "correct-horse-battery"


class AuthApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            "driver@example.com", PASSWORD, first_name="Dee", last_name="Driver"
        )

    def obtain(self, password=PASSWORD):
        return self.client.post(
            TOKEN_URL, {"email": "driver@example.com", "password": password}, format="json"
        )

    def test_obtain_token_with_valid_credentials(self):
        response = self.obtain()
        self.assertEqual(response.status_code, 200)
        self.assertIn("access", response.data)
        self.assertIn("refresh", response.data)

    def test_obtain_token_with_wrong_password(self):
        response = self.obtain(password="wrong-password")
        self.assertEqual(response.status_code, 401)

    def test_me_requires_token(self):
        response = self.client.get(ME_URL)
        self.assertEqual(response.status_code, 401)

    def test_me_returns_current_user(self):
        access = self.obtain().data["access"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {access}")
        response = self.client.get(ME_URL)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.data,
            {
                "id": self.user.id,
                "email": "driver@example.com",
                "first_name": "Dee",
                "last_name": "Driver",
            },
        )

    def test_refresh_returns_working_access_token(self):
        refresh = self.obtain().data["refresh"]
        response = self.client.post(REFRESH_URL, {"refresh": refresh}, format="json")
        self.assertEqual(response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        self.assertEqual(self.client.get(ME_URL).data["email"], "driver@example.com")


class UserManagerTests(TestCase):
    def test_create_user_lowercases_email_domain(self):
        user = User.objects.create_user("Jane.Doe@EXAMPLE.COM", PASSWORD)
        self.assertEqual(user.email, "Jane.Doe@example.com")
        self.assertFalse(user.is_staff)
        self.assertFalse(user.is_superuser)

    def test_create_superuser_grants_admin_flags(self):
        admin = User.objects.create_superuser("admin@example.com", PASSWORD)
        self.assertTrue(admin.is_staff)
        self.assertTrue(admin.is_superuser)


FIRST_ADMIN_URL = "/api/v1/auth/first-admin/"


class FirstAdminApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()

    def needs_admin(self):
        response = self.client.get(FIRST_ADMIN_URL)
        self.assertEqual(response.status_code, 200)
        return response.data["needs_admin"]

    def create(self, email="admin@example.com", password=PASSWORD):
        return self.client.post(FIRST_ADMIN_URL, {"email": email, "password": password}, format="json")

    def test_status_needs_admin_on_an_empty_server(self):
        self.assertTrue(self.needs_admin())

    def test_status_needs_admin_while_only_dispatchers_exist(self):
        User.objects.create_user("dispatcher@example.com", PASSWORD)
        self.assertTrue(self.needs_admin())

    def test_status_is_closed_once_a_superuser_exists(self):
        User.objects.create_superuser("admin@example.com", PASSWORD)
        self.assertFalse(self.needs_admin())

    def test_create_returns_tokens_for_a_new_superuser(self):
        response = self.create()
        self.assertEqual(response.status_code, 201)
        admin = User.objects.get(email="admin@example.com")
        self.assertTrue(admin.is_superuser)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        self.assertEqual(self.client.get(ME_URL).data["email"], "admin@example.com")
        refreshed = self.client.post(REFRESH_URL, {"refresh": response.data["refresh"]}, format="json")
        self.assertEqual(refreshed.status_code, 200)
        self.client.credentials()
        self.assertFalse(self.needs_admin())

    def test_create_is_refused_once_an_admin_exists(self):
        self.create()
        response = self.create(email="intruder@example.com")
        self.assertEqual(response.status_code, 409)
        self.assertEqual(User.objects.count(), 1)

    def test_create_rejects_a_weak_password(self):
        response = self.create(password="short")
        self.assertEqual(response.status_code, 400)
        self.assertIn("password", response.data)
        self.assertFalse(User.objects.exists())
        self.assertTrue(self.needs_admin())

    def test_create_rejects_an_invalid_email(self):
        response = self.create(email="not-an-email")
        self.assertEqual(response.status_code, 400)
        self.assertIn("email", response.data)

    def test_create_rejects_the_email_of_an_existing_dispatcher(self):
        User.objects.create_user("dispatcher@example.com", PASSWORD)
        response = self.create(email="dispatcher@example.com")
        self.assertEqual(response.status_code, 400)
        self.assertIn("email", response.data)
        self.assertFalse(User.objects.get(email="dispatcher@example.com").is_superuser)
