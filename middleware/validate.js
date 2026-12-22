const validate = (schemas) => (req, res, next) => {
  req.validated = {};
  for (const key of ["body", "query", "params"]) {
    if (!schemas[key]) continue;
    const result = schemas[key].safeParse(req[key]);
    if (!result.success) return next(result.error);
    req.validated[key] = result.data;
  }
  next();
};

export default validate;