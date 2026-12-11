// 1
// let input = "     nika     ";
// console.log(input);
// console.log(input.trim());
// console.log(input.length);
// console.log(input.trim().length);
/* პირველის სიგრძეა 14, მეორის 4. განსხვავება 10 სიმბოლოა, რადგან .length თვლის სტრიქონის თავსა და ბოლოში არსებულ გამოტოვებებსაც, ხოლო .trim() შლის ზედმეტ სფეისებს. */

// 2
// let userInput = "      ";

// if (userInput.trim() === "") {
//   console.log("ველი ცარიელია");
// } else {
//   console.log(`გამარჯობა, ${userInput.trim()}`);
// }

// userInput = "   ";
// if (userInput.trim() === "") {
//   console.log("ველი ცარიელია");
// } else {
//   console.log(`გამარჯობა, ${userInput.trim()}`);
// }

// userInput = "giorgi";
// if (userInput.trim() === "") {
//   console.log("ველი ცარიელია");
// } else {
//   console.log(`გამარჯობა, ${userInput.trim()}`);
// }

// userInput = "  luka  ";
// if (userInput.trim() === "") {
//   console.log("ველი ცარიელია");
// } else {
//   console.log(`გამარჯობა, ${userInput.trim()}`);
// }



// 3
// let sentence = "I love JavaScript very much";
// let words = sentence.split(" ");

// console.log(words);
// console.log(words.length);
// console.log(words[0]);
// console.log(words[words.length - 1]);


// 4
// let data = "nika bakradze 25 tbilisi";
// let [firstName, lastName, age, city] = data.split(" ");

// console.log(`${firstName} ${lastName}, ${age} წლის, ცხოვრობს ${city}-ში`);



// // 5
// let date = "2026-12-08";
// let [year, month, day] = date.split("-");

// console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);




// 6
/*
ა) საიტზე პროდუქტების სიის ჩატვირთვა - GET: გამოიყენება სერვერიდან არსებული მონაცემების წამოსაღებად და წასაკითხად.
ბ) ახალი მომხმარებლის რეგისტრაცია - POST: გამოიყენება სერვერზე ახალი მონაცემის შესაქმნელად და გასაგზავნად.
გ) id-ით მომხმარებლის სახელის შეცვლა - PUT: გამოიყენება სერვერზე უკვე არსებული კონკრეტული მონაცემის განახლებისთვის და შეცვლისთვის.
დ) id-ით კომენტარის წაშლა - DELETE: გამოიყენება სერვერიდან ჩანაწერის წასაშლელად.
ე) ჩემი პროფილის გვერდის გახსნა - GET: გამოიყენება სერვერიდან მომხმარებლის პროფილის ინფორმაციის მისაღებად და ეკრანზე გამოსატანად.
*/


// 7
// Request და Response: Request (მოთხოვნა) არის შეტყობინება, რომელსაც მომხმარებლის ბრაუზერი უგზავნის სერვერს რაიმე ინფორმაციის მისაღებად ან მოქმედების შესასრულებლად, ხოლო Response (პასუხი) არის სერვერის მიერ უკან დაბრუნებული შედეგი ან მოთხოვნილი მონაცემები.
// Front და Back: Front-end არის საიტის ვიზუალური მხარე, რასაც მომხმარებელი ეკრანზე ხედავს და ეხება, ხოლო Back-end არის სერვერული ნაწილი, სადაც მონაცემები მუშავდება და ინახება. ისინი ერთმანეთს სწორედ Request-ებისა და Response-ების გაცვლით უკავშირდებიან.


// 8
/*
მეთოდი: POST
URL: /products
Body:
{
  "name": "iPhone 16",
  "price": 3200
}
*/