# 🚀 ACS Practice - Autonomous Control System

자율 제어 시스템 (ACS) 연습 프로젝트입니다. 로봇의 이동 경로를 관리하고 시각화하는 웹 애플리케이션입니다.

## 📋 목차

- [기능](#-기능)
- [기술 스택](#-기술-스택)
- [설치 방법](#-설치-방법)
- [실행 방법](#-실행-방법)
- [API 문서](#-api-문서)
- [프로젝트 구조](#-프로젝트-구조)

## ✨ 기능

- 🗺️ **맵 관리**: JSON 파일을 통한 노드 기반 맵 구성
- 🤖 **로봇 관리**: 로봇 생성, 수정, 삭제 및 상태 관리
- 📦 **작업 관리**: 작업 생성 및 로봇 할당
- 🎯 **경로 탐색**: A* 알고리즘 기반 최적 경로 계산
- 📊 **시각화**: Canvas를 활용한 실시간 맵 시각화

## 🛠 기술 스택

### Frontend
- React 18
- Vite
- CSS3

### Backend
- Node.js
- Express.js
- SQLite (Sequelize ORM)

## 📦 설치 방법

### 1. Node.js 설치

프로젝트를 실행하기 위해 Node.js가 필요합니다.

#### macOS
```bash
# Homebrew 사용
brew install node

# 또는 nvm 사용 (권장)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install --lts
```

#### Windows
[Node.js 공식 사이트](https://nodejs.org/)에서 LTS 버전을 다운로드하여 설치합니다.

#### 설치 확인
```bash
node -v    # Node.js 버전 확인
npm -v     # npm 버전 확인
```

### 2. 프로젝트 클론

```bash
git clone https://github.com/ktm526/ACS_practice.git
cd ACS_practice
```

### 3. 의존성 설치

#### Backend 의존성 설치
```bash
cd backend
npm install
```

#### Frontend 의존성 설치
```bash
cd ../frontend
npm install
```

## 🚀 실행 방법

### 1. Backend 서버 실행

```bash
cd backend
npm start
```
- 서버가 `http://localhost:3000`에서 실행됩니다.

### 2. Frontend 개발 서버 실행

새 터미널을 열고:
```bash
cd frontend
npm run dev
```
- 개발 서버가 `http://localhost:5173`에서 실행됩니다.

### 3. 브라우저에서 접속

웹 브라우저를 열고 `http://localhost:5173`으로 접속합니다.

## 📡 API 문서

### Maps API (`/api/maps`)

| 메소드 | 엔드포인트 | 설명 |
|--------|------------|------|
| `GET` | `/api/maps` | 모든 맵 노드 조회 |
| `GET` | `/api/maps/:id` | 특정 맵 노드 조회 |
| `POST` | `/api/maps` | 맵 노드 생성 |
| `POST` | `/api/maps/bulk` | 맵 노드 일괄 생성 |
| `PUT` | `/api/maps/:id` | 맵 노드 수정 |
| `DELETE` | `/api/maps/:id` | 특정 맵 노드 삭제 |
| `DELETE` | `/api/maps` | 모든 맵 노드 삭제 |

### Robots API (`/api/robots`)

| 메소드 | 엔드포인트 | 설명 |
|--------|------------|------|
| `GET` | `/api/robots` | 모든 로봇 조회 |
| `GET` | `/api/robots/:id` | 특정 로봇 조회 |
| `POST` | `/api/robots` | 로봇 생성 |
| `POST` | `/api/robots/bulk` | 로봇 일괄 생성 |
| `PUT` | `/api/robots/:id` | 로봇 정보 수정 |
| `PATCH` | `/api/robots/:id/position` | 로봇 위치 업데이트 |
| `PATCH` | `/api/robots/:id/status` | 로봇 상태 업데이트 |
| `DELETE` | `/api/robots/:id` | 특정 로봇 삭제 |
| `DELETE` | `/api/robots` | 모든 로봇 삭제 |

### Tasks API (`/api/tasks`)

| 메소드 | 엔드포인트 | 설명 |
|--------|------------|------|
| `GET` | `/api/tasks` | 모든 작업 조회 |
| `GET` | `/api/tasks/:id` | 특정 작업 조회 |
| `POST` | `/api/tasks` | 작업 생성 |
| `POST` | `/api/tasks/bulk` | 작업 일괄 생성 |
| `PUT` | `/api/tasks/:id` | 작업 정보 수정 |
| `PATCH` | `/api/tasks/:id/status` | 작업 상태 업데이트 |
| `PATCH` | `/api/tasks/:id/assign` | 로봇에 작업 할당 |
| `DELETE` | `/api/tasks/:id` | 특정 작업 삭제 |
| `DELETE` | `/api/tasks` | 모든 작업 삭제 |

### Utility API

| 메소드 | 엔드포인트 | 설명 |
|--------|------------|------|
| `GET` | `/api/health` | 서버 상태 확인 |
| `GET` | `/api/data` | 전체 데이터 조회 |

## 📁 프로젝트 구조

```
ACS_practice/
├── backend/
│   ├── config/          # 설정 파일
│   ├── controllers/     # API 컨트롤러
│   ├── models/          # Sequelize 모델
│   ├── routes/          # Express 라우터
│   ├── services/        # 비즈니스 로직 (경로 탐색 등)
│   ├── public/          # 정적 파일
│   ├── index.js         # 서버 엔트리 포인트
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React 컴포넌트
│   │   ├── services/    # API 서비스
│   │   ├── App.jsx      # 메인 앱 컴포넌트
│   │   └── main.jsx     # 엔트리 포인트
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── test/                # 테스트용 JSON 파일
│   ├── sample_map.json
│   └── complex_map.json
└── README.md
```

## 📝 샘플 맵 JSON 형식

```json
{
  "nodes": [
    {
      "id": "node_1",
      "label": "A",
      "x": 100,
      "y": 100,
      "connections": ["node_2", "node_3"]
    },
    {
      "id": "node_2",
      "label": "B",
      "x": 200,
      "y": 100,
      "connections": ["node_1"]
    }
  ]
}
```

## 📄 라이선스

MIT License

