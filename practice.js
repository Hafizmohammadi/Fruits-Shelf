
const weeklyBudget = 200;
const foodSpent = 50;
const entertainmentSpent = 30;
const transportationSpent = 40;
const shoppingSpent = 20;
const totalSpent = foodSpent + entertainmentSpent + transportationSpent + shoppingSpent;
const remainingBudget = weeklyBudget - totalSpent;

document.getElementById("weeklyBudgetValue").textContent = `$${weeklyBudget}`;
document.getElementById("foodSpent").textContent = `$${foodSpent}`;
document.getElementById("entertainmentSpent").textContent = `$${entertainmentSpent}`;
document.getElementById("transportationSpent").textContent = `$${transportationSpent}`;
document.getElementById("shoppingSpent").textContent = `$${shoppingSpent}`;

document.getElementById("totalSpent").textContent = `$${totalSpent}`;
document.getElementById("moneyRemaining").textContent = `$${remainingBudget}`;
