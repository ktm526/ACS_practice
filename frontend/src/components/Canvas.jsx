import { useRef, useEffect, useState, useCallback } from 'react';
import './Canvas.css';

// 로봇 색상 배열
const ROBOT_COLORS = [
  '#ff6b6b', '#4ecdc4', '#ffd93d', '#6bcb77', 
  '#9b59b6', '#3498db', '#e67e22', '#1abc9c',
  '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'
];

const Canvas = ({ nodes, robots, tasks }) => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isPanning, setIsPanning] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoveredRobot, setHoveredRobot] = useState(null);

  // 로봇 ID에 따른 색상 반환
  const getRobotColor = (robotId, index) => {
    return ROBOT_COLORS[index % ROBOT_COLORS.length];
  };

  // 로봇 위치 계산 (노드 기반)
  const getRobotPosition = (robot) => {
    if (!robot.nodeId) return null;
    const node = nodes.find(n => n.id === robot.nodeId);
    if (!node) return null;
    return { x: node.x, y: node.y };
  };

  // 노드 맵 생성
  const getNodeMap = useCallback(() => {
    const nodeMap = new Map();
    nodes.forEach(node => {
      nodeMap.set(node.id, { x: node.x, y: node.y, label: node.label });
    });
    return nodeMap;
  }, [nodes]);

  // Draw the canvas
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const nodeMap = getNodeMap();

    // Clear canvas completely
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#0d1117';
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.save();
    ctx.translate(transform.x, transform.y);
    ctx.scale(transform.scale, transform.scale);

    // Grid
    const gridSize = 50;
    ctx.strokeStyle = '#21262d';
    ctx.lineWidth = 1 / transform.scale;
    
    const startX = Math.floor(-transform.x / transform.scale / gridSize) * gridSize - gridSize;
    const startY = Math.floor(-transform.y / transform.scale / gridSize) * gridSize - gridSize;
    const endX = startX + (width / transform.scale) + gridSize * 2;
    const endY = startY + (height / transform.scale) + gridSize * 2;

    for (let x = startX; x <= endX; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, startY);
      ctx.lineTo(x, endY);
      ctx.stroke();
    }
    for (let y = startY; y <= endY; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(startX, y);
      ctx.lineTo(endX, y);
      ctx.stroke();
    }

    // Draw edges (connections between nodes)
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 2 / transform.scale;
    
    nodes.forEach(node => {
      if (node.connections) {
        node.connections.forEach(connId => {
          const targetNode = nodes.find(n => n.id === connId);
          if (targetNode) {
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(targetNode.x, targetNode.y);
            ctx.stroke();
          }
        });
      }
    });

    // Draw task paths (노란색으로 통일)
    const pathColor = '#d29922';
    
    tasks.forEach((task) => {
      if (task.status === 'completed' || task.status === 'cancelled') return;
      
      const path = task.path || [];
      
      if (path.length >= 2) {
        // 계산된 경로가 있으면 해당 경로를 따라 그림
        ctx.strokeStyle = pathColor;
        ctx.lineWidth = 4 / transform.scale;
        ctx.setLineDash([8 / transform.scale, 4 / transform.scale]);
        
        ctx.beginPath();
        for (let i = 0; i < path.length; i++) {
          const nodePos = nodeMap.get(path[i]);
          if (nodePos) {
            if (i === 0) {
              ctx.moveTo(nodePos.x, nodePos.y);
            } else {
              ctx.lineTo(nodePos.x, nodePos.y);
            }
          }
        }
        ctx.stroke();
        ctx.setLineDash([]);

        // 경로 위에 노드 순서 표시 (중간 노드들)
        path.forEach((nodeId, idx) => {
          if (idx === 0 || idx === path.length - 1) return;
          const nodePos = nodeMap.get(nodeId);
          if (nodePos) {
            ctx.fillStyle = pathColor;
            ctx.beginPath();
            ctx.arc(nodePos.x, nodePos.y, 6 / transform.scale, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // 화살표 그리기 (마지막 노드에)
        const lastNode = nodeMap.get(path[path.length - 1]);
        const prevNode = nodeMap.get(path[path.length - 2]);
        if (lastNode && prevNode) {
          const angle = Math.atan2(lastNode.y - prevNode.y, lastNode.x - prevNode.x);
          const arrowSize = 14 / transform.scale;
          ctx.fillStyle = pathColor;
          ctx.beginPath();
          ctx.moveTo(lastNode.x, lastNode.y);
          ctx.lineTo(
            lastNode.x - arrowSize * Math.cos(angle - Math.PI / 6),
            lastNode.y - arrowSize * Math.sin(angle - Math.PI / 6)
          );
          ctx.lineTo(
            lastNode.x - arrowSize * Math.cos(angle + Math.PI / 6),
            lastNode.y - arrowSize * Math.sin(angle + Math.PI / 6)
          );
          ctx.closePath();
          ctx.fill();
        }
      }
    });

    // Draw nodes
    nodes.forEach(node => {
      const isHovered = hoveredNode === node.id;
      const radius = isHovered ? 22 : 18;
      
      // Node glow
      if (isHovered) {
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 2);
        gradient.addColorStop(0, 'rgba(88, 166, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(88, 166, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Node circle
      ctx.fillStyle = isHovered ? '#58a6ff' : '#238636';
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Node border
      ctx.strokeStyle = isHovered ? '#79c0ff' : '#3fb950';
      ctx.lineWidth = 3 / transform.scale;
      ctx.stroke();

      // Node label
      ctx.fillStyle = '#e8e8e8';
      ctx.font = `bold ${14 / transform.scale}px 'Segoe UI', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label || node.id, node.x, node.y + radius + 16 / transform.scale);
    });

    // Draw robots
    robots.forEach((robot, index) => {
      const pos = getRobotPosition(robot);
      if (!pos) return;

      const isHovered = hoveredRobot === robot.id;
      const size = isHovered ? 16 : 12;
      const color = getRobotColor(robot.id, index);
      
      // Offset robots slightly if multiple on same node
      const robotsOnSameNode = robots.filter(r => r.nodeId === robot.nodeId);
      const robotIndex = robotsOnSameNode.indexOf(robot);
      const offsetAngle = (robotIndex / robotsOnSameNode.length) * Math.PI * 2;
      const offsetDist = robotsOnSameNode.length > 1 ? 25 : 0;
      const offsetX = Math.cos(offsetAngle) * offsetDist;
      const offsetY = Math.sin(offsetAngle) * offsetDist;
      
      const robotX = pos.x + offsetX;
      const robotY = pos.y + offsetY;

      // Robot glow
      const glowGradient = ctx.createRadialGradient(robotX, robotY, 0, robotX, robotY, size * 3);
      glowGradient.addColorStop(0, color + '60');
      glowGradient.addColorStop(1, color + '00');
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(robotX, robotY, size * 3, 0, Math.PI * 2);
      ctx.fill();

      // Robot body (triangle/arrow shape pointing up)
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(robotX, robotY - size);
      ctx.lineTo(robotX - size * 0.8, robotY + size * 0.6);
      ctx.lineTo(robotX + size * 0.8, robotY + size * 0.6);
      ctx.closePath();
      ctx.fill();

      // Robot border
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2 / transform.scale;
      ctx.stroke();

      // Robot name
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold ${12 / transform.scale}px 'Segoe UI', sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(robot.name, robotX, robotY - size - 10 / transform.scale);

      // Status indicator
      const statusColor = robot.status === 'moving' ? '#58a6ff' 
                        : robot.status === 'charging' ? '#d29922'
                        : robot.status === 'error' ? '#f85149' 
                        : '#8b949e';
      ctx.fillStyle = statusColor;
      ctx.beginPath();
      ctx.arc(robotX + size, robotY - size, 5 / transform.scale, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();

    // Draw legend
    drawLegend(ctx, width);
  }, [nodes, robots, tasks, transform, hoveredNode, hoveredRobot, getNodeMap]);

  const drawLegend = (ctx, width) => {
    const legendX = width - 150;
    const legendY = 20;
    
    ctx.fillStyle = 'rgba(13, 17, 23, 0.95)';
    ctx.fillRect(legendX - 10, legendY - 10, 140, 90);
    ctx.strokeStyle = '#30363d';
    ctx.lineWidth = 1;
    ctx.strokeRect(legendX - 10, legendY - 10, 140, 90);

    ctx.font = 'bold 12px Segoe UI';
    ctx.fillStyle = '#e8e8e8';
    ctx.textAlign = 'left';
    ctx.fillText('범례', legendX, legendY + 5);

    // Node
    ctx.fillStyle = '#238636';
    ctx.beginPath();
    ctx.arc(legendX + 8, legendY + 28, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9d1d9';
    ctx.font = '11px Segoe UI';
    ctx.fillText('노드', legendX + 25, legendY + 32);

    // Robot
    ctx.fillStyle = '#4ecdc4';
    ctx.beginPath();
    ctx.moveTo(legendX + 8, legendY + 45);
    ctx.lineTo(legendX, legendY + 58);
    ctx.lineTo(legendX + 16, legendY + 58);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c9d1d9';
    ctx.fillText('로봇', legendX + 25, legendY + 54);

    // Path (노란색만)
    ctx.strokeStyle = '#d29922';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(legendX, legendY + 72);
    ctx.lineTo(legendX + 20, legendY + 72);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#c9d1d9';
    ctx.fillText('이동 경로', legendX + 25, legendY + 76);
  };

  // Handle mouse wheel for zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.min(Math.max(transform.scale * zoomFactor, 0.1), 5);

    const scaleChange = newScale - transform.scale;
    const newX = transform.x - (mouseX - transform.x) * (scaleChange / transform.scale);
    const newY = transform.y - (mouseY - transform.y) * (scaleChange / transform.scale);

    setTransform({ x: newX, y: newY, scale: newScale });
  }, [transform]);

  // Handle mouse down for panning
  const handleMouseDown = useCallback((e) => {
    if (e.button === 0) {
      setIsPanning(true);
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  }, []);

  // Handle mouse move
  const handleMouseMove = useCallback((e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const mouseX = (e.clientX - rect.left - transform.x) / transform.scale;
    const mouseY = (e.clientY - rect.top - transform.y) / transform.scale;

    // Check node hover
    let foundNode = null;
    for (const node of nodes) {
      const dist = Math.sqrt((mouseX - node.x) ** 2 + (mouseY - node.y) ** 2);
      if (dist < 20) {
        foundNode = node.id;
        break;
      }
    }
    setHoveredNode(foundNode);

    // Check robot hover
    let foundRobot = null;
    for (const robot of robots) {
      const pos = getRobotPosition(robot);
      if (!pos) continue;
      const dist = Math.sqrt((mouseX - pos.x) ** 2 + (mouseY - pos.y) ** 2);
      if (dist < 25) {
        foundRobot = robot.id;
        break;
      }
    }
    setHoveredRobot(foundRobot);

    if (isPanning) {
      const dx = e.clientX - lastMousePos.x;
      const dy = e.clientY - lastMousePos.y;
      setTransform(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
      setLastMousePos({ x: e.clientX, y: e.clientY });
    }
  }, [isPanning, lastMousePos, transform, nodes, robots]);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    setIsPanning(false);
  }, []);

  // Reset view
  const resetView = () => {
    if (nodes.length === 0) {
      setTransform({ x: 0, y: 0, scale: 1 });
      return;
    }

    const canvas = canvasRef.current;
    const minX = Math.min(...nodes.map(n => n.x));
    const maxX = Math.max(...nodes.map(n => n.x));
    const minY = Math.min(...nodes.map(n => n.y));
    const maxY = Math.max(...nodes.map(n => n.y));

    const padding = 100;
    const contentWidth = maxX - minX + padding * 2;
    const contentHeight = maxY - minY + padding * 2;

    const scaleX = canvas.width / contentWidth;
    const scaleY = canvas.height / contentHeight;
    const scale = Math.min(scaleX, scaleY, 2);

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    setTransform({
      x: canvas.width / 2 - centerX * scale,
      y: canvas.height / 2 - centerY * scale,
      scale
    });
  };

  // Resize canvas
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
        draw();
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [draw]);

  // Draw on data change
  useEffect(() => {
    draw();
  }, [draw]);

  // Add wheel event listener
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.addEventListener('wheel', handleWheel, { passive: false });
      return () => canvas.removeEventListener('wheel', handleWheel);
    }
  }, [handleWheel]);

  return (
    <div className="canvas-container" ref={containerRef}>
      <div className="canvas-controls">
        <button onClick={resetView} className="canvas-btn">
          🎯 맞춤
        </button>
        <button onClick={() => setTransform(prev => ({ ...prev, scale: prev.scale * 1.2 }))} className="canvas-btn">
          ➕
        </button>
        <button onClick={() => setTransform(prev => ({ ...prev, scale: prev.scale * 0.8 }))} className="canvas-btn">
          ➖
        </button>
        <span className="zoom-level">{Math.round(transform.scale * 100)}%</span>
      </div>
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: isPanning ? 'grabbing' : 'grab' }}
      />
      <div className="canvas-info">
        <span>노드: {nodes.length}</span>
        <span>로봇: {robots.length}</span>
        <span>작업: {tasks.length}</span>
      </div>
    </div>
  );
};

export default Canvas;
