import threading

from django.db import connection
from django.test import TestCase, TransactionTestCase

from ..models import User
from ..services import AdminAlreadyExists, create_first_admin

PASSWORD = "correct-horse-battery"


class CreateFirstAdminTests(TestCase):
    def test_creates_a_superuser(self):
        admin = create_first_admin(email="admin@EXAMPLE.COM", password=PASSWORD)
        self.assertEqual(admin.email, "admin@example.com")
        self.assertTrue(admin.is_superuser)
        self.assertTrue(admin.is_staff)
        self.assertTrue(admin.check_password(PASSWORD))

    def test_refuses_once_an_active_superuser_exists(self):
        User.objects.create_superuser("first@example.com", PASSWORD)
        with self.assertRaises(AdminAlreadyExists):
            create_first_admin(email="second@example.com", password=PASSWORD)
        self.assertFalse(User.objects.filter(email="second@example.com").exists())

    def test_an_inactive_superuser_does_not_count(self):
        User.objects.create_superuser("gone@example.com", PASSWORD, is_active=False)
        admin = create_first_admin(email="admin@example.com", password=PASSWORD)
        self.assertTrue(admin.is_superuser)


class ConcurrentFirstAdminTests(TransactionTestCase):
    def test_two_concurrent_calls_create_one_admin(self):
        start = threading.Barrier(2)
        outcomes = []

        def attempt(email):
            start.wait()
            try:
                create_first_admin(email=email, password=PASSWORD)
                outcomes.append("created")
            except AdminAlreadyExists:
                outcomes.append("refused")
            finally:
                connection.close()

        threads = [threading.Thread(target=attempt, args=(f"admin{n}@example.com",)) for n in range(2)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()

        self.assertEqual(sorted(outcomes), ["created", "refused"])
        self.assertEqual(User.objects.filter(is_superuser=True).count(), 1)
