exports.createUser = (req, res, next) => {
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
    });
  }

  next();
};

exports.updateUser = (req, res, next) => {
  const { name, age, email } = req.body;

  if (!name && !age && !email) {
    return res.status(400).json({
      success: false,
      message: "Nothing to update",
    });
  }

  next();
};
