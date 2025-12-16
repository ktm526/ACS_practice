const express = require('express');
const router = express.Router();
const mapController = require('../controllers/mapController');

// GET /api/maps - 모든 맵 노드 조회
router.get('/', mapController.getAll);

// GET /api/maps/:id - 특정 맵 노드 조회
router.get('/:id', mapController.getById);

// POST /api/maps - 새 맵 노드 생성
router.post('/', mapController.create);

// POST /api/maps/bulk - 여러 맵 노드 일괄 생성/업데이트
router.post('/bulk', mapController.bulkCreate);

// PUT /api/maps/:id - 맵 노드 수정
router.put('/:id', mapController.update);

// DELETE /api/maps/:id - 특정 맵 노드 삭제
router.delete('/:id', mapController.delete);

// DELETE /api/maps - 모든 맵 노드 삭제
router.delete('/', mapController.deleteAll);

module.exports = router;

