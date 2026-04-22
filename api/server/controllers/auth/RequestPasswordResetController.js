const { logger } = require('@librechat/data-schemas');
const { requestPasswordReset } = require('~/server/services/AuthService');

const requestPasswordResetController = async (req, res) => {
  try {
    const { message, link } = await requestPasswordReset(req);
    if (link) {
      return res.status(200).json({ message, link });
    }
    return res.status(200).json({ message });
  } catch (err) {
    logger.error('[requestPasswordResetController]', err);
    return res.status(500).json({ message: 'Something went wrong' });
  }
};

module.exports = { requestPasswordResetController };
