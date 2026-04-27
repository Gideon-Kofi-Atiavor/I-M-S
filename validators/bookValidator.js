const { body, validationResult, param } = require("express-validator");

const createBookValidation = [
  body("bookName")
    .notEmpty()
    .withMessage((value, { req }) => req.t('bookNameRequired'))
    .isLength({ min: 3, max: 100 })
    .withMessage((value, { req }) => req.t('bookNameLength')),

  body("price")
    .notEmpty()
    .withMessage((value, { req }) => req.t('priceRequired'))
    .isFloat({ min: 1, max: 10000 })
    .withMessage((value, { req }) => req.t('priceRange')),

  body("countInStock")
    .notEmpty()
    .withMessage((value, { req }) => req.t('countInStockRequired'))
    .isInt({ min: 1, max: 255 })
    .withMessage((value, { req }) => req.t('countInStockRange')),

  body("image")
    .notEmpty()
    .withMessage((value, { req }) => req.t('imageRequired'))
    .isURL()
    .withMessage((value, { req }) => req.t('imageInvalid')),
];

const updateBookValidation = [
  body("bookName")
    .optional()
    .isLength({ min: 3, max: 100 })
    .withMessage((value, { req }) => req.t('bookNameLength')),

  body("price")
    .optional()
    .isFloat({ min: 1, max: 10000 })
    .withMessage((value, { req }) => req.t('priceRange')),

  body("countInStock")
    .optional()
    .isInt({ min: 1, max: 255 })
    .withMessage((value, { req }) => req.t('countInStockRange')),

  body("image")
    .optional()
    .isURL()
    .withMessage((value, { req }) => req.t('imageInvalid')),
];

const idvalidation = [
  param("id")
    .isMongoId()
    .withMessage((value, { req }) => req.t('invalidId')),
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = {
  createBookValidation,
  updateBookValidation,
  handleValidationErrors,
  idvalidation,
};