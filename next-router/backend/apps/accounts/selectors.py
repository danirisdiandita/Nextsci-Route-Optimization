from .models import User


def needs_first_admin() -> bool:
    """True until the server has an active superuser. Until then, anyone can create the first admin."""
    return not User.objects.admins().exists()
