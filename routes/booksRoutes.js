const express = require("express");
const BookModel = require("../models/bookModels");
const {
  createBookValidation,
  updateBookValidation,
  handleValidationErrors,
  idvalidation,
} = require("../validators/bookValidator");



const router = express.Router();

router.post(
  "/",
  createBookValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const newBook = await BookModel.create(req.body);
      res.status(201).json(newBook);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

router.get("/", async (req, res) => {
  try {
    const bookList = await BookModel.find();
    res.status(200).send(bookList);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/:id", idvalidation, handleValidationErrors, async (req, res) => {
  try {
    const book = await BookModel.findById(req.params.id);

    if (!book) {
      return res.status(404).json({ message: req.t("bookNotFound") });
    }
    res.status(200).json(book);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.delete("/:id", idvalidation, handleValidationErrors, async (req, res) => {
  try {
    const deletedBook = await BookModel.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ message: req.t("bookNotFound") });
    }
    res.status(200).json({ message: req.t("bookDeleted") });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.put(
  "/:id",
  idvalidation,
  handleValidationErrors,
  updateBookValidation,
  handleValidationErrors,
  async (req, res) => {
    try {
      const updatedBook = await BookModel.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      );

      if (!updatedBook) {
        return res.status(404).json({ message: req.t("bookNotFound") });
      }
      res
        .status(200)
        .json({ message: req.t("bookUpdated"), updatedBook });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  },
);

module.exports = router;
