# Contributing to Fullstack AI Agent

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing.

## Code of Conduct

Please be respectful and inclusive in all interactions.

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported in Issues
2. Provide a clear title and description
3. Include code samples, screenshots, and environment details
4. Describe the expected vs. actual behavior

### Suggesting Enhancements

1. Use a clear and descriptive title
2. Provide a step-by-step description
3. Provide specific examples to demonstrate the steps
4. Describe the current behavior and expected behavior

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit with clear messages (`git commit -m 'Add amazing feature'`)
5. Push to your fork
6. Open a Pull Request with a clear description

## Development Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Frontend

```bash
cd frontend
npm install
```

## Code Style

### Python
- Follow PEP 8
- Use type hints
- Format with Black: `black .`
- Lint with flake8: `flake8 .`

### JavaScript/TypeScript
- Use ESLint
- Run `npm run lint`
- Format with Prettier

## Testing

Before submitting a PR:
- Run backend tests: `pytest`
- Run frontend tests: `npm test`
- Ensure all tests pass

## Documentation

Update documentation for:
- New features
- API changes
- Breaking changes

## License

By contributing, you agree that your contributions will be licensed under the GPLv3 License.
