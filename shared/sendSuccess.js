const sendSuccess = (res, data, meta = {}, status = 200) =>
  res.status(status).json({ data, meta });

export default sendSuccess;