const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend
app.use(express.static(path.join(__dirname, 'app')));
app.use(express.json());

// Health check endpoint (used by CI pipeline)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    environment: process.env.NODE_ENV || 'development',
  });
});

// Pipeline status API (demo data)
app.get('/api/pipeline/status', (req, res) => {
  res.json({
    lastDeploy: new Date().toISOString(),
    branch: 'main',
    commit: 'a3f91b2',
    stages: [
      { name: 'checkout',  status: 'success', duration: '3s' },
      { name: 'install',   status: 'success', duration: '22s' },
      { name: 'build',     status: 'success', duration: '18s' },
      { name: 'test',      status: 'success', duration: '14s' },
      { name: 'audit',     status: 'success', duration: '8s' },
      { name: 'deploy-aws', status: 'success', duration: '35s' },
      { name: 'deploy-azure', status: 'success', duration: '22s' },
    ],
    totalDuration: '122s',
    metrics: {
      userEngagementIncrease: '45%',
      efficiencyBoost: '35%',
      processingTimeReduction: '40%',
    },
  });
});

// Fallback → index.html (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'app', 'index.html'));
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
}

module.exports = app; // exported for testing
