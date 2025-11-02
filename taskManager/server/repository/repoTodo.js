let toDos = [];

// Course functions
const save = (data) => {
  toDos.push(data);
  return data;
}
const getAll = () => {
  return courses;
}

module.exports = { save, getAll };