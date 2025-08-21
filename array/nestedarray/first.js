









//nested array

//[id, name, designation, location, salary, experience]

// employee =[ 
//     [1000,'Neel','developer','kochi',25000,3],
//     [1001,'Max','tester','TVM',20000,2],
//     [1002,'MAxwell','QA','kochi',35000,4],
//     [1003,'Vyom','QA','kochi',45000,5],
//     [1004,'Laisha','tester','TVM',55000,7],
//     [1005,'Aahan','developer','TVM',15000,1],
//     [1006,'Aahil','QA','kochi',20000,2],
//     [1007,'Shayan','developer','kochi',30000,3],
//     [1008,'Nihaan','developer','TVM',25000,3]
// ]

// print all employee name 

//print total numbers of employee


//print developer employee details


//print employee whose salary > 30000


// print details of employee Laisha


//arrange employee based on their salary in descending order


//arrange employee based on their experience in ascending order

// print the employ name whose have the higest salary












//nested array

// [id, name, designation, location, salary, experience]
let employee = [ 
    [1000,'Neel','developer','kochi',25000,3],
    [1001,'Max','tester','TVM',20000,2],
    [1002,'Maxwell','QA','kochi',35000,4],
    [1003,'Vyom','QA','kochi',45000,5],
    [1004,'Laisha','tester','TVM',55000,7],
    [1005,'Aahan','developer','TVM',15000,1],
    [1006,'Aahil','QA','kochi',20000,2],
    [1007,'Shayan','developer','kochi',30000,3],
    [1008,'Nihaan','developer','TVM',25000,3]
];

// 1. Print all employee names
console.log("All Employee Names:");
employee.forEach(emp => console.log(emp[1]));

console.log("----------------------------");

// 2. Print total number of employees
console.log("Total Employees:", employee.length);

console.log("----------------------------");

// 3. Print developer employee details
console.log("Developer Employee Details:");
employee.filter(emp => emp[2] === 'developer').forEach(emp => console.log(emp));

console.log("----------------------------");

// 4. Print employees whose salary > 30000
console.log("Employees with Salary > 30000:");
employee.filter(emp => emp[4] > 30000).forEach(emp => console.log(emp));

console.log("----------------------------");

// 5. Print details of employee Laisha
console.log("Details of Laisha:");
employee.filter(emp => emp[1] === 'Laisha').forEach(emp => console.log(emp));

console.log("----------------------------");

// 6. Arrange employees by salary in descending order
console.log("Employees Sorted by Salary (Descending):");
let salaryDesc = [...employee].sort((a, b) => b[4] - a[4]);
console.log(salaryDesc);

console.log("----------------------------");

// 7. Arrange employees by experience in ascending order
console.log("Employees Sorted by Experience (Ascending):");
let expAsc = [...employee].sort((a, b) => a[5] - b[5]);
console.log(expAsc);

console.log("----------------------------");

// 8. Print the employee name with the highest salary
let highestSalaryEmp = employee.reduce((prev, curr) => prev[4] > curr[4] ? prev : curr);
console.log("Employee with Highest Salary:", highestSalaryEmp[1]);
