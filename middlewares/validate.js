const { z } = require("zod");

const validate = (schema) => async (req, res, next) => {
  try {
    const result = await schema.parseAsync({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    req.body = result.body;
    req.query = result.query;
    req.params = result.params;

    return next();
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errorDetails = error.issues?.map((err) => ({
        field: err.path[1],
        message: err.message,
      }));

      return res.status(400).json({
        status: "fail",
        message: "Dữ liệu không hợp lệ",
        errors: errorDetails,
      });
    }

    // Các lỗi hệ thống khác
    next(error);
  }
};

module.exports = validate;
