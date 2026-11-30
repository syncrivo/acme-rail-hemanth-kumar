"""Core configuration package."""

from app.core.database import Base, get_db
from app.core.settings import settings

__all__ = ["Base", "get_db", "settings"]
