// bill.js - split the bill between friends

const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;

const share = (bill - leftover) / friends;

console.log("Total bill:", bill);
console.log("Friends:", friends);
console.log("Each friend pays:", share);
console.log("Leftover:", leftover);

console.log("Friends count is even:", friends % 2 === 0);

console.log("Wallet is enough and bill is positive:", wallet >= share && bill > 0);

console.log("Is bill exactly 87:", bill === 87);

console.log("Number ten:", Number("ten")); // NaN-ს აჩვენებს, რადგან "ten" ტექსტია და რიცხვად ვერ გარდაიქმნება.