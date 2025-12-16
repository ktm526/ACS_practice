const { Task, Robot } = require('../models');
const { pathfindingService } = require('../services');

class TaskController {
  // GET /api/tasks
  async getAll(req, res) {
    try {
      const { status, robotId } = req.query;
      
      let where = {};
      if (status) where.status = status;
      if (robotId) where.robot_id = robotId;
      
      const tasks = await Task.findAll({ where });
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/tasks/:id
  async getById(req, res) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /api/tasks - 작업 생성 시 경로 자동 계산 (BFS 최단 경로)
  async create(req, res) {
    try {
      const { id, name, robotId, toNodeId, status = 'pending' } = req.body;
      
      let path = [];
      let distance = 0;

      // 로봇과 목적지가 지정되어 있으면 경로 계산
      if (robotId && toNodeId) {
        const robot = await Robot.findByPk(robotId);
        
        if (robot && robot.nodeId) {
          // BFS로 최단 경로 탐색
          path = await pathfindingService.findShortestPath(robot.nodeId, toNodeId);
          
          if (path) {
            distance = await pathfindingService.calculatePathDistance(path);
          } else {
            path = [];
          }
        }
      }

      const task = await Task.create({
        id,
        name,
        robotId,
        toNodeId,
        status,
        path,
        distance
      });

      res.status(201).json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/tasks/bulk
  async bulkCreate(req, res) {
    try {
      // 각 태스크에 대해 경로 계산
      const tasksWithPaths = await Promise.all(
        req.body.map(async (taskData) => {
          let path = [];
          let distance = 0;

          if (taskData.robotId && taskData.toNodeId) {
            const robot = await Robot.findByPk(taskData.robotId);
            
            if (robot && robot.nodeId) {
              // BFS로 최단 경로 탐색
              path = await pathfindingService.findShortestPath(robot.nodeId, taskData.toNodeId);
              if (path) {
                distance = await pathfindingService.calculatePathDistance(path);
              } else {
                path = [];
              }
            }
          }

          return { ...taskData, path, distance };
        })
      );

      const tasks = await Task.bulkCreate(tasksWithPaths, {
        updateOnDuplicate: ['name', 'robot_id', 'to_node_id', 'status', 'path', 'distance', 'updated_at']
      });
      
      res.status(201).json(tasks);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/tasks/:id
  async update(req, res) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }

      const { robotId, toNodeId } = req.body;
      let updateData = { ...req.body };

      // 로봇이나 목적지가 변경되면 경로 재계산
      if (robotId !== undefined || toNodeId !== undefined) {
        const newRobotId = robotId !== undefined ? robotId : task.robotId;
        const newToNodeId = toNodeId !== undefined ? toNodeId : task.toNodeId;

        if (newRobotId && newToNodeId) {
          const robot = await Robot.findByPk(newRobotId);
          
          if (robot && robot.nodeId) {
            // BFS로 최단 경로 탐색
            const path = await pathfindingService.findShortestPath(robot.nodeId, newToNodeId);
            updateData.path = path || [];
            updateData.distance = path ? await pathfindingService.calculatePathDistance(path) : 0;
          }
        }
      }

      await task.update(updateData);
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PATCH /api/tasks/:id/status
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      await task.update({ status });
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PATCH /api/tasks/:id/assign - 로봇 배정 시 경로 재계산
  async assignRobot(req, res) {
    try {
      const { robotId } = req.body;
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }

      let path = [];
      let distance = 0;

      if (robotId && task.toNodeId) {
        const robot = await Robot.findByPk(robotId);
        
        if (robot && robot.nodeId) {
          // BFS로 최단 경로 탐색
          path = await pathfindingService.findShortestPath(robot.nodeId, task.toNodeId);
          if (path) {
            distance = await pathfindingService.calculatePathDistance(path);
          }
        }
      }

      await task.update({ robotId, path, distance });
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/tasks/:id/recalculate - 경로 재계산 API
  async recalculatePath(req, res) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }

      let path = [];
      let distance = 0;

      if (task.robotId && task.toNodeId) {
        const robot = await Robot.findByPk(task.robotId);
        
        if (robot && robot.nodeId) {
          // BFS로 최단 경로 탐색
          path = await pathfindingService.findShortestPath(robot.nodeId, task.toNodeId);
          if (path) {
            distance = await pathfindingService.calculatePathDistance(path);
          }
        }
      }

      await task.update({ path, distance });
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /api/tasks/:id
  async delete(req, res) {
    try {
      const task = await Task.findByPk(req.params.id);
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      await task.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /api/tasks
  async deleteAll(req, res) {
    try {
      await Task.destroy({ where: {} });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new TaskController();
