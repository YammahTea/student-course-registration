# Requirements

Student Course Registration System, written in JavaScript.

One user, the registrar, runs the program from a console menu to add students and courses and to register students.

## Functional requirements

The wording of each requirement comes from the project brief.

| ID | Requirement | Accepted when |
| --- | --- | --- |
| R1 | Add a student. | The student is saved with an ID and a name. An empty field, an ID that is already used, or a name with digits or symbols is rejected. Hyphens, apostrophes and periods are allowed. |
| R2 | Add a course. | The course is saved with a code, a title and a capacity. An empty field, a code that is already used, or a capacity that is not a whole number of at least 1 is rejected. |
| R3 | Display available courses. | The list shows every course that still has a free seat, with the number of seats taken. Full courses are left out. |
| R4 | Register a student in a course. | The student takes one seat. An unknown student, an unknown course, a full course or a second registration in the same course is rejected. |
| R5 | Display a student's registered courses. | The list shows the code and title of each course the student is registered in. An unknown student is rejected. |

## Other requirements

- The program runs on Node.js 24.
- When an operation is rejected, the program prints the reason and returns to the menu.

## Assumptions

- An available course is a course with at least one free seat.
- Data is kept in memory, so it is gone when the program closes.
- Logging in, dropping a course and editing records are out of scope.

## Class diagram

![Class diagram](class-diagram.png)

The diagram source is [class-diagram.puml](class-diagram.puml), drawn with PlantUML.
