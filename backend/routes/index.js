const express = require('express');
const router = express.Router();

const mapRoutes = require('./mapRoutes');
const robotRoutes = require('./robotRoutes');
const taskRoutes = require('./taskRoutes');

// API Routes
router.use('/maps', mapRoutes);
router.use('/robots', robotRoutes);
router.use('/tasks', taskRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get all data (for frontend)
router.get('/data', async (req, res) => {
  try {
    const { Map: MapModel, Robot, Task } = require('../models');
    
    const [maps, robots, tasks] = await Promise.all([
      MapModel.findAll(),
      Robot.findAll(),
      Task.findAll()
    ]);
    
    res.json({ maps, robots, tasks });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
