import { validationResult } from "express-validator";

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const hasLengthError = errors
      .array()
      .some(
        (err) =>
          err.msg.toLowerCase().includes("panjang") ||
          err.msg.toLowerCase().includes("maksimal") ||
          err.msg.toLowerCase().includes("minimum") ||
          err.msg.toLowerCase().includes("length")
      );

    return res.status(hasLengthError ? 422 : 400).json({
      message: "Validasi gagal",
      errors: errors.array().map((e) => {
        return {
          field: e.path,
          message: e.msg,
        };
      }),
    });
  }
  next();
};
