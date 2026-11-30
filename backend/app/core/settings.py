"""Core application settings and configuration."""

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )

    # Application
    app_name: str = "Tech Test API"
    debug: bool = True

    # Database
    database_url: str = "postgresql+asyncpg://test_admin:Password123@localhost:5432/tech_test_db"

    # CORS - Allow both localhost and 127.0.0.1 for local development
    cors_origins: list[str] = [
        "http://localhost:5173",  # Vite dev server
        "http://127.0.0.1:5173",  # Vite dev server (IP)
        "http://localhost:3000",  # Docker frontend
        "http://127.0.0.1:3000",  # Docker frontend (IP)
    ]


settings = Settings()
