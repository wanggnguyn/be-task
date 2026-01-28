const { z } = require("zod");

const loginSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email là bắt buộc" })
      .email("Định dạng email không hợp lệ")
      .trim(),
    password: z
      .string()
      .min(8, "Mật khẩu phải từ 8 ký tự")
      .max(32, "Mật khẩu quá dài"),
  }),
});


module.exports = { loginSchema };
