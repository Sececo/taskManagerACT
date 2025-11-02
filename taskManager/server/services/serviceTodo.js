const repoToDo = require('../repository/repoTodo.js');

const create = (data) => {
  return repoToDo.save(data);
}

const list = () => {
  return repoToDo.getAll();
}

module.exports = {
  create,
  list
}