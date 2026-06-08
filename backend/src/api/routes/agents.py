"""Agent routes."""

from typing import List

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

router = APIRouter()


class Agent(BaseModel):
    """Agent model."""

    id: str
    name: str
    description: str
    status: str = "active"


class CreateAgentRequest(BaseModel):
    """Create agent request."""

    name: str
    description: str


@router.post("/", response_model=Agent, status_code=status.HTTP_201_CREATED)
async def create_agent(request: CreateAgentRequest) -> Agent:
    """Create a new agent."""
    # TODO: Implement agent creation
    return Agent(
        id="agent-1",
        name=request.name,
        description=request.description,
        status="active",
    )


@router.get("/{agent_id}", response_model=Agent)
async def get_agent(agent_id: str) -> Agent:
    """Get agent by ID."""
    # TODO: Implement get agent
    return Agent(
        id=agent_id,
        name="Sample Agent",
        description="Sample agent description",
        status="active",
    )


@router.get("/", response_model=List[Agent])
async def list_agents() -> List[Agent]:
    """List all agents."""
    # TODO: Implement list agents
    return []


@router.put("/{agent_id}", response_model=Agent)
async def update_agent(agent_id: str, request: CreateAgentRequest) -> Agent:
    """Update agent."""
    # TODO: Implement update agent
    return Agent(
        id=agent_id,
        name=request.name,
        description=request.description,
        status="active",
    )


@router.delete("/{agent_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_agent(agent_id: str) -> None:
    """Delete agent."""
    # TODO: Implement delete agent
    pass
