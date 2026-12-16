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

describe('add a course', () => {
  test('saves the course with a code, a title and a capacity', () => {
    system.addCourse('SE301', 'Software Tools', 30);
    expect(system.courses.get('SE301')).toMatchObject({
      code: 'SE301',
      title: 'Software Tools',
      capacity: 30,
    });
  });

  test('rejects a code that is already used', () => {
    system.addCourse('SE301', 'Software Tools', 30);
    expect(() => system.addCourse('SE301', 'Databases', 20)).toThrow('Course SE301 already exists');
  });

  test.each([
    ['', 'Software Tools', 'Course code cannot be empty'],
    ['SE301', '', 'Course title cannot be empty'],
  ])('rejects an empty field (%j, %j)', (code, title, message) => {
    expect(() => system.addCourse(code, title, 30)).toThrow(message);
  });

  test.each([0, -1, 2.5, NaN])('rejects a capacity of %p', (capacity) => {
    expect(() => system.addCourse('SE301', 'Software Tools', capacity)).toThrow(
      'Capacity must be a whole number of at least 1',
    );
  });
});

describe('display available courses', () => {
  test('lists nothing when there are no courses', () => {
    expect(system.availableCourses()).toEqual([]);
  });

  test('lists courses with a free seat and leaves out full ones', () => {
    const tools = system.addCourse('SE301', 'Software Tools', 1);
    const databases = system.addCourse('CS220', 'Databases', 2);
    const student = system.addStudent('S001', 'Omar Khaled');
    tools.students.push(student);
    databases.students.push(student);
    expect(system.availableCourses()).toEqual([databases]);
  });
});
