// 1. ობიექტის მეთოდი
// const rectangle = {
//   width: 10,
//   height: 5,
//   getArea() {
//     return this.width * this.height;
//   },
//   getPerimeter() {
//     return 2 * (this.width + this.height);
//   },
// };

// console.log(rectangle.getArea());
// console.log(rectangle.getPerimeter());



// 2. ობიექტების მასივი
// const people = [
//   { name: "Giorgi", age: 21 },
//   { name: "Nika", age: 19 },
//   { name: "Mariam", age: 25 },
//   { name: "Lika", age: 30 },
// ];

// people.forEach((person) => console.log(person.name));
// console.log(people.map((person) => person.name));
// const totalAge = people.reduce((sum, person) => sum + person.age, 0);
// console.log(totalAge);



// 3. filter + reduce
// const products = [
//   { title: "Mouse", price: 15 },
//   { title: "Keyboard", price: 45 },
//   { title: "USB Cable", price: 7 },
//   { title: "Headphones", price: 29.9 },
//   { title: "Webcam", price: 52 },
// ];

// const expensiveTotal = products
//   .filter((product) => product.price > 20)
//   .reduce((sum, product) => sum + product.price, 0);
// console.log(expensiveTotal);



// 4. ობიექტების დალაგება
// const movies = [
//   { title: "Inception", year: 2010 },
//   { title: "Interstellar", year: 2014 },
//   { title: "Memento", year: 2000 },
//   { title: "Tenet", year: 2020 },
// ];

// const moviesAsc = [...movies].sort((a, b) => a.year - b.year);
// const moviesDesc = [...movies].sort((a, b) => b.year - a.year);
// console.log(moviesAsc);
// console.log(moviesDesc);
// console.log(movies);



// 5. ყველაზე ძვირი
// const laptops = [
//   { model: "Dell XPS 13", price: 1800 },
//   { model: "MacBook Pro 14", price: 2499 },
//   { model: "Lenovo ThinkPad X1", price: 2100 },
//   { model: "Asus Zephyrus G14", price: 1999 },
// ];

// const mostExpensiveBySort = [...laptops].sort((a, b) => b.price - a.price)[0];
// console.log(mostExpensiveBySort.model, mostExpensiveBySort.price);

// const mostExpensiveByReduce = laptops.reduce((max, laptop) =>
//   laptop.price > max.price ? laptop : max
// );
// console.log(mostExpensiveByReduce.model, mostExpensiveByReduce.price);



// 6. რა დაიბეჭდება?
// const obj = { name: "giorgi", age: 44 };
// obj.name = "luka";
// console.log(obj.name);

// let word = "lika";
// word[0] = "n";
// console.log(word);
// // ობიექტი არის reference ტიპი და მისი mutation შესაძლებელია, ხოლო სტრინგი (word) არის primitive და immutable ტიპი, ამიტომ ინდექსით მისი სიმბოლოს შეცვლა არ მუშაობს.



// 7. გამოძახებების რიგი
// function one() {
//   console.log(1);
//   two();
// }
// function two() {
//   console.log(2);
//   three();
// }
// function three() {
//   console.log(3);
// }
// one();
// console.log(4);



// 8. callback
// function calculate(a, b, callback) {
//   return callback(a, b);
// }

// console.log(calculate(4, 5, (x, y) => x + y));
// console.log(calculate(4, 5, (x, y) => x * y));
// console.log(calculate(4, 5, (x, y) => (x > y ? x : y)));


// 9. setTimeout
// console.log("დაწყება");
// setTimeout(() => {
//   console.log("ტაიმერი ჩაირთო");
// }, 2000);
// console.log("დასასრული");
// // setTimeout არის ასინქრონული ფუნქცია: კოდი არ ჩერდება და არ ელოდება 2 წამის გასვლას, ამიტომ ჯერ სინქრონული console.log("დასასრული") სრულდება და ამის შემდეგ Event Loop-ის საშუალებით, სრულდება ტაიმერის callback.


// 10. setInterval
// let count = 5;
// const timer = setInterval(() => {
//   console.log(count);
//   if (count === 1) {
//     console.log("დასრულდა!");
//     clearInterval(timer);
//   }
//   count--;
// }, 1000);


// 11. fetch
// async function getUsers() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users");
//   const users = await res.json();
//   users.forEach((user) => {
//     console.log(`${user.name} - ${user.email} - ${user.address.city}`);
//   });
// }

// getUsers();


// 12. ბონუსი
// async function getTodosCount() {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos");
//   const todos = await res.json();
//   const completed = todos.filter((todo) => todo.completed).length;
//   const notCompleted = todos.length - completed;
//   console.log(`შესრულებულია: ${completed}, არ არის: ${notCompleted}`);
// }

// getTodosCount();