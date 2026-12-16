const { RegistrationSystem } = require('../src/registration-system');

let system;

beforeEach(() => {
  system = new RegistrationSystem();
});

describe('add a student', () => {
  test('saves the student with an ID and a name', () => {
    system.addStudent(' S001 ', 'Omar Khaled');
    expect(system.students.get('S001')).toEqual({ id: 'S001', name: 'Omar Khaled' });
  });

  test('rejects an ID that is already used', () => {
    system.addStudent('S001', 'Omar Khaled');
    expect(() => system.addStudent('S001', 'Lina Haddad')).toThrow('Student S001 already exists');
  });

  test.each([
    ['', 'Omar Khaled', 'Student ID cannot be empty'],
    ['S001', '  ', 'Student name cannot be empty'],
  ])('rejects an empty field (%j, %j)', (id, name, message) => {
    expect(() => system.addStudent(id, name)).toThrow(message);
  });
});
