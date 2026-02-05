
let fruits = [ "🍎", "🍊", "🍎", "🍊", "🍎", "🍊" ];

let appleShelf = document.querySelector(".apple-shelf");
let orangeShelf = document.querySelector(".orange-shelf");

function sortFruits() {
    for (let fruit = 0; fruit < fruits.length; fruit++) {
        if (fruits[fruit] === "🍎") {
            appleShelf.innerHTML += "🍎";
        } else if (fruits[fruit] === "🍊") {
            orangeShelf.innerHTML += "🍊";
        }
    }
}

sortFruits();