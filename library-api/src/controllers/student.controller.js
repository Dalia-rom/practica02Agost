class StudentController {
  async getStudentById(req, res) {
    try {
      const student = await Student.findByPk(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.json(student);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async getAllStudents(req, res) {
    try {
      const students = await Student.findAll();
      res.json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async createStudent(req, res) {
    try {
      const student = await Student.create(req.body);
      res.status(201).json(student);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async updateStudent(req, res) {
    try {
      const student = await Student.findByPk(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      await student.update(req.body);
      res.json(student);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  async deleteStudent(req, res) {
    try {
      const student = await Student.findByPk(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      await student.destroy();
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new StudentController();