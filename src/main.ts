import { Student } from "./Student";
import { Course } from "./Course";


let students: Student[] = [
    new Student("S001", "Alice"),
    new Student("S002", "Bob"),
    new Student("S003", "Charlie")
];


let subjects = ["Math", "English", "Science", "History"];


students[0].addCourse(new Course("Math", 85));
students[0].addCourse(new Course("English", 78));
students[0].addCourse(new Course("Science", 92));
students[0].addCourse(new Course("History", 88));

students[1].addCourse(new Course("Math", 75));
students[1].addCourse(new Course("English", 82));
students[1].addCourse(new Course("Science", 68));
students[1].addCourse(new Course("History", 80));

students[2].addCourse(new Course("Math", 90));
students[2].addCourse(new Course("English", 85));
students[2].addCourse(new Course("Science", 95));
students[2].addCourse(new Course("History", 89));


console.log("ผลการเรียนก่อนเพิ่มวิชาใหม่:");
students.forEach(s => s.showInfo());


students[0].addCourse(new Course("Art", 95));
students[1].addCourse(new Course("Art", 70));
students[2].addCourse(new Course("Art", 88));

console.log("ผลการเรียนหลังเพิ่มวิชาใหม่:");
students.forEach(s => s.showInfo());
