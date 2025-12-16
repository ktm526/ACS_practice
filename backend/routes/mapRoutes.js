// ============================================
// TODO: Map 라우터
// ============================================
// 맵 노드 관련 API 라우트 정의
// 
// 구현해야 할 라우트:
// - GET    /          : 모든 노드 조회
// - GET    /:id       : 특정 노드 조회
// - POST   /          : 노드 생성
// - POST   /bulk      : 노드 일괄 생성
// - PUT    /:id       : 노드 수정
// - DELETE /:id       : 노드 삭제
// - DELETE /          : 모든 노드 삭제
// ============================================

const express = require('express');
const router = express.Router();
const { mapController } = require('../controllers');

// TODO: 라우트 정의
router.get('/', mapController.getAll);
// router.get('/:id', mapController.getById);
// router.post('/', mapController.create);
// ... 나머지 라우트 구현

module.exports = router;
