module.exports = (err, req, res, next) => {
  console.error(err);
  if (err.errors) {
    return res.status(400).json({ error: err.errors[0].message });
  }
  res.status(500).json({ error: "Erreur serveur" });
};
