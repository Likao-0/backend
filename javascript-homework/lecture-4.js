// 1
// let students = "nika luka mariami giorgi";
// let studentsArr = students.split(" ");

// console.log(typeof studentsArr);
// console.log(studentsArr[0]);
// console.log(studentsArr[studentsArr.length - 1]);
// console.log(studentsArr[1][0]);
// console.log(studentsArr.length);

// 2
// let info = "nino beridze frontend kutaisi";
// let [name, surname, profession, city] = info.split(" ");

// console.log(`${name} ${surname}, ${profession}, ცხოვრობს ${city}-ში`);

// 3
// let text = "I like cats. cats are cute. cats are funny.";

// console.log(text.replace("cats", "dogs"));
// console.log(text.replaceAll("cats", "dogs"));
// replace ცვლის მხოლოდ პირველივე შემხვედრ სიტყვას, ხოლო replaceAll ტექსტში არსებულ ყველა დამთხვევას.

// let phone = "555-12-34-56";
// console.log(phone.replaceAll("-", " "));

// 4
// let email = "nika@gmail.com";

// if (email.includes("@")) {
//   console.log("ელფოსტა სწორია");
// } else {
//   console.log("ელფოსტა არასწორია");
// }

// email = "nikagmail.com";

// if (email.includes("@")) {
//   console.log("ელფოსტა სწორია");
// } else {
//   console.log("ელფოსტა არასწორია");
// }

// console.log("Hello".includes("hello")); // false
// რადგან includes case-sensitive არი და "H" და "h" განსხვავებულ სიმბოლოებად აღიქმება.

// 5
// let score = 55;

// console.log(score >= 51 ? "ჩააბარა" : "ვერ ჩააბარა");

// if (score >= 51) {
//   console.log("ჩააბარა");
// } else {
//   console.log("ვერ ჩააბარა");
// }

// 6
// let response = "Bearer abc123xyz";
// let token = response.split(" ")[1];

// console.log(token);
// console.log(`Bearer ${token}`);

// 7
// let word = "hello";
// word[0] = "J";
// console.log(word); // "hello"

// let arr = [1, 2, 3];
// arr[0] = "a";
// console.log(arr); // ["a", 2, 3]

// let mixed = ["nika", 18, null, undefined, {}];
// console.log(mixed.length); // 5
// console.log(mixed[1]); // 18
// console.log(mixed[10]); // undefined
// console.log(typeof mixed); // "object"

// სტრინგი არის პრიმიტიული მონაცემთა ტიპი და უცვლელია(immutable), ხოლო მასივი არის ობიექტი(mutable) და მისი ელემენტების შეცვლა პირდაპირ ინდექსით შეიძლება.

// 8
// let queue = ["nika", "luka"];

// queue.push("mariami");
// console.log(queue); // ["nika", "luka", "mariami"]

// queue.unshift("giorgi");
// console.log(queue); // ["giorgi", "nika", "luka", "mariami"]

// console.log(queue.pop()); // "mariami"
// console.log(queue); // ["giorgi", "nika", "luka"]

// console.log(queue.shift()); // "giorgi"
// console.log(queue); // ["nika", "luka"]

// 9
// let input = "   nika bakradze   ";
// let [firstName, lastName] = input.trim().split(" ");

// console.log(`${firstName.charAt(0).toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`);

// let fullName = `${firstName.charAt(0).toUpperCase() + firstName.slice(1).toLowerCase()} ${lastName.charAt(0).toUpperCase() + lastName.slice(1).toLowerCase()}`;
// console.log(fullName);