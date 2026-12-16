const { requireText } = require('./require-text');

class Course {
  constructor(code, title, capacity) {
    this.code = requireText(code, 'Course code');
    this.title = requireText(title, 'Course title');
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new Error('Capacity must be a whole number of at least 1');
    }
    this.capacity = capacity;
    this.students = [];
  }

  isFull() {
    return this.students.length >= this.capacity;
  }
}

module.exports = { Course };
