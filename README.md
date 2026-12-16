# Student Course Registration System

A console program in JavaScript for adding students and courses and registering students in courses. It was built for a Software Development Tools course.

## Run it

You need [Node.js](https://nodejs.org) 24 or newer.

```
git clone https://github.com/YammahTea/student-course-registration.git
cd student-course-registration
npm install
npm start
```

Choose an option by typing its number:

```
1. Add a student
2. Add a course
3. Display available courses
4. Register a student in a course
5. Display a student's registered courses
0. Exit
```

Data is kept in memory, so it is gone when the program closes.

## Test it

```
npm test
```

GitHub Actions runs the same tests on every pull request, along with a scan for leaked secrets.

## Files

| Path | Contents |
| --- | --- |
| `src/index.js` | The console menu |
| `src/registration-system.js` | The five operations and their rules |
| `src/student.js`, `src/course.js` | The student and course classes |
| `src/require-text.js` | The check for empty fields |
| `test/` | Jest tests |
| `docs/requirements.md` | Requirements and class diagram |
