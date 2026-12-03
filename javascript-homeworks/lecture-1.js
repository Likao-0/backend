// 1.ტვიტის მთვლელი
// const tweet = "დღეს პირველად დავწერე JavaScript კოდი!";
// const maxLength = 280;

// const currentLength = tweet.length;

// console.log("სიმბოლოების რაოდენობა:", currentLength);
// console.log("დარჩენილი სიმბოლოები:", maxLength - currentLength);

 
// 2. საინფორმაციო ბარათი
// სახელი და გვარი ადამიანს არ ეცვლება, ამიტომ ვიყენებთ const-ს
// const firstName = "ლიკა";
// const lastName = "აბჟანდაძე";

// // საცხოვრებელი ქალაქი და ასაკი იცვლება, ამიტომ ვიყენებთ let-ს
// let city = "თბილისში";
// let age = 20;

// const infoCard = "მე ვარ " + firstName + " " + lastName + ", ვცხოვრობ " + city + ", " + age + " წლის ვარ";

// console.log(infoCard);
// console.log("წინადადების სიგრძე:", infoCard.length);


// 3. 
// console.log("".length);

// console.log(" ".length);

// console.log("hello".length);

// console.log("😀".length);

// console.log(typeof "5");

// console.log(typeof 5);

// console.log("5" + 5);



// 4.  იპოვეთ შეცდომები
// const name = "Nino";
// name = "Giorgi";
// ძებნა: name = "Giorgi" ხდება LHS ძებნა - JavaScript ეძებს კონტეინერს სახელად name, რომ შიგნით "Giorgi" ჩაწეროს. კონტეინერს პოულობს, მაგრამ ხედავს, რომ ის const-ია და ჩაწერის უფლებას არ გვაძლევს, რაც იძლევა TypeError-ს.


// let score = 10;
// let total = score + bonus;
// მეორე ხაზზე total-ისთვის ხდება LHS ძებნა (ვქმნით შესანახ ადგილს), ხოლო score-ისა და bonus-ისთვის ხდება RHS ძებნა (გვინდა ამოვიღოთ მათი მნიშვნელობები, რომ შევკრიბოთ). score-ს პოულობს, მაგრამ bonus-ის RHS ძებნა წარუმატებლად სრულდება და აგდებს ReferenceError-ს.

// console.log(greeting);
// აქ ხდება RHS ძებნა - console.log()-ს სჭირდება, რომ ამოიღოს greeting-ის მნიშვნელობა და ეკრანზე გამოიტანოს. რადგან ასეთი ცვლადი მეხსიერებაში არ არსებობს აგდებს ერორს - ReferenceError: greeting is not defined.


// LHS - როცა ცვლადს ვეძებთ იმისთვის, რომ მასში მნიშვნელობა ჩავწეროთ.
// RHS - როცა ცვლადს ვეძებთ იმისთვის, რომ მისი მნიშვნელობა წავიკითხოთ.



// 5.  ბონუსი დავალება
// let a = "hello";
// let b = a;
// b = "bye";

// console.log(a);


// let obj1 = { text: "hello" };
// let obj2 = obj1;
// obj2.text = "bye";

// console.log(obj1.text);

// რას დაბეჭდავს ორივე და რატომ არის განსხვავება?
// რატომ: როცა ჩვეულებრივ ტექსტს ან რიცხვს სხვა ცვლადში ვინახავთ, იქმნება მისი ცალკე ასლი.

// a-ს თავისი ფურცელი აქვს, b-ს თავისი. თუ b თავის ფურცელზე "hello"-ს გადახაზავს და "bye"-ს დაწერს, a-ს ფურცელზე ისევ "hello" დარჩება.
// ახალი დოკუმენტი არ იქმნება, არამედ იგივე დოკუმენტი უზიარდება obj2-ს და ორივე ერთსა და იმავე დოკუმნტს უყურებს.თუ obj2 შევა და შიგნით "bye"-ს ჩაწერს, obj1-იც იმავე შეცვლილ დოკუმენტს დაინახავს.