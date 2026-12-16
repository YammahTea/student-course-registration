const { requireText } = require('./require-text');

// \p{L} and \p{M} match letters and accents in any script, so Arabic names work too.
const NAME_PATTERN = /^\p{L}[\p{L}\p{M} .'\u2019-]*$/u;

class Student {
  constructor(id, name) {
    this.id = requireText(id, 'Student ID');
    this.name = requireText(name, 'Student name');
    if (!NAME_PATTERN.test(this.name)) {
      throw new Error('Student name can only contain letters, spaces, hyphens, apostrophes and periods');
    }
  }
}

module.exports = { Student };
