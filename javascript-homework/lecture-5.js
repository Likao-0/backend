// 1
// for (let i = 1; i <= 30; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }

// 2
// let prices = [12.5, 40, 7.99, 120, 15];
// let total = 0;
// let maxPrice = prices[0];
// let minPrice = prices[0];

// for (let i = 0; i < prices.length; i++) {
//   total += prices[i];
//   if (prices[i] > maxPrice) {
//     maxPrice = prices[i];
//   }
//   if (prices[i] < minPrice) {
//     minPrice = prices[i];
//   }
// }

// let averagePrice = total / prices.length;

// console.log(`ჯამი: ${total}`);
// console.log(`ყველაზე ძვირი: ${maxPrice}`);
// console.log(`ყველაზე იაფი: ${minPrice}`);
// console.log(`საშუალო ფასი: ${averagePrice}`);

// if (total > 150) {
//   let newTotal = total * 0.9;
//   console.log("10% ფასდაკლება გეკუთვნით");
//   console.log(`ახალი ჯამი: ${newTotal}`);
// }

// 3
// let wordsToTest = ["level", "anna", "hello"];

// for (let w = 0; w < wordsToTest.length; w++) {
//   let word = wordsToTest[w];
//   let isPalindrome = true;

//   for (let i = 0; i < word.length / 2; i++) {
//     if (word[i] !== word[word.length - 1 - i]) {
//       isPalindrome = false;
//       break;
//     }
//   }

//   if (isPalindrome) {
//     console.log(`${word}: პალინდრომია`);
//   } else {
//     console.log(`${word}: არ არის პალინდრომი`);
//   }
// }

// 4
// let text = "JavaScript is awesome";
// let vowels = "aeiou";
// let vowelCount = 0;
// let lowerText = text.toLowerCase();

// for (let i = 0; i < lowerText.length; i++) {
//   if (vowels.includes(lowerText[i])) {
//     vowelCount++;
//   }
// }

// console.log(vowelCount);

// 5
// let scores = [45, 78, 51, 90, 33, 67, 100, 50];
// let passed = 0;
// let failed = 0;
// let scoresSum = 0;
// let maxScore = scores[0];

// for (let i = 0; i < scores.length; i++) {
//   scoresSum += scores[i];

//   if (scores[i] >= 51) {
//     passed++;
//   } else {
//     failed++;
//   }

//   if (scores[i] > maxScore) {
//     maxScore = scores[i];
//   }
// }

// let avgScore = scoresSum / scores.length;

// console.log(`ჩააბარა: ${passed}, ვერ ჩააბარა: ${failed}, საშუალო ქულა: ${avgScore}, ყველაზე მაღალი ქულა: ${maxScore}`);

// 6
// let guests = ["nika", "luka", "nika", "mariami", "luka", "giorgi", "nika"];
// let uniqueGuests = [...new Set(guests)];
// let duplicatesCount = guests.length - uniqueGuests.length;

// console.log(uniqueGuests);
// console.log(duplicatesCount);

// 7
// let team1 = ["nika", "luka", "mariami"];
// let team2 = ["luka", "giorgi", "nino"];
// let combinedTeam = [...new Set([...team1, ...team2])];

// console.log(combinedTeam);

// 8
// let nums = [3, 8, 15, 22, 7, 10, 41];
// let evenSum = 0;
// let oddSum = 0;

// for (let i = 0; i < nums.length; i++) {
//   if (nums[i] % 2 === 0) {
//     evenSum += nums[i];
//   } else {
//     oddSum += nums[i];
//   }
// }

// console.log(`ლუწების ჯამი: ${evenSum}`);
// console.log(`კენტების ჯამი: ${oddSum}`);

// 9
for (let i = 0; i < 5; i++) {
  console.log(i);
}
// 0, 1, 2, 3, 4

for (let i = 10; i > 0; i -= 3) {
  console.log(i);
}
// 10, 7, 4, 1

let arr = [1, 2, 3];
for (let i = 0; i <= arr.length; i++) {
  console.log(arr[i]);
}
// 1, 2, 3, undefined