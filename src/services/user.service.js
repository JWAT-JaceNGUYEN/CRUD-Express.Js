let users = require("../models/user.model");

exports.getAll = () => {
  return users;
};

exports.getById = (id) => {
  return users.find((u) => u.id === id);
};

exports.create = (data) => {
  const newUser = {
    id: Date.now(),
    ...data,
  };
  users.push(newUser);
  return newUser;
};

exports.update = (id, data) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;

  users[index] = { ...users[index], ...data };
  return users[index];
};

exports.remove = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;

  users.splice(index, 1);
  return true;
};
