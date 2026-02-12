# DSPy Studio

A visual pipeline builder for the DSPy (Declarative Self-improving Python) framework.

## Features

- **Pipeline Builder**: Drag-and-drop node editor using React Flow
- **Signature Editor**: Visually define input/output schemas
- **Dataset Manager**: Upload and manage training/dev/test datasets
- **Optimizer**: Configure and run DSPy optimizers
- **Evaluation Dashboard**: Analyze performance with detailed metrics
- **Trace Inspector**: Debug pipelines with full prompt/response visibility

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, shadcn/ui, Tailwind CSS
- **State Management**: Zustand, React Query
- **Node Editor**: React Flow
- **Backend**: Next.js API Routes → FastAPI (Python) proxy
- **Database**: PostgreSQL + Prisma ORM
- **Real-time**: Server-Sent Events (SSE)

## Getting Started

### Quick Start with Docker (Recommended)

```bash
# Copy environment variables
cp .env.docker .env

# Edit .env with your API keys
nano .env

# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
# PgAdmin: http://localhost:5050 (admin@dspy.com / admin)
```

For development mode with hot reload:
```bash
docker-compose -f docker-compose.dev.yml up -d
```

See [DOCKER_GUIDE.md](./DOCKER_GUIDE.md) for detailed Docker instructions.

### Manual Installation

#### Prerequisites

- Node.js 18+
- Python 3.9+
- PostgreSQL 14+

#### Frontend Setup

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration

# Set up database
npx prisma migrate dev
npx prisma generate

# Run development server
npm run dev
```

#### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Development

```bash
# Run frontend
npm run dev

# Run type checking
npm run typecheck

# Run linter
npm run lint

# Build for production
npm run build
```

## Project Structure

```
├── app/              # Next.js App Router pages
├── components/       # React components
├── lib/             # Utility functions
├── store/           # Zustand stores
├── types/           # TypeScript type definitions
├── hooks/           # Custom React hooks
├── prisma/          # Database schema and migrations
├── backend/         # Python FastAPI server
├── Dockerfile        # Frontend Docker image
├── Dockerfile.backend  # Backend Docker image
├── Dockerfile.celery  # Celery Worker Docker image
├── docker-compose.yml    # Production configuration
└── docker-compose.dev.yml  # Development configuration
```

## License

MIT
