const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  bookName: {
    type: String,
    required: [true, "Book name is required"],
    trim: true,
    lowercase: true,
    minlength: [3, "Book name must be at least 3 characters long"],
    maxlength: [100, "Book name cannot exceed 100 characters"],
  },

  countInStock: {
    type: Number,
    required: [true, "Count in stock is required"],
    min: [1, "Count in stock cannot be less than 1"],
    max: [255, "Count in stock cannot exceed 255"],
  },

  price: {
    type: Number,
    required: [true, "Price is required"],
    min: [1, "Price cannot be negative"],
    max: [10000, "Price cannot exceed 10000"],
  },

  dateCreated: {
    type: Date,
    default: Date.now,
  },

  image: {
    type: String,
    required: [true, "Image URL is required"],
    validate: {
      validator: function (v) {
        if (!v) return true;
        return /^https?:\/\/.+/.test(v);
      },

      message: "Please enter a valid image URL",
    },
  },
});

bookSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

bookSchema.set("toJSON", {
  virtuals: true,
  
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
  },
});

module.exports = mongoose.model("Book", bookSchema);
