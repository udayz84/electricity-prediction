const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  const proxy = createProxyMiddleware({
    target: 'http://localhost:5001',
    changeOrigin: true,
  });
  app.use('/predict_new_workflow', proxy);
  app.use('/predict', proxy);
  app.use('/backend_info', proxy);
};
