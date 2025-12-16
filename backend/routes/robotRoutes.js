const express = require('express');
const router = express.Router();
const robotController = require('../controllers/robotController');

// GET /api/robots - 모든 로봇 조회
router.get('/', robotController.getAll);

// GET /api/robots/:id - 특정 로봇 조회
router.get('/:id', robotController.getById);

// POST /api/robots - 새 로봇 생성
router.post('/', robotController.create);

// POST /api/robots/bulk - 여러 로봇 일괄 생성/업데이트
router.post('/bulk', robotController.bulkCreate);

// PUT /api/robots/:id - 로봇 정보 수정
router.put('/:id', robotController.update);

// PATCH /api/robots/:id/position - 로봇 위치 업데이트
router.patch('/:id/position', robotController.updatePosition);

// PATCH /api/robots/:id/status - 로봇 상태 업데이트
router.patch('/:id/status', robotController.updateStatus);

// DELETE /api/robots/:id - 특정 로봇 삭제
router.delete('/:id', robotController.delete);

// DELETE /api/robots - 모든 로봇 삭제
router.delete('/', robotController.deleteAll);

module.exports = router;

