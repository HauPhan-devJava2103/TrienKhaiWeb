const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

let server;
let baseUrl;

before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

after(async () => {
  if (server) {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  }
});

describe('IT Training Center Backend API', () => {
  it('GET / trả về thông tin dịch vụ và danh sách endpoint', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.endpoints));
    assert.ok(body.endpoints.length >= 5);
  });

  it('GET /health trả về trạng thái server đang hoạt động', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.status, 'OK');
    assert.equal(typeof body.message, 'string');
    assert.ok(body.message.length > 0);
    assert.equal(typeof body.timestamp, 'string');
  });

  it('GET /api/center trả về đầy đủ thông tin trung tâm', async () => {
    const res = await fetch(`${baseUrl}/api/center`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(typeof body.data.name, 'string');
    assert.equal(typeof body.data.address, 'string');
    assert.equal(typeof body.data.phone, 'string');
    assert.equal(typeof body.data.email, 'string');
  });

  it('GET /api/courses trả về toàn bộ 6 khóa học đúng kiểu dữ liệu và có cả mở/đóng', async () => {
    const res = await fetch(`${baseUrl}/api/courses`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.total, 6);
    assert.equal(body.data.length, 6);

    for (const course of body.data) {
      assert.equal(typeof course.id, 'number');
      assert.equal(typeof course.courseName, 'string');
      assert.equal(typeof course.duration, 'number');
      assert.equal(typeof course.tuition, 'number');
      assert.equal(typeof course.description, 'string');
      assert.equal(typeof course.status, 'boolean');
    }

    const openCount = body.data.filter((c) => c.status === true).length;
    const closedCount = body.data.filter((c) => c.status === false).length;
    assert.ok(openCount > 0);
    assert.ok(closedCount > 0);
  });

  it('GET /api/courses?status=true chỉ trả về các khóa học đang mở', async () => {
    const allRes = await fetch(`${baseUrl}/api/courses`);
    const allBody = await allRes.json();

    const res = await fetch(`${baseUrl}/api/courses?status=true`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.data.length > 0);
    assert.ok(body.data.length < allBody.data.length);
    assert.equal(body.total, body.data.length);
    assert.ok(body.data.every((course) => course.status === true));
  });

  it('GET /api/courses?open=true trả về cùng kết quả khóa học đang mở', async () => {
    const statusRes = await fetch(`${baseUrl}/api/courses?status=true`);
    const statusBody = await statusRes.json();

    const openRes = await fetch(`${baseUrl}/api/courses?open=true`);
    assert.equal(openRes.status, 200);
    const openBody = await openRes.json();
    assert.deepEqual(openBody.data, statusBody.data);
  });

  it('GET /api/courses?status=open trả về cùng kết quả khóa học đang mở', async () => {
    const statusRes = await fetch(`${baseUrl}/api/courses?status=true`);
    const statusBody = await statusRes.json();

    const openRes = await fetch(`${baseUrl}/api/courses?status=open`);
    assert.equal(openRes.status, 200);
    const openBody = await openRes.json();
    assert.deepEqual(openBody.data, statusBody.data);
  });

  it('GET /api/courses?status=false bị từ chối với HTTP 400', async () => {
    const res = await fetch(`${baseUrl}/api/courses?status=false`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(typeof body.message, 'string');
  });

  it('GET /api/courses?status=abc bị từ chối với HTTP 400', async () => {
    const res = await fetch(`${baseUrl}/api/courses?status=abc`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(typeof body.message, 'string');
  });

  it('GET /api/courses?status=true&open=false bị từ chối với HTTP 400', async () => {
    const res = await fetch(`${baseUrl}/api/courses?status=true&open=false`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('GET /api/courses/1 trả về chi tiết khóa học id = 1', async () => {
    const res = await fetch(`${baseUrl}/api/courses/1`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.data.id, 1);
    assert.equal(typeof body.data.courseName, 'string');
  });

  it('GET /api/courses/999 trả về HTTP 404 khi không tồn tại', async () => {
    const res = await fetch(`${baseUrl}/api/courses/999`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(typeof body.message, 'string');
  });

  it('GET /api/courses/abc trả về HTTP 400 khi id không hợp lệ', async () => {
    const res = await fetch(`${baseUrl}/api/courses/abc`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(typeof body.message, 'string');
  });

  it('GET /api/courses/0 và -1 trả về HTTP 400', async () => {
    const resZero = await fetch(`${baseUrl}/api/courses/0`);
    assert.equal(resZero.status, 400);
    const resNeg = await fetch(`${baseUrl}/api/courses/-1`);
    assert.equal(resNeg.status, 400);
  });

  it('GET /api/courses/search?name=React trả về các khóa học React (không bị /:id bắt nhầm)', async () => {
    const res = await fetch(`${baseUrl}/api/courses/search?name=React`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.data.length >= 2);
    assert.equal(body.total, body.data.length);
    assert.ok(
      body.data.every((c) => c.courseName.toLowerCase().includes('react'))
    );
  });

  it('GET /api/courses/search tìm kiếm không phân biệt chữ hoa/thường', async () => {
    const [resMixed, resLower, resUpper] = await Promise.all([
      fetch(`${baseUrl}/api/courses/search?name=React`),
      fetch(`${baseUrl}/api/courses/search?name=react`),
      fetch(`${baseUrl}/api/courses/search?name=REACT`),
    ]);

    assert.equal(resMixed.status, 200);
    assert.equal(resLower.status, 200);
    assert.equal(resUpper.status, 200);

    const [bodyMixed, bodyLower, bodyUpper] = await Promise.all([
      resMixed.json(),
      resLower.json(),
      resUpper.json(),
    ]);

    assert.deepEqual(bodyLower.data, bodyMixed.data);
    assert.deepEqual(bodyUpper.data, bodyMixed.data);
  });

  it('GET /api/courses/search?name=KhongTonTai trả về mảng rỗng và thông báo phù hợp', async () => {
    const res = await fetch(`${baseUrl}/api/courses/search?name=KhongTonTai`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.total, 0);
    assert.deepEqual(body.data, []);
    assert.equal(typeof body.message, 'string');
    assert.ok(body.message.length > 0);
  });

  it('GET /api/courses/search thiếu tham số name trả về HTTP 400', async () => {
    const res = await fetch(`${baseUrl}/api/courses/search`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('GET /api/courses/search?name=%20%20 chỉ chứa khoảng trắng trả về HTTP 400', async () => {
    const res = await fetch(`${baseUrl}/api/courses/search?name=%20%20`);
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('GET /api/nonexistent trả về HTTP 404 JSON', async () => {
    const res = await fetch(`${baseUrl}/api/nonexistent`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.equal(typeof body.message, 'string');
  });
});
