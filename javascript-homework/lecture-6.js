// 1
// function greet(name = "სტუმარი") {
//   console.log(`გამარჯობა, ${name}!`);
// }

// greet("nika");
// greet("luka");
// greet("mariami");
// greet();

// 2
// function add(a, b) {
//   return a + b;
// }

// function isAdult(age) {
//   return age >= 18;
// }

// function getFullName(first, last) {
//   let firstName = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
//   let lastName = last.charAt(0).toUpperCase() + last.slice(1).toLowerCase();
//   return `${firstName} ${lastName}`;
// }

// console.log(add(5, 7));
// console.log(isAdult(20));
// console.log(getFullName("nika", "bakradze"));
// console.log უბრალოდ ბეჭდავს მნიშვნელობას კონსოლში, ხოლო return ფუნქციიდან აბრუნებს შედეგს, რომლის გამოყენებაც კოდის სხვა ნაწილში შეგვიძლია.

// 3
// const addArrow = (a, b) => a + b;
// const isAdultArrow = (age) => age >= 18;
// const getFullNameArrow = (first, last) =>
//   `${first.charAt(0).toUpperCase() + first.slice(1).toLowerCase()} ${last.charAt(0).toUpperCase() + last.slice(1).toLowerCase()}`;

// console.log(addArrow(5, 7));
// console.log(isAdultArrow(20));
// console.log(getFullNameArrow("nika", "bakradze"));

// // 4
// let nums = [3, -7, 12, 0, -1, 25, 8, -20];

// let positives = nums.filter((num) => num > 0);
// let evens = nums.filter((num) => num % 2 === 0);
// let between5And20 = nums.filter((num) => num > 5 && num < 20);

// console.log(positives);
// console.log(evens);
// console.log(between5And20);

// 5
// let prices = [10, 25, 40, 5];

// let doubledPrices = prices.map((price) => price * 2);
// let discountedPrices = prices.map((price) => price * 0.9);

// console.log(prices);
// console.log(doubledPrices);
// console.log(discountedPrices);

// 6
// let students = ["nika", "luka", "mariami", "giorgi", "ana"];

// let longNamesUpper = students
//   .filter((name) => name.length > 4)
//   .map((name) => name.toUpperCase());

// console.log(longNamesUpper);

// 7
// let ages = [22, 17, 30, 19];

// let hasMinor = ages.some((age) => age < 18);
// let allAdults = ages.every((age) => age >= 18);

// console.log(hasMinor);
// console.log(allAdults);
// every აბრუნებს true-ს მხოლოდ მაშინ, როდესაც მასივის ყველა ელემენტი აკმაყოფილებს პირობას. თუ ერთიც არ აკმაყოფილებს, შედეგი false-ია.

// 8
// let cart = [12, 40, 7, 100, 15];

// let cartSum = cart.reduce((acc, curr) => acc + curr, 0);
// let maxCartItem = cart.reduce((max, curr) => (curr > max ? curr : max), cart[0]);

// console.log(cartSum);
// console.log(maxCartItem);

// 9
// let scores = [45, 100, 7, 33, 90, 5];

// console.log([...scores].sort());
// არგუმენტის გარეშე sort() რიცხვებს აღიქვამს როგორც სტრინგებს და ალაგებს ანბანურად ამიტომ 100 დგება 33-ზე და 5-ზე წინ.

// console.log([...scores].sort((a, b) => a - b));
// console.log([...scores].sort((a, b) => b - a));

// 10
// console.log(8 == "8"); // true
// console.log(8 === "8"); // false
// console.log(0 == false); // true
// console.log(0 === false); // false
// console.log("" == 0); // true
// console.log(null === undefined); // false
// === ამოწმებს როგორც მნიშვნელობას, ისე მონაცემთა ტიპს, რაც თავიდან გვაცილებს შეცდომებს.

// 11
// const book = {
//   title: "1984",
//   author: "George Orwell",
//   year: 1949,
//   pages: 328,
// };

// console.log(book.title);
// console.log(book.author);
// console.log(book.year);
// console.log(book.pages);

// book.isRead = false;
// book.pages = 350;
// delete book.year;

// console.log(book);

// 12
// const user = { name: "luka", age: 22, city: "batumi" };
// const { name, age, city, phone } = user;

// console.log(`სახელი: ${name}, ასაკი: ${age}, ქალაქი: ${city}`);
// console.log(phone);
// დაბეჭდავს undefined-ს რადგან ობიექტში phone არ არსებობს.

// 13
// let products = [
//   { name: "laptop", price: 1500 },
//   { name: "mouse", price: 30 },
//   { name: "phone", price: 900 },
//   { name: "cable", price: 10 },
// ];

// function getExpensiveProducts(items) {
//   return items
//     .filter((item) => item.price > 100)
//     .map((item) => item.name);
// }

// console.log(getExpensiveProducts(products));

// let expensiveTotal = products
//   .filter((item) => item.price > 100)
//   .reduce((acc, item) => acc + item.price, 0);

// console.log(expensiveTotal);