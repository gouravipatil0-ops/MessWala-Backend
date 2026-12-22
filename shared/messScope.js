// Read/Update/Delete sathi filter madhe messId jodto
const withMess = (req, filter = {}) => ({
  ...filter,
  messId: req.user.messId,
});

// Create sathi data madhe messId jodto
const createWithMess = (req, data = {}) => ({
  ...data,
  messId: req.user.messId,
});

// ID ne ek record anto, to dusrya mess cha asel tar 404 phekto
const findOneOr404 = async (Model, req, id) => {
  const doc = await Model.findOne(withMess(req, { _id: id }));

  if (!doc) {
    const error = new Error('Record not found');
    error.statusCode = 404;
    throw error;
  }
  return doc;
};

module.exports = { withMess, createWithMess, findOneOr404 };