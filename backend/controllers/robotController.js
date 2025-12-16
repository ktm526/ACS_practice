const { Robot } = require('../models');

class RobotController {
  // GET /api/robots
  async getAll(req, res) {
    try {
      const robots = await Robot.findAll();
      res.json(robots);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/robots/:id
  async getById(req, res) {
    try {
      const robot = await Robot.findByPk(req.params.id);
      if (!robot) {
        return res.status(404).json({ error: 'Robot not found' });
      }
      res.json(robot);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /api/robots
  async create(req, res) {
    try {
      const robot = await Robot.create(req.body);
      res.status(201).json(robot);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/robots/bulk
  async bulkCreate(req, res) {
    try {
      const robots = await Robot.bulkCreate(req.body, {
        updateOnDuplicate: ['name', 'node_id', 'status', 'updated_at']
      });
      res.status(201).json(robots);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/robots/:id
  async update(req, res) {
    try {
      const robot = await Robot.findByPk(req.params.id);
      if (!robot) {
        return res.status(404).json({ error: 'Robot not found' });
      }
      await robot.update(req.body);
      res.json(robot);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PATCH /api/robots/:id/position - 노드 위치 업데이트
  async updatePosition(req, res) {
    try {
      const { nodeId } = req.body;
      const robot = await Robot.findByPk(req.params.id);
      if (!robot) {
        return res.status(404).json({ error: 'Robot not found' });
      }
      await robot.update({ nodeId });
      res.json(robot);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PATCH /api/robots/:id/status
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const robot = await Robot.findByPk(req.params.id);
      if (!robot) {
        return res.status(404).json({ error: 'Robot not found' });
      }
      await robot.update({ status });
      res.json(robot);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // DELETE /api/robots/:id
  async delete(req, res) {
    try {
      const robot = await Robot.findByPk(req.params.id);
      if (!robot) {
        return res.status(404).json({ error: 'Robot not found' });
      }
      await robot.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /api/robots
  async deleteAll(req, res) {
    try {
      await Robot.destroy({ where: {} });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new RobotController();
