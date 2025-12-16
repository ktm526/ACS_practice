// ============================================
// TODO: Task 컨트롤러
// ============================================
// 작업 CRUD API 핸들러
// 
// 구현해야 할 함수:
// - getAll: 모든 작업 조회
// - getById: 특정 작업 조회
// - create: 작업 생성 (경로 계산 포함)
// - bulkCreate: 작업 일괄 생성
// - update: 작업 정보 수정
// - updateStatus: 작업 상태 업데이트
// - assignRobot: 로봇에 작업 할당
// - delete: 작업 삭제
// - deleteAll: 모든 작업 삭제
// 
// 힌트: 작업 생성 시 pathfindingService를 사용하여 경로 계산
// ============================================

// TODO: 모델과 서비스 가져오기
// const { Task, Robot, Map } = require('../models');
// const { pathfindingService } = require('../services');

// 모든 작업 조회
const getAll = async (req, res) => {
  // TODO: 구현
  res.json([]);
};

// 특정 작업 조회
const getById = async (req, res) => {
  // TODO: 구현
  res.status(404).json({ error: 'Not implemented' });
};

// 작업 생성
const create = async (req, res) => {
  // TODO: 구현
  // 힌트: 로봇의 현재 위치에서 목적지까지 경로 계산 필요
  res.status(501).json({ error: 'Not implemented' });
};

// 작업 일괄 생성
const bulkCreate = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 작업 정보 수정
const update = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 작업 상태 업데이트
const updateStatus = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇에 작업 할당
const assignRobot = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 작업 삭제
const remove = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 모든 작업 삭제
const removeAll = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

module.exports = {
  getAll,
  getById,
  create,
  bulkCreate,
  update,
  updateStatus,
  assignRobot,
  delete: remove,
  deleteAll: removeAll,
};
