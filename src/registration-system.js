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

  registerStudent(studentId, courseCode) {
    const student = this.findStudent(studentId);
    const course = this.findCourse(courseCode);
    if (course.students.includes(student)) {
      throw new Error(`${student.name} is already registered in ${course.code}`);
    }
    if (course.isFull()) {
      throw new Error(`Course ${course.code} is full`);
    }
    course.students.push(student);
    return course;
  }

  registeredCourses(studentId) {
    const student = this.findStudent(studentId);
    return [...this.courses.values()].filter((course) => course.students.includes(student));
  }

  findStudent(id) {
    const student = this.students.get(id.trim());
    if (!student) {
      throw new Error(`Student ${id.trim()} was not found`);
    }
    return student;
  }

  findCourse(code) {
    const course = this.courses.get(code.trim());
    if (!course) {
      throw new Error(`Course ${code.trim()} was not found`);
    }
    return course;
  }
}

module.exports = { RegistrationSystem };
