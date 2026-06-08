# Fullstack AI Agent

A comprehensive fullstack application featuring an intelligent AI agent with a modern web interface.

## Features

- **AI Agent Backend**: Intelligent agent powered by AI models
- **Modern Frontend**: React/TypeScript-based user interface
- **API Integration**: RESTful API for agent communication
- **Database Support**: Persistent data storage
- **Real-time Updates**: WebSocket support for live interactions

## Tech Stack

### Backend
- Node.js/Express or Python/FastAPI
- AI/ML framework (LangChain, OpenAI API)
- Database (PostgreSQL, MongoDB)

### Frontend
- React 18+
- TypeScript
- Tailwind CSS
- Axios/Fetch for API calls

## Project Structure

```
.
├── backend/              # Backend application
│   ├── src/
│   ├── tests/
│   ├── requirements.txt
│   └── .env.example
├── frontend/             # Frontend application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env.example
├── docs/                 # Documentation
├── docker-compose.yml    # Docker services
├── .gitignore
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+
- Python 3.9+ (for backend)
- Docker & Docker Compose (optional)

### Installation

1. Clone the repository
```bash
git clone https://github.com/protuso/fullstack-ai-agent.git
cd fullstack-ai-agent
```

2. Set up environment variables
```bash
cp .env.example .env
```

3. Install backend dependencies
```bash
cd backend
pip install -r requirements.txt
```

4. Install frontend dependencies
```bash
cd ../frontend
npm install
```

### Running Locally

#### Backend
```bash
cd backend
python -m uvicorn main:app --reload
```

#### Frontend
```bash
cd frontend
npm start
```

#### Using Docker Compose
```bash
docker-compose up -d
```

## API Documentation

See [docs/API.md](docs/API.md) for detailed API endpoints.

## Development

- **Backend tests**: `cd backend && pytest`
- **Frontend tests**: `cd frontend && npm test`
- **Linting**: `npm run lint` / `flake8`

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## License

This project is licensed under the GNU General Public License v3.0 - see [LICENSE](LICENSE) file for details.

## Contact

For questions or support, please open an issue on GitHub.
