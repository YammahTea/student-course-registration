const { requireText } = require('./require-text');

class Student {
  constructor(id, name) {
    this.id = requireText(id, 'Student ID');
    this.name = requireText(name, 'Student name');
  }
}

module.exports = { Student };
