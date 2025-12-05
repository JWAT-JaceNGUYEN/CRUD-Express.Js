const userService = require("../services/user.service");
const { success, error } = require("../helpers/response");

exports.getAll = (req, res) => {
  return res.json(success(userService.getAll()));
};

exports.getDetail = (req, res) => {
  const id = Number(req.params.id);
  const user = userService.getById(id);

  if (!user) return res.status(404).json(error("User not found"));

  return res.json(success(user));
};

exports.create = (req, res) => {
  const newUser = userService.create(req.body);
  return res.status(201).json(success(newUser));
};

exports.update = (req, res) => {
  const id = Number(req.params.id);
  const updated = userService.update(id, req.body);

  if (!updated) return res.status(404).json(error("User not found"));

  return res.json(success(updated));
};

exports.remove = (req, res) => {
  const id = Number(req.params.id);
  const ok = userService.remove(id);

  if (!ok) return res.status(404).json(error("User not found"));

  return res.json(success("Deleted"));
};
