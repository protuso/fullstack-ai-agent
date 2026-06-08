"""Agent tests."""

import pytest
from fastapi.testclient import TestClient

from src.main import app

client = TestClient(app)


def test_create_agent():
    """Test creating an agent."""
    response = client.post(
        "/api/agents/",
        json={
            "name": "Test Agent",
            "description": "A test agent",
        },
    )
    assert response.status_code == 201
    assert response.json()["name"] == "Test Agent"


def test_get_agent():
    """Test getting an agent."""
    response = client.get("/api/agents/agent-1")
    assert response.status_code == 200
    assert response.json()["id"] == "agent-1"
