const express = require('express');
const cors = require('cors');
const centerRoutes = require('./routes/centerRoutes');
const courseRoutes = require('./routes/courseRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  return res.status(200).json({
    success: true,
    service: 'IT Training Center Backend API',
    description:
      'API cung cấp thông tin trung tâm đào tạo tin học và danh sách các khóa học.',
    endpoints: [
      'GET /health',
      'GET /api/center',
      'GET /api/courses',
      'GET /api/courses?status=true (hoặc ?open=true)',
      'GET /api/courses/search?name=React',
      'GET /api/courses/:id',
    ],
  });
});

app.get('/health', (req, res) => {
  return res.status(200).json({
    success: true,
    status: 'OK',
    message: 'Server đang hoạt động bình thường',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/center', centerRoutes);
app.use('/api/courses', courseRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: 'Không tìm thấy đường dẫn API yêu cầu.',
  });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err);
  if (res.headersSent) {
    return next(err);
  }
  return res.status(500).json({
    success: false,
    message: 'Đã xảy ra lỗi hệ thống trên máy chủ.',
  });
});

module.exports = app;
