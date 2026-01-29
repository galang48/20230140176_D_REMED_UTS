module.exports = (req, res, next) => {
  const raw = req.header("x-user-id");
  const userId = parseInt(raw, 10);

  if (!raw || Number.isNaN(userId) || userId < 1) {
    return res.status(401).json({ message: "Missing/invalid header: x-user-id" });
  }

  req.userId = userId;
  next();
};
