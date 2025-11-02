
const express = require('express');
const router = express.Router();
const controller = require('../controllers/controllerToDo');

router.post('/', controller.createTask);
router.get('/', controller.listTask);

module.exports = router;



// import express from 'express';
// const app = express();
// import todo from '../../src/controllers/views/toDo.vue';
// port = 3000;
// app.use(express.json());
// app.get('/', (req, res) => {
//   res.require('../App.vue');
// });

// app.get('/tasks', () => {
//   todo;
//   console.log('Hola');
// });





// app.listen(port, () => {
//   console.log(`Server is running on port ${port}`);
// });


// export default app;



// // router.get('/tasks', controller.createCourse);
// // router.get('/tasks/:id', controller.listCou);
// // router.post('/tasks', controller.addTodo);
// // router.put('/tasks/:id', controller.deleteCourse);
// // router.patch('/tasks/:id/status', controller.getCourse);
// // router.delete('/tasks/:id', controller.getCourses);
// // router.get('/tasks/summary', controller.getCoursesByStatus);

// // router.listen