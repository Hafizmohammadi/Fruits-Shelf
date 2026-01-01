

const items = ["Apple", "Banana", "Milk", "Bread", "Eggs"];
const prices = [1.50, 0.75, 3.50, 2.50, 4.00];
const quantities = [3, 5, 2, 1, 12];

const totalItems = items.length;

const firstItem = items[0];

const lastItem = items[items.length - 1];

const expensiveItem = items[4];

const cheapestItem = items[1]

const totalProducts = quantities[0] + quantities[1] + quantities[2] + quantities[3] + quantities[4];


const totalPrice = (prices[0] * quantities[0]) + (prices[1] * quantities[1]) + (prices[2] * quantities[2]) + (prices[3] * quantities[3]) + (prices[4] * quantities[4]);

document.getElementById("item-a").textContent = items[0]
document.getElementById("item-b").textContent = `$${prices[0]}`;
document.getElementById("item-c").textContent = quantities[0]

document.getElementById("item-d").textContent = items[1]
document.getElementById("item-e").textContent = `$${prices[1]}`;
document.getElementById("item-f").textContent = quantities[1]

document.getElementById("item-g").textContent = items[2];
document.getElementById("item-h").textContent = `$${prices[2]}`;
document.getElementById("item-i").textContent = quantities[2];

document.getElementById("item-j").textContent = items[3];
document.getElementById("item-k").textContent = `$${prices[3]}`;
document.getElementById("item-l").textContent = quantities[3];

document.getElementById("item-m").textContent = items[4];
document.getElementById("item-n").textContent = `$${prices[4]}`;
document.getElementById("item-p").textContent = quantities[4];


document.getElementById("total-item").textContent = totalItems;

document.getElementById("total-product").textContent = totalProducts;

document.getElementById("first-item").textContent = firstItem;

document.getElementById("last-item").textContent = lastItem;

document.getElementById("most-expensive").textContent = expensiveItem;

document.getElementById("cheapest").textContent = cheapestItem;


document.getElementById("total-price").textContent = totalPrice;