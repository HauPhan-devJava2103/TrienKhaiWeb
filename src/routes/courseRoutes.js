const express = require('express');
const {
  getCourses,
  searchCourses,
  getCourseById,
} = require('../controllers/courseController');

const router = express.Router();

// Đặt route tĩnh /search trước route động /:id để tránh bị bắt nhầm
router.get('/', getCourses);
router.get('/search', searchCourses);
router.get('/:id', getCourseById);

module.exports = router;
