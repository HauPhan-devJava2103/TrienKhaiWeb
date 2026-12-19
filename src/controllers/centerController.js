const { centerInfo } = require('../data/centerData');

function getCenterInfo(req, res) {
  return res.status(200).json({
    success: true,
    data: centerInfo,
  });
}

module.exports = {
  getCenterInfo,
};
