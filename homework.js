const courses = [
    { code: "WEB210", title: "Intro to Web", credits: 3, enrolled: 24, cap: 30 },
    { code: "WEB250", title: ".NET Web Dev", credits: 4, enrolled: 30, cap: 30 },
    { code: "DAT200", title: "SQL Fundamentals", credits: 3, enrolled: 12, cap: 25 },
    { code: "PRG115", title: "Intro to C#", credits: 4, enrolled: 28, cap: 30 },
    { code: "WEB300", title: "Advanced Web Topics", credits: 4, enrolled: 0, cap: 30 }
];


/*
courseLine(course) — returns "WEB250: .NET Web Dev (4 credits)" for the given course. Use destructuring + a template literal.
isFull(course) — returns true if enrolled equals cap (remember ===).
openCourses(courses) — returns a new array of the course objects that are not full.
courseTitles(courses) — returns an array of just the titles.
openCourseLines(courses) — returns an array of courseLine-formatted strings for open courses only. Don't start from scratch: openCourses and courseLine already do the heavy lifting — chain them together with map. This one can be a single short line.
findCourse(courses, code) — returns the course object with the given code, or undefined.
addCourse(courses, newCourse) — returns a new array with the course appended. No .push() — this is spread. A course to test with: */

function courseLine(course) { return `${course.code}: ${course.title} (${course.credits} credits)`; }
function isFull(course) { return course.enrolled === course.cap; }
function openCourses(courses) { return courses.filter(c => !isFull(c)); }
function courseTitles(courses) { return courses.map(c => c.title); }
function openCourseLines(courses) { return openCourses(courses).map(courseLine); }
function findCourse(courses, code) { return courses.find(c => c.code === code); }
function addCourse(courses, newCourse) { return [...courses, newCourse]; }
function totalCredits(courses) { return courses.reduce((sum, c) => sum + c.credits, 0); }

console.group("Tests");
console.log(courseLine(courses[1]));      // "WEB250: .NET Web Dev (4 credits)"
console.log(openCourseLines(courses));    // ["WEB210: Intro to Web (3 credits)", ...]
console.log(totalCredits(courses));       // 14
console.log(findCourse(courses, "DAT200"));
console.log(addCourse(courses, { code: "NEW100", title: "New", credits: 1, enrolled: 0, cap: 10 }));
console.log(courses);
console.log(openCourses(courses));
console.log(courseTitles(courses));
console.log(openCourseLines(courses));
console.log(totalCredits(courses)); 
console.groupEnd();