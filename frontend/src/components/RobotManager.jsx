import { useState } from 'react';
import './RobotManager.css';

const RobotManager = ({ robots, nodes, onRobotsChange }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [newRobot, setNewRobot] = useState({
    name: '',
    nodeId: '',
    status: 'idle'
  });

  const generateId = () => `robot_${Date.now()}`;

  const statusOptions = [
    { value: 'idle', label: '대기' },
    { value: 'moving', label: '이동' },
    { value: 'charging', label: '충전' },
    { value: 'error', label: '에러' }
  ];

  const handleAdd = async () => {
    if (!newRobot.name.trim()) return;
    
    const robot = {
      ...newRobot,
      id: generateId()
    };
    
    setLoading(true);
    try {
      await onRobotsChange([...robots, robot], 'add', robot);
      setNewRobot({ name: '', nodeId: '', status: 'idle' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await onRobotsChange(robots.filter(r => r.id !== id), 'delete', { id });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (robot) => {
    setEditingId(robot.id);
    setEditForm({ ...robot });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await onRobotsChange(
        robots.map(r => r.id === editingId ? editForm : r),
        'update',
        editForm
      );
      setEditingId(null);
      setEditForm({});
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditForm({});
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      idle: { label: '대기', class: 'robot-status-idle' },
      moving: { label: '이동', class: 'robot-status-moving' },
      charging: { label: '충전', class: 'robot-status-charging' },
      error: { label: '에러', class: 'robot-status-error' }
    };
    return statusMap[status] || statusMap.idle;
  };

  const getNodeLabel = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    return node ? (node.label || node.id) : '미지정';
  };

  return (
    <div className="robot-manager">
      <h3>🤖 로봇 관리 {loading && <span className="loading-spin">⏳</span>}</h3>
      
      <div className="add-form">
        <input
          type="text"
          placeholder="로봇 이름"
          value={newRobot.name}
          onChange={(e) => setNewRobot({ ...newRobot, name: e.target.value })}
          disabled={loading}
        />
        <div className="form-row">
          <select
            value={newRobot.nodeId}
            onChange={(e) => setNewRobot({ ...newRobot, nodeId: e.target.value })}
            disabled={loading}
          >
            <option value="">위치할 노드 선택</option>
            {nodes.map(n => (
              <option key={n.id} value={n.id}>{n.label || n.id}</option>
            ))}
          </select>
          <select
            value={newRobot.status}
            onChange={(e) => setNewRobot({ ...newRobot, status: e.target.value })}
            disabled={loading}
          >
            {statusOptions.map(s => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
        </div>
        <button onClick={handleAdd} className="btn btn-add" disabled={loading}>
          + 로봇 추가
        </button>
      </div>

      <div className="item-list">
        {robots.length === 0 ? (
          <div className="empty-message">등록된 로봇이 없습니다</div>
        ) : (
          robots.map(robot => (
            <div key={robot.id} className="item-card">
              {editingId === robot.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    disabled={loading}
                  />
                  <div className="form-row">
                    <select
                      value={editForm.nodeId || ''}
                      onChange={(e) => setEditForm({ ...editForm, nodeId: e.target.value })}
                      disabled={loading}
                    >
                      <option value="">노드 선택</option>
                      {nodes.map(n => (
                        <option key={n.id} value={n.id}>{n.label || n.id}</option>
                      ))}
                    </select>
                    <select
                      value={editForm.status}
                      onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                      disabled={loading}
                    >
                      {statusOptions.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="edit-actions">
                    <button onClick={handleSave} className="btn btn-save" disabled={loading}>저장</button>
                    <button onClick={handleCancel} className="btn btn-cancel" disabled={loading}>취소</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="item-header">
                    <span className="item-name">{robot.name}</span>
                    <span className={`status-badge ${getStatusBadge(robot.status).class}`}>
                      {getStatusBadge(robot.status).label}
                    </span>
                  </div>
                  <div className="item-details">
                    <span>📍 위치: {getNodeLabel(robot.nodeId)}</span>
                  </div>
                  <div className="item-actions">
                    <button onClick={() => handleEdit(robot)} className="btn btn-edit" disabled={loading}>수정</button>
                    <button onClick={() => handleDelete(robot.id)} className="btn btn-delete" disabled={loading}>삭제</button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RobotManager;
