const db = require("../models");

function isBlank(str) {
  return !str || String(str).trim().length === 0;
}

exports.getAll = async (req, res, next) => {
  try {
    const books = await db.Book.findAll({ order: [["id", "ASC"]] });
    res.json(books);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const book = await db.Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { title, author, stock } = req.body;

    if (isBlank(title)) return res.status(400).json({ message: "title cannot be empty" });
    if (isBlank(author)) return res.status(400).json({ message: "author cannot be empty" });

    let stockVal = stock ?? 0;
    stockVal = parseInt(stockVal, 10);
    if (Number.isNaN(stockVal) || stockVal < 0) {
      return res.status(400).json({ message: "stock must be integer >= 0" });
    }

    const created = await db.Book.create({
      title: String(title).trim(),
      author: String(author).trim(),
      stock: stockVal,
    });

    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const book = await db.Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    const { title, author, stock } = req.body;

    if (title !== undefined && isBlank(title)) {
      return res.status(400).json({ message: "title cannot be empty" });
    }
    if (author !== undefined && isBlank(author)) {
      return res.status(400).json({ message: "author cannot be empty" });
    }
    if (stock !== undefined) {
      const stockVal = parseInt(stock, 10);
      if (Number.isNaN(stockVal) || stockVal < 0) {
        return res.status(400).json({ message: "stock must be integer >= 0" });
      }
      book.stock = stockVal;
    }

    if (title !== undefined) book.title = String(title).trim();
    if (author !== undefined) book.author = String(author).trim();

    await book.save();
    res.json(book);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const book = await db.Book.findByPk(req.params.id);
    if (!book) return res.status(404).json({ message: "Book not found" });

    await book.destroy();
    res.json({ message: "Book deleted" });
  } catch (err) {
    next(err);
  }
};
