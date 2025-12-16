// ============================================
// TODO: Robot 모델 정의
// ============================================
// 로봇 정보를 저장하는 모델
// 
// 필요한 필드:
// - id: STRING (Primary Key) - 로봇 고유 ID
// - name: STRING - 로봇 이름
// - nodeId: STRING - 현재 위치한 노드 ID
// - status: ENUM - 상태 ('idle', 'moving', 'charging', 'error')
// 
// 참고: https://sequelize.org/docs/v6/core-concepts/model-basics/
// ============================================

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // TODO: Robot 모델 정의
  const Robot = null; // sequelize.define('Robot', { ... })
  
  return Robot;
};
