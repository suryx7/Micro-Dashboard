import express from 'express';
import Event from '../models/Event.js';

const router = express.Router();

router.get('/events', async (req, res) => {
  try {
    const events = await Event.find().sort({ ts: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/summary', async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();
    const uniqueUsers = await Event.distinct('userId');
    const actionCounts = await Event.aggregate([
      { $group: { _id: '$action', count: { $sum: 1 } } }
    ]);

    const pageStats = await Event.aggregate([
      { $match: { 'meta.page': { $exists: true } } },
      { $group: { _id: '$meta.page', count: { $sum: 1 } } }
    ]);

    const targetStats = await Event.aggregate([
      { $match: { 'meta.target': { $exists: true } } },
      { $group: { _id: '$meta.target', count: { $sum: 1 } } }
    ]);

    res.json({
      totalEvents,
      uniqueUsers: uniqueUsers.length,
      actionCounts,
      pageStats,
      targetStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/llm-prompt', async (req, res) => {
  try {
    const { prompt } = req.body;

    const summary = await Event.aggregate([
      {
        $group: {
          _id: null,
          totalEvents: { $sum: 1 },
          uniqueUsers: { $addToSet: '$userId' },
          actions: {
            $push: {
              action: '$action',
              meta: '$meta',
              timestamp: '$ts'
            }
          }
        }
      }
    ]);

    const analyticsData = summary[0] || {};

    const llmPrompt = {
      userPrompt: prompt,
      analyticsContext: {
        totalEvents: analyticsData.totalEvents || 0,
        uniqueUsers: (analyticsData.uniqueUsers || []).length,
        actions: analyticsData.actions || []
      },
      enhancedPrompt: `Analytics Context:\n- Total Events: ${analyticsData.totalEvents || 0}\n- Unique Users: ${(analyticsData.uniqueUsers || []).length}\n- Recent Actions: ${JSON.stringify((analyticsData.actions || []).slice(-5), null, 2)}`
    };

    res.json(llmPrompt);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;