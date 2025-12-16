// ============================================
// TODO: Robot 라우터
// ============================================
// 로봇 관련 API 라우트 정의
// 
// 구현해야 할 라우트:
// - GET    /              : 모든 로봇 조회
// - GET    /:id           : 특정 로봇 조회
// - POST   /              : 로봇 생성
// - POST   /bulk          : 로봇 일괄 생성
// - PUT    /:id           : 로봇 정보 수정
// - PATCH  /:id/position  : 로봇 위치 업데이트
// - PATCH  /:id/status    : 로봇 상태 업데이트
// - DELETE /:id           : 로봇 삭제
// - DELETE /              : 모든 로봇 삭제
// ============================================

const express = require('express');
const router = express.Router();
const { robotController } = require('../controllers');

// TODO: 라우트 정의
router.get('/', robotController.getAll);
// router.get('/:id', robotController.getById);
// router.post('/', robotController.create);
// ... 나머지 라우트 구현

module.exports = router;
