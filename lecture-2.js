// 1
// let name = "gIoRgI";
// let fixedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
// console.log(fixedName);

// 2
// let firstName = "nika";
// let lastName = "bakradze";
// let initials = `${firstName.charAt(0).toUpperCase()}.${lastName.charAt(0).toUpperCase()}.`;
// console.log(initials);

// 3
// let date = "2026-12-03";
// let year = date.slice(0, 4);
// let month = date.slice(5, 7);
// let day = date.slice(8, 10);
// console.log(`წელი: ${year}, თვე: ${month}, დღე: ${day}`);

// 4
// let password = "abc123";
// if (password.length < 8) {
//   console.log("პაროლი მოკლეა");
// } else {
//   console.log("პაროლი კარგია");
// }

// password = "abc12345";
// if (password.length < 8) {
//   console.log("პაროლი მოკლეა");
// } else {
//   console.log("პაროლი კარგია");
// }

// 5
// if ("") { console.log("კი") } else { console.log("არა") } // არა
// if (" ") { console.log("კი") } else { console.log("არა") } // კი
// if ("0") { console.log("კი") } else { console.log("არა") } // კი
// if (0) { console.log("კი") } else { console.log("არა") } // არა
// if ("false") { console.log("კი") } else { console.log("არა") } // კი

// 6
// const user = {
//   name: "მარი",
//   age: 22,
//   city: "თბილისი"
// };

// console.log(`მე ვარ ${user.name}, ვარ ${user.age} წლის, ვცხოვრობ ${user.city}-ში`);

// if (user.age >= 18) {
//   console.log("სრულწლოვანია");
// } else {
//   console.log("არასრულწლოვანია");
// }

// 7
// let card = "1234567812345678";
// let maskedCard = `**** **** **** ${card.slice(-4)}`;
// console.log(maskedCard);