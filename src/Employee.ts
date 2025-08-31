interface Employee{
    id: number;
    name: string;
    position: "dev" | "designer" | "manager";
    salary: number;
};

const employees: Employee[] = [
  { id: 1, name: "Alice", position: "dev" , salary: 70000 },
  { id: 2, name: "Bob", position: "designer", salary: 65000 },
  { id: 3, name: "Charlie", position: "dev" , salary: 72000},
];

//สร้างฟังก์ชันเพื่อแสดงรายชื่อสมาชิกทังหมด
const listEmployees = (emps: Employee[]) => {
    emps.forEach(e => {
        console.log(`ID: ${e.id}, Name: ${e.name}, Position: ${e.position}, Salary: ${e.salary}`);
    });
};
listEmployees(employees);
//สร้างฟังก์ชันเพื่อค้นหาสมาชิก
const findByName = (name: string) => employees.find(e => e.name === name);

const foundEmployee = findByName("Bob");
if (foundEmployee) {
    console.log(`พบสมาชิกชื่อ Bob: ${foundEmployee.name}`);
} else {
    console.log("ไม่พบสมาชิกชื่อ Bob");
}