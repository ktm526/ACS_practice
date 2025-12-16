// ============================================
// TODO: Map 모델 정의
// ============================================
// 맵의 노드 정보를 저장하는 모델
// 
// 필요한 필드:
// - id: STRING (Primary Key) - 노드 고유 ID
// - label: STRING - 노드 라벨 (표시명)
// - x: FLOAT - X 좌표
// - y: FLOAT - Y 좌표
// - connections: JSON - 연결된 노드 ID 배열
// 
// 참고: https://sequelize.org/docs/v6/core-concepts/model-basics/
// ============================================

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // TODO: Map 모델 정의
  const Map = null; // sequelize.define('Map', { ... })
  
  return Map;
};
