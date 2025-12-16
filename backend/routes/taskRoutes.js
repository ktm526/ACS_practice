const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

// GET /api/tasks - 모든 작업 조회 (쿼리: status, robotId)
router.get('/', taskController.getAll);

// GET /api/tasks/:id - 특정 작업 조회
router.get('/:id', taskController.getById);

// POST /api/tasks - 새 작업 생성 (경로 자동 계산)
router.post('/', taskController.create);

// POST /api/tasks/bulk - 여러 작업 일괄 생성/업데이트
router.post('/bulk', taskController.bulkCreate);

// PUT /api/tasks/:id - 작업 정보 수정 (경로 재계산)
router.put('/:id', taskController.update);

// PATCH /api/tasks/:id/status - 작업 상태 업데이트
router.patch('/:id/status', taskController.updateStatus);

// PATCH /api/tasks/:id/assign - 로봇 배정 (경로 재계산)
router.patch('/:id/assign', taskController.assignRobot);

// POST /api/tasks/:id/recalculate - 경로 재계산
router.post('/:id/recalculate', taskController.recalculatePath);

// DELETE /api/tasks/:id - 특정 작업 삭제
router.delete('/:id', taskController.delete);

// DELETE /api/tasks - 모든 작업 삭제
router.delete('/', taskController.deleteAll);

module.exports = router;
