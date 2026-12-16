const { Course } = require('./course');
const { Student } = require('./student');

class RegistrationSystem {
  constructor() {
    this.students = new Map();
    this.courses = new Map();
  }

  addStudent(id, name) {
    const student = new Student(id, name);
    if (this.students.has(student.id)) {
      throw new Error(`Student ${student.id} already exists`);
    }
    this.students.set(student.id, student);
    return student;
  }

  addCourse(code, title, capacity) {
    const course = new Course(code, title, capacity);
    if (this.courses.has(course.code)) {
      throw new Error(`Course ${course.code} already exists`);
    }
    this.courses.set(course.code, course);
    return course;
  }

  availableCourses() {
    return [...this.courses.values()].filter((course) => !course.isFull());
  }
}

module.exports = { RegistrationSystem };
