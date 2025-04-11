const NODE_OPTIONS = '--max-old-space-size=4096';

module.exports = {
  apps: [
    {
      name: 'Readify Ecommerce Frontend',
      script: 'npm run dev',
      watch: ['./src', '.env'],
      watch_options: {
        usePolling: true,
        interval: 1000,
      },
      ignore_watch: ['node_modules', 'logs', ' dist'],
      exec_mode: 'fork',
      instances: 1,

      error_file: './.pm2/err.log',
      out_file: './.pm2/out.log',
      max_restarts: 5,
      autorestart: true,
      restart_delay: 5000,
      max_memory_restart: '800M',
      env: {
        NODE_ENV: 'development',
        NODE_OPTIONS,
      },
    },
  ],
};
