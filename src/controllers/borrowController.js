const db = require("../models");

exports.borrow = async (req, res, next) => {
  const t = await db.sequelize.transaction();
  try {
    const { bookId, latitude, longitude } = req.body;

    const parsedBookId = parseInt(bookId, 10);
    const lat = Number(latitude);
    const lon = Number(longitude);

    if (Number.isNaN(parsedBookId) || parsedBookId < 1) {
      await t.rollback();
      return res.status(400).json({ message: "bookId must be a valid integer" });
    }
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      await t.rollback();
      return res.status(400).json({ message: "latitude/longitude must be valid numbers" });
    }

    const book = await db.Book.findByPk(parsedBookId, { transaction: t });
    if (!book) {
      await t.rollback();
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.stock < 1) {
      await t.rollback();
      return res.status(400).json({ message: "Stock not available" });
    }

    // Kurangi stok
    book.stock = book.stock - 1;
    await book.save({ transaction: t });

    // Catat log peminjaman + lokasi
    const log = await db.BorrowLog.create(
      {
        userId: req.userId,
        bookId: book.id,
        latitude: lat,
        longitude: lon,
      },
      { transaction: t }
    );

    await t.commit();
    res.status(201).json({
      message: "Borrow success",
      book: { id: book.id, title: book.title, stock: book.stock },
      borrowLog: log,
    });
  } catch (err) {
    await t.rollback();
    next(err);
  }
};
