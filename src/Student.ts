import { Course } from "./Course";

export class Student {
    studentID: string;
    name: string;
    courses: Course[];

    constructor(studentID: string, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    addCourse(course: Course) {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        let total = this.courses.reduce((sum, c) => sum + c.grade, 0);
        return total / this.courses.length;
    }

    showInfo() {
        console.log(`Student: ${this.studentID} - ${this.name}`);
        this.courses.forEach(c => {
            console.log(`   ${c.subjectName}: ${c.grade}`);
        });
        console.log(`   Average: ${this.getAverage().toFixed(2)}\n`);
    }
}
