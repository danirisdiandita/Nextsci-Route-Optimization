from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import connection, transaction

from .models import User

# Serializes create_first_admin across connections, so two first visitors cannot both become admin.
FIRST_ADMIN_LOCK = 7_301_640_581


class AdminAlreadyExists(Exception):
    """An active superuser exists, so nobody can create the first admin any more."""


def create_first_admin(*, email: str, password: str) -> User:
    """Creates the master admin while the server has none.

    Raises AdminAlreadyExists once an active superuser exists, and ValidationError with the errors
    under "email" or "password" when the email has an account or the password fails the validators.
    """
    with transaction.atomic():
        with connection.cursor() as cursor:
            cursor.execute("SELECT pg_advisory_xact_lock(%s)", [FIRST_ADMIN_LOCK])
        if User.objects.admins().exists():
            raise AdminAlreadyExists
        email = User.objects.normalize_email(email)
        if User.objects.filter(email=email).exists():
            raise ValidationError({"email": "An account with this email already exists."})
        try:
            validate_password(password, User(email=email))
        except ValidationError as error:
            raise ValidationError({"password": error.error_list}) from error
        return User.objects.create_superuser(email, password)
