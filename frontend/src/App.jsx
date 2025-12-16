import { useState, useEffect, useCallback } from 'react';
import JsonInput from './components/JsonInput';
import TaskManager from './components/TaskManager';
import RobotManager from './components/RobotManager';
import Canvas from './components/Canvas';
import { mapsAPI, robotsAPI, tasksAPI } from './services/api';
import './App.css';

function App() {
  const [nodes, setNodes] = useState([]);
  const [robots, setRobots] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [activePanel, setActivePanel] = useState('json');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data from server
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [mapsData, robotsData, tasksData] = await Promise.all([
        mapsAPI.getAll(),
        robotsAPI.getAll(),
        tasksAPI.getAll(),
      ]);
      
      setNodes(mapsData);
      setRobots(robotsData);
      setTasks(tasksData);
    } catch (err) {
      setError(err.message);
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load data on mount
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Handle JSON file load - saves to server
  const handleJsonLoad = async (data) => {
    try {
      setLoading(true);
      setError(null);

      // Clear existing data and create new
      if (data.nodes && data.nodes.length > 0) {
        await mapsAPI.deleteAll();
        await mapsAPI.bulkCreate(data.nodes);
      }

      // Refresh data from server
      await fetchData();
    } catch (err) {
      setError(err.message);
      console.error('Failed to load JSON:', err);
    }
  };

  // Robots CRUD handlers
  const handleRobotsChange = async (newRobots, action, robotData) => {
    try {
      setError(null);
      
      switch (action) {
        case 'add':
          await robotsAPI.create(robotData);
          break;
        case 'update':
          await robotsAPI.update(robotData.id, robotData);
          break;
        case 'delete':
          await robotsAPI.delete(robotData.id);
          break;
        default:
          // Fallback: sync all
          await robotsAPI.deleteAll();
          if (newRobots.length > 0) {
            await robotsAPI.bulkCreate(newRobots);
          }
      }
      
      // Refresh data
      const updatedRobots = await robotsAPI.getAll();
      setRobots(updatedRobots);
    } catch (err) {
      setError(err.message);
      console.error('Robot operation failed:', err);
      // Refresh to get correct state
      fetchData();
    }
  };

  // Tasks CRUD handlers
  const handleTasksChange = async (newTasks, action, taskData) => {
    try {
      setError(null);
      
      switch (action) {
        case 'add':
          await tasksAPI.create(taskData);
          break;
        case 'update':
          await tasksAPI.update(taskData.id, taskData);
          break;
        case 'delete':
          await tasksAPI.delete(taskData.id);
          break;
        default:
          // Fallback: sync all
          await tasksAPI.deleteAll();
          if (newTasks.length > 0) {
            await tasksAPI.bulkCreate(newTasks);
          }
      }
      
      // Refresh data
      const updatedTasks = await tasksAPI.getAll();
      setTasks(updatedTasks);
    } catch (err) {
      setError(err.message);
      console.error('Task operation failed:', err);
      // Refresh to get correct state
      fetchData();
    }
  };

  const getCurrentData = () => ({
    nodes,
    robots,
    tasks
  });

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 ACS Control Panel</h1>
          <p>Autonomous Control System - 자율 제어 시스템</p>
        </div>
        <div className="header-stats">
          <div className="stat">
            <span className="stat-value">{nodes.length}</span>
            <span className="stat-label">노드</span>
          </div>
          <div className="stat">
            <span className="stat-value">{robots.length}</span>
            <span className="stat-label">로봇</span>
          </div>
          <div className="stat">
            <span className="stat-value">{tasks.length}</span>
            <span className="stat-label">작업</span>
          </div>
          {loading && <div className="loading-indicator">⏳</div>}
        </div>
      </header>

      {error && (
        <div className="error-banner">
          ⚠️ {error}
          <button onClick={() => setError(null)}>✕</button>
        </div>
      )}

      <main className="app-main">
        <aside className="sidebar">
          <nav className="sidebar-nav">
            <button 
              className={`nav-btn ${activePanel === 'json' ? 'active' : ''}`}
              onClick={() => setActivePanel('json')}
            >
              📋 JSON
            </button>
            <button 
              className={`nav-btn ${activePanel === 'tasks' ? 'active' : ''}`}
              onClick={() => setActivePanel('tasks')}
            >
              📦 작업
            </button>
            <button 
              className={`nav-btn ${activePanel === 'robots' ? 'active' : ''}`}
              onClick={() => setActivePanel('robots')}
            >
              🤖 로봇
            </button>
          </nav>

          <div className="sidebar-content">
            {activePanel === 'json' && (
              <JsonInput 
                onJsonLoad={handleJsonLoad} 
                currentData={getCurrentData()} 
                onRefresh={fetchData}
              />
            )}
            {activePanel === 'tasks' && (
              <TaskManager 
                tasks={tasks} 
                nodes={nodes}
                robots={robots}
                onTasksChange={handleTasksChange} 
              />
            )}
            {activePanel === 'robots' && (
              <RobotManager 
                robots={robots} 
                nodes={nodes}
                onRobotsChange={handleRobotsChange} 
              />
            )}
          </div>
        </aside>

        <section className="canvas-section">
          <Canvas nodes={nodes} robots={robots} tasks={tasks} />
        </section>
      </main>
    </div>
  );
}

export default App;
