const readline = require('node:readline/promises');
const { RegistrationSystem } = require('./registration-system');

const system = new RegistrationSystem();
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.on('close', () => process.exit(0));

const actions = [
  {
    label: 'Add a student',
    async run() {
      const id = await rl.question('Student ID: ');
      const name = await rl.question('Student name: ');
      const student = system.addStudent(id, name);
      console.log(`Added ${student.name} (${student.id}).`);
    },
  },
  {
    label: 'Add a course',
    async run() {
      const code = await rl.question('Course code: ');
      const title = await rl.question('Course title: ');
      const capacityText = (await rl.question('Capacity: ')).trim();
      // Number() alone would also accept text like "1e3" or "0x10".
      const capacity = /^\d+$/.test(capacityText) ? Number(capacityText) : NaN;
      const course = system.addCourse(code, title, capacity);
      console.log(`Added ${course.code}: ${course.title} (capacity ${course.capacity}).`);
    },
  },
  {
    label: 'Display available courses',
    run() {
      const courses = system.availableCourses();
      if (courses.length === 0) {
        console.log('No courses are available.');
      }
      for (const course of courses) {
        console.log(`${course.code}: ${course.title} (${course.students.length}/${course.capacity} seats taken)`);
      }
    },
  },
  {
    label: 'Register a student in a course',
    async run() {
      const studentId = await rl.question('Student ID: ');
      const courseCode = await rl.question('Course code: ');
      const course = system.registerStudent(studentId, courseCode);
      console.log(`Registered ${studentId.trim()} in ${course.code}: ${course.title}.`);
    },
  },
  {
    label: "Display a student's registered courses",
    async run() {
      const courses = system.registeredCourses(await rl.question('Student ID: '));
      if (courses.length === 0) {
        console.log('This student is not registered in any course.');
      }
      for (const course of courses) {
        console.log(`${course.code}: ${course.title}`);
      }
    },
  },
];

async function main() {
  while (true) {
    console.log('\nStudent Course Registration System');
    actions.forEach((action, index) => console.log(`${index + 1}. ${action.label}`));
    console.log('0. Exit');

    const choice = (await rl.question('Choose an option: ')).trim();
    if (choice === '0') {
      rl.close();
      return;
    }

    const action = actions[Number(choice) - 1];
    if (!action) {
      console.log('Please choose a number from the menu.');
      continue;
    }

    try {
      await action.run();
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }
}

main();
