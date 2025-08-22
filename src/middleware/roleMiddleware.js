// usage: requireRole("admin"), or requireRole("admin", "agent")
function requireRole(...allowed) {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role) return res.status(403).json({ message: "No role on token" });
    if (!allowed.includes(role)) return res.status(403).json({ message: "Forbidden" });
    next();
  };
}

module.exports = requireRole;
