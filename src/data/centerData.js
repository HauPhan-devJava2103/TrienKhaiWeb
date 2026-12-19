const centerInfo = {
  name: 'Trung tâm Đào tạo Tin học TechEdu',
  address: '123 Đường Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh',
  phone: '028 3835 1234',
  email: 'contact@techedu.edu.vn',
};

const courses = [
  {
    id: 1,
    courseName: 'Lập trình ReactJS từ cơ bản đến nâng cao',
    duration: 48,
    tuition: 4500000,
    description:
      'Xây dựng giao diện web hiện đại với ReactJS, Hooks, React Router và quản lý trạng thái ứng dụng.',
    status: true,
  },
  {
    id: 2,
    courseName: 'Node.js & Express Backend',
    duration: 40,
    tuition: 4200000,
    description:
      'Thiết kế và triển khai RESTful API với Node.js, Express, xử lý middleware và triển khai lên Internet.',
    status: true,
  },
  {
    id: 3,
    courseName: 'Phát triển ứng dụng di động với React Native',
    duration: 60,
    tuition: 5500000,
    description:
      'Phát triển ứng dụng di động đa nền tảng Android và iOS bằng React Native và tích hợp API.',
    status: false,
  },
  {
    id: 4,
    courseName: 'Lập trình Python cho phân tích dữ liệu',
    duration: 50,
    tuition: 4800000,
    description:
      'Làm quen Python, NumPy, Pandas và trực quan hóa dữ liệu phục vụ phân tích kinh doanh.',
    status: true,
  },
  {
    id: 5,
    courseName: 'Thiết kế Web HTML, CSS & JavaScript',
    duration: 36,
    tuition: 3200000,
    description:
      'Nền tảng xây dựng website responsive chuẩn SEO với HTML5, CSS3 và JavaScript ES6+.',
    status: true,
  },
  {
    id: 6,
    courseName: 'Cơ sở dữ liệu SQL & MongoDB',
    duration: 44,
    tuition: 4000000,
    description:
      'Thiết kế, truy vấn và tối ưu cơ sở dữ liệu quan hệ SQL và cơ sở dữ liệu NoSQL MongoDB.',
    status: false,
  },
];

module.exports = {
  centerInfo,
  courses,
};
