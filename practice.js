
const firstName = "Hafiz";
const lastName = "Mohammadi";
const birthYear = 2001;
const favoriteNumber = 7;

const fullName = firstName + " " + lastName;

const username1 = firstName + lastName;
const username2 = firstName.toLowerCase() + birthYear;
const username3 = firstName.toUpperCase() + favoriteNumber;

const email = firstName.toLowerCase() + "@example.com";

const welcomeMessage = `Welcome, ${fullName}! Your account is ready! 🚀`;

const username1Length = username1.length;
const fullNameLength = fullName.length;

document.getElementById("fullName").textContent = fullName;
document.getElementById("birthYear").textContent = birthYear;
document.getElementById("favoriteNumber").textContent = favoriteNumber
document.getElementById("result").textContent = welcomeMessage;
document.getElementById("username1").textContent = username1;
document.getElementById("username2").textContent = username2;
document.getElementById("username3").textContent = username3;
document.getElementById("email").textContent = email;
document.getElementById("characters").textContent = username1Length;
document.getElementById("name-length").textContent = fullNameLength;