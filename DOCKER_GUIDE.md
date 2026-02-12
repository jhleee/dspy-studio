# DSPy Studio - Docker 배포 가이드

## 개요

DSPy Studio를 Docker와 Docker Compose로 쉽게 배포할 수 있습니다.

## 전제 조건

- Docker Engine 20.10+
- Docker Compose 2.0+

## 빠른 시작

### 1. 환경 변수 설정

```bash
# 환경 변수 파일 복사
cp .env.docker .env

# .env 파일 편집 (API 키 등)
nano .env
```

**필수 환경 변수:**
```env
# OpenAI API Key (선택사항)
OPENAI_API_KEY=sk-...

# Anthropic API Key (선택사항)
ANTHROPIC_API_KEY=sk-ant-...

# NextAuth 시크릿 (운영 환경에서 변경하세요)
NEXTAUTH_SECRET=change-this-in-production-please
```

### 2. Docker Compose로 시작

**개발 모드 (핫 리로드):**
```bash
docker-compose -f docker-compose.dev.yml up -d
```

**프로덕션 모드:**
```bash
docker-compose up -d
```

### 3. 서비스 접근

- **Frontend (Next.js):** http://localhost:3000
- **Backend (FastAPI):** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **PgAdmin (데이터베이스 관리):** http://localhost:5050
  - Email: admin@dspy.com
  - Password: admin

## Docker 서비스

### Frontend (`dspy_frontend`)
- **이미지:** Next.js 18 Alpine 기반
- **포트:** 3000
- **환경:** production/development
- **기능:** React Flow 파이프라인 빌더, UI 인터페이스

### Backend (`dspy_backend`)
- **이미지:** Python 3.11 Slim
- **포트:** 8000
- **환경:** FastAPI with uvicorn
- **기능:** DSPy 실행, API 엔드포인트

### Celery Worker (`dspy_celery_worker`)
- **이미지:** Python 3.11 Slim
- **기능:** 백그라운드 태스크 처리 (최적화, 평가)

### Celery Beat (`dspy_celery_beat`)
- **이미지:** Python 3.11 Slim
- **기능:** 예약 태스크 스케줄링 (프로덕션 전용)

### PostgreSQL (`dspy_postgres`)
- **이미지:** PostgreSQL 15 Alpine
- **포트:** 5432
- **사용자:** dspy
- **비밀번호:** dspy_password
- **데이터베이스:** dspy_studio

### Redis (`dspy_redis`)
- **이미지:** Redis 7 Alpine
- **포트:** 6379
- **기능:** Celery 메시지 브로커 및 결과 저장소

### PgAdmin (`dspy_pgadmin`)
- **이미지:** PgAdmin 4
- **포트:** 5050
- **기능:** 웹 기반 PostgreSQL 관리 (선택사항)

## 명령어

### 서비스 시작
```bash
# 모든 서비스 시작 (백그라운드)
docker-compose up -d

# 개발 모드로 시작
docker-compose -f docker-compose.dev.yml up -d

# 로그 보면서 시작
docker-compose up
```

### 서비스 중지
```bash
# 모든 서비스 중지
docker-compose down

# 볼륨까지 포함해서 완전히 삭제
docker-compose down -v
```

### 로그 확인
```bash
# 모든 서비스 로그
docker-compose logs -f

# 특정 서비스 로그
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f celery_worker
```

### 서비스 재시작
```bash
# 특정 서비스 재시작
docker-compose restart backend
docker-compose restart frontend

# 모든 서비스 재시작
docker-compose restart
```

### 컨테이너 접속
```bash
# Backend 컨테이너 접속
docker-compose exec backend /bin/bash

# Celery worker 컨테이너 접속
docker-compose exec celery_worker /bin/bash

# PostgreSQL 컨테이너 접속
docker-compose exec postgres psql -U dspy -d dspy_studio
```

### 빌드 및 재시작
```bash
# 이미지 재빌드 후 시작
docker-compose up -d --build

# 특정 서비스만 재빌드
docker-compose up -d --build backend
```

## 데이터베이스 관리

### Prisma Migrations 실행 (개발)

```bash
# Frontend 컨테이너에서 실행
docker-compose exec frontend npx prisma migrate dev
docker-compose exec frontend npx prisma generate
```

### PostgreSQL에 직접 접속

```bash
# psql 클라이언트 사용
docker-compose exec postgres psql -U dspy -d dspy_studio

# 또는 로컬 psql 사용
psql -h localhost -p 5432 -U dspy -d dspy_studio
```

### 데이터베이스 덤프

```bash
# 덤프
docker-compose exec postgres pg_dump -U dspy dspy_studio > backup.sql

# 복원
cat backup.sql | docker-compose exec -T postgres psql -U dspy dspy_studio
```

## 볼륨 관리

### 데이터 볼륨 확인
```bash
docker volume ls
```

### 볼륨 삭제 (경고: 데이터 손실)
```bash
docker-compose down -v
docker volume rm dspy_demo_postgres_data dspy_demo_redis_data
```

## 문제 해결

### 포트 충돌
다른 서비스가 포트를 사용 중인 경우 `docker-compose.yml`에서 포트를 변경하세요:

```yaml
services:
  postgres:
    ports:
      - "5433:5432"  # 변경
  frontend:
    ports:
      - "3001:3000"  # 변경
```

### 컨테이너가 시작되지 않음
```bash
# 로그 확인
docker-compose logs backend
docker-compose logs frontend

# 이미지 재빌드
docker-compose up -d --build
```

### 데이터베이스 연결 실패
```bash
# PostgreSQL 상태 확인
docker-compose ps postgres

# 헬스체크 확인
docker-compose exec postgres pg_isready -U dspy

# 로그 확인
docker-compose logs postgres
```

### 디스크 공간 부족
```bash
# Docker 이미지 정리
docker system prune -a

# 사용하지 않는 볼륨 삭제
docker volume prune

# 크기 확인
docker system df
```

## 프로덕션 배포

### 1. 환경 변수 설정
```bash
# .env.production 파일 생성
cp .env.docker .env.production

# 보안 값 설정
NEXTAUTH_SECRET=$(openssl rand -base64 32)
OPENAI_API_KEY=your-production-key
ANTHROPIC_API_KEY=your-production-key
```

### 2. 프로덕션용 Docker Compose 사용
```bash
# .env.production 사용
docker-compose --env-file .env.production up -d
```

### 3. SSL/HTTPS 설정
프로덕션에서는 Nginx나 Traefik 같은 리버스 프록시를 사용하여 SSL을 구성하세요.

### 4. 리소스 제한
`docker-compose.yml`에 리소스 제한 추가:

```yaml
services:
  backend:
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
        reservations:
          cpus: '1'
          memory: 1G
```

## 모니터링

### 헬스체크 상태
```bash
docker-compose ps
```

### 리소스 사용량
```bash
docker stats
```

## 백업 및 복원

### 정기 백업 스크립트
```bash
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
docker-compose exec postgres pg_dump -U dspy dspy_studio > backups/backup_$DATE.sql
```

### 복원 스크립트
```bash
#!/bin/bash
# restore.sh
cat backup.sql | docker-compose exec -T postgres psql -U dspy dspy_studio
```

## 보안 권장사항

1. **기본 비밀번호 변경:** PostgreSQL, PgAdmin 비밀번호 변경
2. **API 키 관리:** `.env` 파일을 버전 관리에 포함하지 마세요
3. **네트워크 격리:** Docker 네트워크 사용
4. **최소 권한:** 컨테이너를 root로 실행하지 마세요
5. **이미지 스캔:** `docker scan`으로 취약점 확인

## 확장

### 수평 스케일링 (Celery Workers)
```bash
# 추가 worker 실행
docker-compose up -d --scale celery_worker=3
```

### 로그 드라이버 추가
```yaml
services:
  frontend:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

## 추가 리소스

- [Docker Compose 문서](https://docs.docker.com/compose/)
- [Dockerfile 베스트 프랙티스](https://docs.docker.com/develop/develop-images/dockerfile_best-practices/)
- [Prisma Docker 가이드](https://www.prisma.io/docs/guides/database/troubleshooting-orm/help-articles/nextjs-prisma-docker)
