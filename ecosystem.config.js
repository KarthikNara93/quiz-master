module.exports = {
  apps: [{
    name: 'nextjs-app',
    script: 'npm start',
    instances: 1,
    autorestart: true,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
    },
  }],
};