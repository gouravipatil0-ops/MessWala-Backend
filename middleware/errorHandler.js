import { ZodError } from "zod";
import ApiError from "../shared/apiError.js";

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  let status = 500;
  let code = "INTERNAL_ERROR";
  let message = "Something went wrong";
  let details = [];

  if (err instanceof ApiError) {
    // errors your team throws on purpose
    ({ status, code, message, details } = err);
  } else if (err instanceof ZodError) {
    // wrong input caught by Zod
    status = 400; code = "VALIDATION_ERROR"; message = "Invalid input";
    details = err.issues.map((i) => ({ field: i.path.join("."), message: i.message }));
  } else if (err.name === "ValidationError") {
    // Mongoose schema rules failed
    status = 400; code = "VALIDATION_ERROR"; message = "Invalid input";
    details = Object.keys(err.errors).map((field) => ({ field }));
  } else if (err.name === "CastError") {
    // for example, a badly formed id
    status = 400; code = "INVALID_ID"; message = "Invalid value";
  } else if (err.code === 11000) {
    // MongoDB duplicate value
    status = 409; code = "DUPLICATE"; message = "Record already exists";
  } else if (err.type === "entity.parse.failed") {
    status = 400; code = "INVALID_JSON"; message = "Invalid JSON";
  }

  if (status === 500) console.error(err); // shown only in your terminal

  res.status(status).json({ error: { code, message, details } });
}

export default errorHandler;