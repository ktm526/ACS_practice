// ============================================
// TODO: Task 라우터
// ============================================
// 작업 관련 API 라우트 정의
// 
// 구현해야 할 라우트:
// - GET    /              : 모든 작업 조회
// - GET    /:id           : 특정 작업 조회
// - POST   /              : 작업 생성
// - POST   /bulk          : 작업 일괄 생성
// - PUT    /:id           : 작업 정보 수정
// - PATCH  /:id/status    : 작업 상태 업데이트
// - PATCH  /:id/assign    : 로봇에 작업 할당
// - DELETE /:id           : 작업 삭제
// - DELETE /              : 모든 작업 삭제
// ============================================

const express = require('express');
const router = express.Router();
const { taskController } = require('../controllers');

// TODO: 라우트 정의
router.get('/', taskController.getAll);
// router.get('/:id', taskController.getById);
// router.post('/', taskController.create);
// ... 나머지 라우트 구현

module.exports = router;
