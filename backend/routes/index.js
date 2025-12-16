// ============================================
// TODO: 라우터 통합
// ============================================
// 모든 API 라우트를 통합하여 관리
// 
// 구현해야 할 내용:
// 1. Express Router 생성
// 2. 각 리소스별 라우터 연결 (/maps, /robots, /tasks)
// 3. 헬스체크 엔드포인트 (/health)
// 4. 전체 데이터 조회 엔드포인트 (/data)
// ============================================

const express = require('express');
const router = express.Router();

const mapRoutes = require('./mapRoutes');
const robotRoutes = require('./robotRoutes');
const taskRoutes = require('./taskRoutes');

// 헬스체크
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// TODO: 전체 데이터 조회 엔드포인트
router.get('/data', async (req, res) => {
  // TODO: 모든 maps, robots, tasks 데이터 조회하여 반환
  res.json({
    maps: [],
    robots: [],
    tasks: []
  });
});

// 리소스별 라우터 연결
router.use('/maps', mapRoutes);
router.use('/robots', robotRoutes);
router.use('/tasks', taskRoutes);

module.exports = router;
