import ApiError from "../shared/apiError.js";

function notFound(req, res, next) {
  next(new ApiError(404, "NOT_FOUND", "Route not found"));
}

export default notFound;