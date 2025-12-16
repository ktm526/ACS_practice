const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// 미들웨어 설정
// ============================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ============================================
// TODO: 데이터베이스 연결
// - Sequelize를 사용하여 SQLite 데이터베이스 연결
// - models/index.js에서 sequelize 인스턴스 가져오기
// ============================================


// ============================================
// TODO: 라우터 연결
// - routes/index.js에서 라우터 가져오기
// - app.use('/api', routes)로 연결
// ============================================


// ============================================
// 기본 엔드포인트
// ============================================
app.get('/', (req, res) => {
  res.json({
    name: 'ACS Backend API',
    version: '1.0.0',
    message: '🚀 서버가 실행 중입니다!',
    endpoints: {
      health: 'GET /api/health',
      maps: '/api/maps',
      robots: '/api/robots',
      tasks: '/api/tasks'
    }
  });
});

// ============================================
// TODO: 에러 핸들링 미들웨어
// ============================================


// ============================================
// 서버 시작
// ============================================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
