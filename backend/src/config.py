"""Application configuration."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Application settings."""

    app_name: str = "Fullstack AI Agent"
    app_version: str = "0.1.0"
    debug: bool = False
    database_url: str = "postgresql://user:password@localhost:5432/ai_agent"
    redis_url: str = "redis://localhost:6379"
    openai_api_key: str = ""
    openai_model: str = "gpt-4"

    class Config:
        env_file = ".env"


settings = Settings()
