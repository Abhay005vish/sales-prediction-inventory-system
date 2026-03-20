const login = (req, res) => {
  res.json({ message: "Login successful" });
};

const register = (req, res) => {
  res.json({ message: "Register successful" });
};

module.exports = { login, register };