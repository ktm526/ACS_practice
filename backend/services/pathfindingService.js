// ============================================
// TODO: 경로 탐색 서비스
// ============================================
// A* 알고리즘을 사용한 최적 경로 탐색
// 
// 구현해야 할 함수:
// - findPath(nodes, startNodeId, endNodeId): 시작 노드에서 끝 노드까지 최적 경로 계산
// 
// A* 알고리즘 개요:
// 1. 시작 노드를 열린 목록(openSet)에 추가
// 2. 열린 목록에서 f값이 가장 작은 노드를 선택
// 3. 선택된 노드가 목표 노드이면 경로 반환
// 4. 선택된 노드의 이웃 노드들을 검사하여 열린 목록 갱신
// 5. 2-4 반복
// 
// f(n) = g(n) + h(n)
// - g(n): 시작 노드에서 현재 노드까지의 실제 비용
// - h(n): 현재 노드에서 목표 노드까지의 추정 비용 (휴리스틱)
// 
// 참고: https://en.wikipedia.org/wiki/A*_search_algorithm
// ============================================

/**
 * 두 노드 간의 거리 계산 (유클리드 거리)
 * @param {Object} nodeA - 노드 A { x, y }
 * @param {Object} nodeB - 노드 B { x, y }
 * @returns {number} 두 노드 간의 거리
 */
const calculateDistance = (nodeA, nodeB) => {
  // TODO: 유클리드 거리 공식 구현
  // sqrt((x2-x1)^2 + (y2-y1)^2)
  return 0;
};

/**
 * A* 알고리즘을 사용한 경로 탐색
 * @param {Array} nodes - 노드 배열 [{ id, x, y, connections: [] }, ...]
 * @param {string} startNodeId - 시작 노드 ID
 * @param {string} endNodeId - 도착 노드 ID
 * @returns {Array|null} 경로 (노드 ID 배열) 또는 null (경로 없음)
 */
const findPath = (nodes, startNodeId, endNodeId) => {
  // TODO: A* 알고리즘 구현
  // 
  // 힌트:
  // 1. 노드 맵 생성 (빠른 조회를 위해)
  // 2. openSet, closedSet 초기화
  // 3. gScore, fScore 초기화
  // 4. 메인 루프 구현
  // 5. 경로 재구성
  
  return null; // 경로를 찾지 못한 경우
};

module.exports = {
  findPath,
  calculateDistance,
};
