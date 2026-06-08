# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

API requests require an authorization token:

```
Authorization: Bearer <token>
```

## Endpoints

### Agent

#### Create Agent

```
POST /agents
Content-Type: application/json

{
  "name": "My Agent",
  "description": "Agent description",
  "config": {}
}

Response: 201 Created
{
  "id": "agent-uuid",
  "name": "My Agent",
  "description": "Agent description",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### Get Agent

```
GET /agents/{agent_id}

Response: 200 OK
{
  "id": "agent-uuid",
  "name": "My Agent",
  "description": "Agent description",
  "status": "active",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### List Agents

```
GET /agents?page=1&limit=10

Response: 200 OK
{
  "agents": [
    {
      "id": "agent-uuid",
      "name": "My Agent",
      "status": "active"
    }
  ],
  "total": 1,
  "page": 1
}
```

#### Update Agent

```
PUT /agents/{agent_id}
Content-Type: application/json

{
  "name": "Updated Name",
  "description": "Updated description"
}

Response: 200 OK
```

#### Delete Agent

```
DELETE /agents/{agent_id}

Response: 204 No Content
```

### Tasks

#### Create Task

```
POST /agents/{agent_id}/tasks
Content-Type: application/json

{
  "title": "Task Title",
  "description": "Task description",
  "priority": "high"
}

Response: 201 Created
{
  "id": "task-uuid",
  "title": "Task Title",
  "status": "pending",
  "created_at": "2024-01-01T00:00:00Z"
}
```

#### Execute Task

```
POST /agents/{agent_id}/tasks/{task_id}/execute

Response: 200 OK
{
  "id": "task-uuid",
  "status": "running",
  "result": null
}
```

#### Get Task Status

```
GET /agents/{agent_id}/tasks/{task_id}

Response: 200 OK
{
  "id": "task-uuid",
  "title": "Task Title",
  "status": "completed",
  "result": "Task result data",
  "completed_at": "2024-01-01T00:05:00Z"
}
```

## Error Handling

All errors follow this format:

```
{
  "error": "Error code",
  "message": "Human readable error message",
  "details": {}
}
```

### Common Status Codes

- `200 OK`: Request successful
- `201 Created`: Resource created
- `204 No Content`: Successful deletion
- `400 Bad Request`: Invalid parameters
- `401 Unauthorized`: Missing/invalid token
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error
