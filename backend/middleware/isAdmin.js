const isAdmin = (req, res, next) => {
  if (!req.user || !req.user.isAdmin) {
    return res.status(403).json({ msg: 'Ruxsat yo\'q — faqat adminlar uchun' });
  }
  next();
};

module.exports = isAdmin;