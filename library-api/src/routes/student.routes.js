const express = require("express");
const StudentController = require("../controllers/student.controller");

const router = express.Router();
const studentController = new StudentController();

router.get("/", studentController.getAllStudents.bind(studentController));
router.get("/:id", studentController.getStudentById.bind(studentController));
router.post("/", studentController.createStudent.bind(studentController));
router.put("/:id", studentController.updateStudent.bind(studentController));
router.delete("/:id", studentController.deleteStudent.bind(studentController));

module.exports = router;