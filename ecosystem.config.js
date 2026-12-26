const createApp = (name, port) => ({
  name,
  script: 'dist/server/index.js',
  instances: 1,
  env: {
    NODE_ENV: 'production',
    PORT: port,
  },
});

module.exports = {
  apps: [createApp('nextjp', 3000), createApp('nextjp-staging-app', 3001)],
};
