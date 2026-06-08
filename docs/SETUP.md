# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Docker & Docker Compose (optional)
- PostgreSQL 13+ (or use Docker)
- Redis 6+ (or use Docker)

## Local Setup (Without Docker)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment:
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run migrations (when models are implemented):
```bash
alembic upgrade head
```

6. Start the server:
```bash
uvicorn src.main:app --reload
```

Server will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
cp .env.example .env
# Edit .env with your configuration
```

4. Start development server:
```bash
npm start
```

Application will be available at `http://localhost:3000`

## Docker Setup

### Using Docker Compose

Ensure you're in the project root directory and have `.env` configured.

1. Build and start services:
```bash
docker-compose up -d
```

2. Check service status:
```bash
docker-compose ps
```

3. View logs:
```bash
docker-compose logs -f backend  # Or 'frontend', 'postgres', 'redis'
```

4. Stop services:
```bash
docker-compose down
```

### Accessing Services

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- PostgreSQL: `localhost:5432`
- Redis: `localhost:6379`

## Verification

### Backend Health Check

```bash
curl http://localhost:5000/health
```

Expected response:
```json
{"status": "healthy"}
```

### Frontend

Visit `http://localhost:3000` in your browser. You should see the AI Agent dashboard.

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

### Database Connection Issues

1. Verify PostgreSQL is running
2. Check DATABASE_URL in .env
3. Ensure database exists

### Module Not Found Errors

```bash
# Backend
pip install --upgrade -r requirements.txt

# Frontend
rm -rf node_modules package-lock.json
npm install
```

## Next Steps

1. Review [ARCHITECTURE.md](ARCHITECTURE.md) for system design
2. Check [API.md](API.md) for API documentation
3. Implement agent business logic
4. Add tests for new features
