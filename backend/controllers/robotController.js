// ============================================
// TODO: Robot 컨트롤러
// ============================================
// 로봇 CRUD API 핸들러
// 
// 구현해야 할 함수:
// - getAll: 모든 로봇 조회
// - getById: 특정 로봇 조회
// - create: 로봇 생성
// - bulkCreate: 로봇 일괄 생성
// - update: 로봇 정보 수정
// - updatePosition: 로봇 위치 업데이트
// - updateStatus: 로봇 상태 업데이트
// - delete: 로봇 삭제
// - deleteAll: 모든 로봇 삭제
// ============================================

// TODO: Robot 모델 가져오기
// const { Robot } = require('../models');

// 모든 로봇 조회
const getAll = async (req, res) => {
  // TODO: 구현
  res.json([]);
};

// 특정 로봇 조회
const getById = async (req, res) => {
  // TODO: 구현
  res.status(404).json({ error: 'Not implemented' });
};

// 로봇 생성
const create = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇 일괄 생성
const bulkCreate = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇 정보 수정
const update = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇 위치 업데이트
const updatePosition = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇 상태 업데이트
const updateStatus = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 로봇 삭제
const remove = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 모든 로봇 삭제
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
  updatePosition,
  updateStatus,
  delete: remove,
  deleteAll: removeAll,
};
