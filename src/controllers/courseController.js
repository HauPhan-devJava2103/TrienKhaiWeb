const { courses } = require('../data/centerData');

const INVALID_FILTER_MESSAGE =
  'Tham số lọc không hợp lệ. Chỉ cho phép lọc các khóa học đang mở với ?status=true hoặc ?open=true.';

function getSingleQueryValue(value) {
  if (typeof value !== 'string') {
    return null;
  }
  return value.trim().toLowerCase();
}

function getCourses(req, res) {
  const hasStatus = Object.prototype.hasOwnProperty.call(req.query, 'status');
  const hasOpen = Object.prototype.hasOwnProperty.call(req.query, 'open');

  if (!hasStatus && !hasOpen) {
    return res.status(200).json({
      success: true,
      total: courses.length,
      data: courses,
    });
  }

  if (hasStatus) {
    const statusValue = getSingleQueryValue(req.query.status);
    if (statusValue !== 'true' && statusValue !== 'open') {
      return res.status(400).json({
        success: false,
        message: INVALID_FILTER_MESSAGE,
      });
    }
  }

  if (hasOpen) {
    const openValue = getSingleQueryValue(req.query.open);
    if (openValue !== 'true') {
      return res.status(400).json({
        success: false,
        message: INVALID_FILTER_MESSAGE,
      });
    }
  }

  const openCourses = courses.filter((course) => course.status === true);
  return res.status(200).json({
    success: true,
    total: openCourses.length,
    data: openCourses,
  });
}

function searchCourses(req, res) {
  const rawName = req.query.name;
  if (typeof rawName !== 'string' || rawName.trim() === '') {
    return res.status(400).json({
      success: false,
      message:
        "Vui lòng nhập từ khóa tìm kiếm qua tham số 'name' (ví dụ: /api/courses/search?name=React).",
    });
  }

  const keyword = rawName.trim();
  const normalizedKeyword = keyword.toLowerCase();
  const matched = courses.filter((course) =>
    course.courseName.toLowerCase().includes(normalizedKeyword)
  );

  if (matched.length === 0) {
    return res.status(200).json({
      success: true,
      keyword,
      total: 0,
      message: `Không tìm thấy khóa học nào phù hợp với từ khóa '${keyword}'.`,
      data: [],
    });
  }

  return res.status(200).json({
    success: true,
    keyword,
    total: matched.length,
    data: matched,
  });
}

function getCourseById(req, res) {
  const rawId = req.params.id;
  const parsedId = Number(rawId);

  if (!/^\d+$/.test(rawId) || !Number.isSafeInteger(parsedId) || parsedId <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Mã khóa học (id) không hợp lệ. Vui lòng nhập một số nguyên dương.',
    });
  }

  const course = courses.find((item) => item.id === parsedId);
  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học với mã id = ${parsedId}.`,
    });
  }

  return res.status(200).json({
    success: true,
    data: course,
  });
}

module.exports = {
  getCourses,
  searchCourses,
  getCourseById,
};
