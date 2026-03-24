const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false, // if error then shows all error
    });

    if (error) {
      return res.status(400).json({
        errors: error.details.map((e) => e.message),
      });
    }
    next();
  };
};

module.exports = validate;
