// const { logger } = require("@librechat/data-schemas");
// const { resetPassword } = require("~/server/services/AuthService");

// const resetPasswordController = async (req, res) => {
//   try {
//     const { userId, token, password } = req.body;
//     const { message } = await resetPassword(userId, token, password);
//     return res.status(200).json({ message });
//   } catch (err) {
//     logger.error("[resetPasswordController]", err);
//     return res.status(500).json({ message: "Something went wrong" });
//   }
// };

// module.exports = { resetPasswordController };
