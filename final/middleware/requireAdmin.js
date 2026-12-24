// lets only a logged in admin go further
function requireAdmin(req, res, next) {
  if (req.session.isAdmin) return next();

  req.flash("error", "Please log in first");
  res.redirect("/admin/login");
}

module.exports = requireAdmin;
