module.exports = (role) => (req, res, next) => {
  const userRole = req.header("x-user-role");
  if (!userRole) {
    return res.status(401).json({ message: "Missing header: x-user-role" });
  }
  if (userRole !== role) {
    return res.status(403).json({ message: `Forbidden. Requires role: ${role}` });
  }
  next();
};
