const { Student } = require('./student');

class RegistrationSystem {
  constructor() {
    this.students = new Map();
  }

  addStudent(id, name) {
    const student = new Student(id, name);
    if (this.students.has(student.id)) {
      throw new Error(`Student ${student.id} already exists`);
    }
    this.students.set(student.id, student);
    return student;
  }
}

module.exports = { RegistrationSystem };
