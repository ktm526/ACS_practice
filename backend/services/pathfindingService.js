const { Map: MapModel } = require('../models');

class PathfindingService {
  /**
   * DFS를 사용하여 시작 노드에서 목표 노드까지의 경로를 찾습니다.
   * @param {string} startNodeId - 시작 노드 ID
   * @param {string} endNodeId - 목표 노드 ID
   * @returns {Promise<string[]|null>} - 노드 ID 배열 (경로) 또는 null (경로 없음)
   */
  async findPath(startNodeId, endNodeId) {
    if (startNodeId === endNodeId) {
      return [startNodeId];
    }

    // 모든 노드 가져오기
    const nodes = await MapModel.findAll();
    
    // 노드 맵 생성 (빠른 조회용)
    const nodeMap = new Map();
    nodes.forEach(node => {
      nodeMap.set(node.id, {
        id: node.id,
        connections: node.connections || []
      });
    });

    // 시작/끝 노드 존재 확인
    if (!nodeMap.has(startNodeId) || !nodeMap.has(endNodeId)) {
      return null;
    }

    // DFS로 경로 탐색
    const visited = new Set();
    const path = [];
    
    const dfs = (currentId) => {
      if (currentId === endNodeId) {
        path.push(currentId);
        return true;
      }

      visited.add(currentId);
      path.push(currentId);

      const currentNode = nodeMap.get(currentId);
      const connections = currentNode.connections || [];

      for (const nextId of connections) {
        if (!visited.has(nextId)) {
          if (dfs(nextId)) {
            return true;
          }
        }
      }

      // 백트래킹
      path.pop();
      return false;
    };

    const found = dfs(startNodeId);
    return found ? path : null;
  }

  /**
   * BFS를 사용하여 최단 경로를 찾습니다.
   * @param {string} startNodeId - 시작 노드 ID
   * @param {string} endNodeId - 목표 노드 ID
   * @returns {Promise<string[]|null>} - 노드 ID 배열 (최단 경로) 또는 null
   */
  async findShortestPath(startNodeId, endNodeId) {
    if (startNodeId === endNodeId) {
      return [startNodeId];
    }

    const nodes = await MapModel.findAll();
    
    const nodeMap = new Map();
    nodes.forEach(node => {
      nodeMap.set(node.id, {
        id: node.id,
        connections: node.connections || []
      });
    });

    if (!nodeMap.has(startNodeId) || !nodeMap.has(endNodeId)) {
      return null;
    }

    // BFS
    const queue = [[startNodeId]];
    const visited = new Set([startNodeId]);

    while (queue.length > 0) {
      const currentPath = queue.shift();
      const currentId = currentPath[currentPath.length - 1];

      const currentNode = nodeMap.get(currentId);
      const connections = currentNode.connections || [];

      for (const nextId of connections) {
        if (nextId === endNodeId) {
          return [...currentPath, nextId];
        }

        if (!visited.has(nextId)) {
          visited.add(nextId);
          queue.push([...currentPath, nextId]);
        }
      }
    }

    return null;
  }

  /**
   * 경로의 총 거리를 계산합니다 (유클리드 거리 기준)
   * @param {string[]} path - 노드 ID 배열
   * @returns {Promise<number>} - 총 거리
   */
  async calculatePathDistance(path) {
    if (!path || path.length < 2) {
      return 0;
    }

    const nodes = await MapModel.findAll();
    const nodeMap = new Map();
    nodes.forEach(node => {
      nodeMap.set(node.id, { x: node.x, y: node.y });
    });

    let totalDistance = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const from = nodeMap.get(path[i]);
      const to = nodeMap.get(path[i + 1]);
      
      if (from && to) {
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        totalDistance += Math.sqrt(dx * dx + dy * dy);
      }
    }

    return Math.round(totalDistance * 100) / 100;
  }
}

module.exports = new PathfindingService();
