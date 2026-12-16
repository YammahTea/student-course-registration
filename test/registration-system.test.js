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

describe('student names', () => {
  test.each(['123', 'Omar2', '\u0661\u0662', '---', '@Omar'])('rejects %j', (name) => {
    expect(() => system.addStudent('S001', name)).toThrow('Student name can only contain letters');
  });

  test.each(['Omar Khaled', 'Al-Daoud', "Ra'ed", 'Omar K.', '\u0639\u0645\u0631 \u062e\u0627\u0644\u062f'])(
    'accepts %j',
    (name) => {
      expect(system.addStudent('S001', name).name).toBe(name);
    },
  );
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
    system.addCourse('SE301', 'Software Tools', 1);
    const databases = system.addCourse('CS220', 'Databases', 2);
    system.addStudent('S001', 'Omar Khaled');
    system.registerStudent('S001', 'SE301');
    system.registerStudent('S001', 'CS220');
    expect(system.availableCourses()).toEqual([databases]);
  });
});

describe('register a student in a course', () => {
  beforeEach(() => {
    system.addStudent('S001', 'Omar Khaled');
    system.addStudent('S002', 'Lina Haddad');
    system.addCourse('SE301', 'Software Tools', 1);
  });

  test('gives the student a seat', () => {
    const course = system.registerStudent('S001', 'SE301');
    expect(course.students).toEqual([system.students.get('S001')]);
  });

  test('rejects an unknown student', () => {
    expect(() => system.registerStudent('S999', 'SE301')).toThrow('Student S999 was not found');
  });

  test('rejects an unknown course', () => {
    expect(() => system.registerStudent('S001', 'XX999')).toThrow('Course XX999 was not found');
  });

  test('rejects a second registration in the same course', () => {
    system.registerStudent('S001', 'SE301');
    expect(() => system.registerStudent('S001', 'SE301')).toThrow(
      'Omar Khaled is already registered in SE301',
    );
  });

  test('rejects a student when the course is full', () => {
    const course = system.registerStudent('S001', 'SE301');
    expect(() => system.registerStudent('S002', 'SE301')).toThrow('Course SE301 is full');
    expect(course.students).toHaveLength(1);
  });
});

describe("display a student's registered courses", () => {
  test('lists only the courses the student is registered in', () => {
    system.addStudent('S001', 'Omar Khaled');
    const tools = system.addCourse('SE301', 'Software Tools', 30);
    system.addCourse('CS220', 'Databases', 30);
    system.registerStudent('S001', 'SE301');
    expect(system.registeredCourses('S001')).toEqual([tools]);
  });

  test('lists nothing for a student with no registrations', () => {
    system.addStudent('S001', 'Omar Khaled');
    expect(system.registeredCourses('S001')).toEqual([]);
  });

  test('rejects an unknown student', () => {
    expect(() => system.registeredCourses('S999')).toThrow('Student S999 was not found');
  });
});
