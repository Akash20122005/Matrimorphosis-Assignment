"use strict";
var EmployeeStatus;
(function (EmployeeStatus) {
    EmployeeStatus["Active"] = "ACTIVE";
    EmployeeStatus["Inactive"] = "INACTIVE";
})(EmployeeStatus || (EmployeeStatus = {}));
class EmployeeService {
    constructor() {
        this.employees = [];
    }
    addEmployee(employee) {
        this.employees.push(employee);
    }
    getEmployeeById(id) {
        return this.employees.find(emp => emp.id === id);
    }
    calculateBonus(employee) {
        return (employee.salary ?? 0) * 0.10;
    }
    printEmployee(employee) {
        console.log(employee.name.toUpperCase());
    }
}
const employeeService = new EmployeeService();
employeeService.addEmployee({
    id: 101,
    name: "Rahul",
    department: "Engineering"
});
employeeService.addEmployee({
    id: 102,
    name: "Priya",
    department: "QA",
    salary: 50000
});
const employee = employeeService.getEmployeeById(101);
if (employee) {
    console.log(employee.department);
    console.log(employeeService.calculateBonus(employee));
    employeeService.printEmployee(employee);
}
