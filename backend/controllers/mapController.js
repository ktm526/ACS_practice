// ============================================
// TODO: Map 컨트롤러
// ============================================
// 맵 노드 CRUD API 핸들러
// 
// 구현해야 할 함수:
// - getAll: 모든 노드 조회
// - getById: 특정 노드 조회
// - create: 노드 생성
// - bulkCreate: 노드 일괄 생성
// - update: 노드 수정
// - delete: 노드 삭제
// - deleteAll: 모든 노드 삭제
// ============================================

// TODO: Map 모델 가져오기
// const { Map } = require('../models');

// 모든 맵 노드 조회
const getAll = async (req, res) => {
  // TODO: 구현
  res.json([]);
};

// 특정 맵 노드 조회
const getById = async (req, res) => {
  // TODO: 구현
  res.status(404).json({ error: 'Not implemented' });
};

// 맵 노드 생성
const create = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 맵 노드 일괄 생성
const bulkCreate = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 맵 노드 수정
const update = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 맵 노드 삭제
const remove = async (req, res) => {
  // TODO: 구현
  res.status(501).json({ error: 'Not implemented' });
};

// 모든 맵 노드 삭제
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
  delete: remove,
  deleteAll: removeAll,
};
