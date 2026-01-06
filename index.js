const numbers = [5, 10, 15, 20, 25];

const squaredNumbers = numbers.map(num => num * num);
const evenNumbers = numbers.filter(num => num % 2 === 0);
const sumNumbers = numbers.reduce((sum, num) => sum + num, 0);

console.log(squaredNumbers);
console.log(evenNumbers);
console.log(sumNumbers);


const students = [
  { id: 1, name: 'Alice', grade: 85 },
  { id: 2, name: 'Bob', grade: 75 },
  { id: 3, name: 'Charlie', grade: 95 },
  { id: 4, name: 'David', grade: 60 }
];

const studentNames = students.map(student => student.name);
const passedStudents = students.filter(student => student.grade >= 70);
const averageGrade =
  students.reduce((sum, student) => sum + student.grade, 0) / students.length;

console.log(studentNames);
console.log(passedStudents);
console.log(averageGrade);


const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Mouse', price: 20 },
  { id: 3, name: 'Keyboard', price: 50 },
  { id: 4, name: 'Monitor', price: 150 }
];

const cheapProducts = products.filter(product => product.price < 100);
const cheapProductInfo = cheapProducts.map(product => ({
  name: product.name,
  price: product.price
}));
const totalPrice = cheapProducts.reduce(
  (sum, product) => sum + product.price,
  0
);

console.log(cheapProductInfo);
console.log(totalPrice);
