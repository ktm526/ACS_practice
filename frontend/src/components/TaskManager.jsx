import { useState } from 'react';
import './TaskManager.css';

const TaskManager = ({ tasks, nodes, robots, onTasksChange }) => {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [loading, setLoading] = useState(false);
  const [newTask, setNewTask] = useState({
    name: '',
    robotId: '',
    toNodeId: '',
    status: 'pending'
  });

  const generateId = () => `task_${Date.now()}`;

  const statusOptions = [
    { value: 'pending', label: '대기중' },
    { value: 'in_progress', label: '진행중' },
    { value: 'completed', label: '완료' },
    { value: 'cancelled', label: '취소됨' }
  ];

  const handleAdd = async () => {
    if (!newTask.name.trim()) return;
    
    const task = {
      ...newTask,
      id: generateId()
    };
    
    setLoading(true);
    try {
      await onTasksChange([...tasks, task], 'add', task);
      setNewTask({ name: '', robotId: '', toNodeId: '', status: 'pending' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    try {
      await onTasksChange(tasks.filter(t => t.id !== id), 'delete', { id });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditForm({ ...task });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await onTasksChange(
        tasks.map(t => t.id === editingId ? editForm : t),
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
      pending: { label: '대기중', class: 'status-pending' },
      in_progress: { label: '진행중', class: 'status-progress' },
      completed: { label: '완료', class: 'status-completed' },
      cancelled: { label: '취소됨', class: 'status-cancelled' }
    };
    return statusMap[status] || statusMap.pending;
  };

  const getRobotName = (robotId) => {
    const robot = robots.find(r => r.id === robotId);
    return robot ? robot.name : '미배정';
  };

  const getNodeLabel = (nodeId) => {
    const node = nodes.find(n => n.id === nodeId);
    return node ? (node.label || node.id) : '미지정';
  };

  return (
    <div className="task-manager">
      <h3>📦 작업 관리 {loading && <span className="loading-spin">⏳</span>}</h3>
      
      <div className="add-form">
        <input
          type="text"
          placeholder="작업 이름"
          value={newTask.name}
          onChange={(e) => setNewTask({ ...newTask, name: e.target.value })}
          disabled={loading}
        />
        <div className="form-row">
          <select
            value={newTask.robotId}
            onChange={(e) => setNewTask({ ...newTask, robotId: e.target.value })}
            disabled={loading}
          >
            <option value="">로봇 선택</option>
            {robots.map(r => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>
          <select
            value={newTask.toNodeId}
            onChange={(e) => setNewTask({ ...newTask, toNodeId: e.target.value })}
            disabled={loading}
          >
            <option value="">도착 노드</option>
            {nodes.map(n => (
              <option key={n.id} value={n.id}>{n.label || n.id}</option>
            ))}
          </select>
        </div>
        <button onClick={handleAdd} className="btn btn-add" disabled={loading}>
          + 작업 추가
        </button>
      </div>

      <div className="item-list">
        {tasks.length === 0 ? (
          <div className="empty-message">등록된 작업이 없습니다</div>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="item-card">
              {editingId === task.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    disabled={loading}
                  />
                  <div className="form-row">
                    <select
                      value={editForm.robotId || ''}
                      onChange={(e) => setEditForm({ ...editForm, robotId: e.target.value })}
                      disabled={loading}
                    >
                      <option value="">로봇 선택</option>
                      {robots.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                    <select
                      value={editForm.toNodeId || ''}
                      onChange={(e) => setEditForm({ ...editForm, toNodeId: e.target.value })}
                      disabled={loading}
                    >
                      <option value="">도착 노드</option>
                      {nodes.map(n => (
                        <option key={n.id} value={n.id}>{n.label || n.id}</option>
                      ))}
                    </select>
                  </div>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    disabled={loading}
                  >
                    {statusOptions.map(s => (
                      <option key={s.value} value={s.value}>{s.label}</option>
                    ))}
                  </select>
                  <div className="edit-actions">
                    <button onClick={handleSave} className="btn btn-save" disabled={loading}>저장</button>
                    <button onClick={handleCancel} className="btn btn-cancel" disabled={loading}>취소</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="item-header">
                    <span className="item-name">{task.name}</span>
                    <span className={`status-badge ${getStatusBadge(task.status).class}`}>
                      {getStatusBadge(task.status).label}
                    </span>
                  </div>
                  <div className="item-details">
                    <span>🤖 로봇: {getRobotName(task.robotId)}</span>
                    <span>🎯 도착: {getNodeLabel(task.toNodeId)}</span>
                  </div>
                  <div className="item-actions">
                    <button onClick={() => handleEdit(task)} className="btn btn-edit" disabled={loading}>수정</button>
                    <button onClick={() => handleDelete(task.id)} className="btn btn-delete" disabled={loading}>삭제</button>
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

export default TaskManager;
