// ============================================
// TODO: Task 모델 정의
// ============================================
// 작업 정보를 저장하는 모델
// 
// 필요한 필드:
// - id: STRING (Primary Key) - 작업 고유 ID
// - name: STRING - 작업 이름
// - robotId: STRING - 할당된 로봇 ID
// - toNodeId: STRING - 목적지 노드 ID
// - status: ENUM - 상태 ('pending', 'in_progress', 'completed', 'cancelled')
// - path: JSON - 계산된 경로 (노드 ID 배열)
// 
// 참고: https://sequelize.org/docs/v6/core-concepts/model-basics/
// ============================================

const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  // TODO: Task 모델 정의
  const Task = null; // sequelize.define('Task', { ... })
  
  return Task;
};
