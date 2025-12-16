const { Map } = require('../models');

class MapController {
  // GET /api/maps
  async getAll(req, res) {
    try {
      const maps = await Map.findAll();
      res.json(maps);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // GET /api/maps/:id
  async getById(req, res) {
    try {
      const map = await Map.findByPk(req.params.id);
      if (!map) {
        return res.status(404).json({ error: 'Map not found' });
      }
      res.json(map);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // POST /api/maps
  async create(req, res) {
    try {
      const map = await Map.create(req.body);
      res.status(201).json(map);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // POST /api/maps/bulk
  async bulkCreate(req, res) {
    try {
      const maps = await Map.bulkCreate(req.body, {
        updateOnDuplicate: ['x', 'y', 'label', 'connections', 'updated_at']
      });
      res.status(201).json(maps);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // PUT /api/maps/:id
  async update(req, res) {
    try {
      const map = await Map.findByPk(req.params.id);
      if (!map) {
        return res.status(404).json({ error: 'Map not found' });
      }
      await map.update(req.body);
      res.json(map);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // DELETE /api/maps/:id
  async delete(req, res) {
    try {
      const map = await Map.findByPk(req.params.id);
      if (!map) {
        return res.status(404).json({ error: 'Map not found' });
      }
      await map.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // DELETE /api/maps
  async deleteAll(req, res) {
    try {
      await Map.destroy({ where: {} });
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new MapController();
