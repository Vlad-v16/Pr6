"use strict";

import { greet, add, multiply, sumAll } from "./utils.js";
import { user, arr1, arr2 } from "./data.js";

const appContainer = document.getElementById("app");

const printToDOM = (text) => {
    appContainer.innerHTML += `<div class="output-line">${text}</div>`;
};

console.log("Модульний код успішно підключено!");

// 1. Деструктуризація та шаблонні рядки
const { name, age, city, profession } = user;
const userInfo = `<strong>Користувач:</strong> ${name}, <strong>Вік:</strong> ${age}, <strong>Місто:</strong> ${city}, <strong>Посада:</strong> ${profession}`;

console.log(`Користувач: ${name}, Вік: ${age}, Місто: ${city}`);
printToDOM(userInfo);

// 2. Виклик імпортованих функцій
const greeting = greet(name);
const sumResult = `10 + 5 = ${add(10, 5)}`;
const multResult = `10 * 5 = ${multiply(10, 5)}`;

console.log(greeting);
console.log(sumResult);
console.log(multResult);

printToDOM(`<strong>Привітання:</strong> ${greeting}`);
printToDOM(`<strong>Додавання:</strong> ${sumResult}`);
printToDOM(`<strong>Множення:</strong> ${multResult}`);

// 3. Оператор Spread (об'єднання масивів)
const combinedArrays = [...arr1, ...arr2, 7, 8];
const spreadInfo = `<strong>Об'єднаний масив (spread):</strong> [${combinedArrays.join(", ")}]`;

console.log("Об'єднаний масив:", combinedArrays);
printToDOM(spreadInfo);

// 4. Оператор Rest (функція sumAll)
const totalSum = sumAll(10, 20, 30, 40, 50);
const restInfo = `<strong>Сума довільної кількості чисел (rest):</strong> ${totalSum}`;

console.log("Сума (rest):", totalSum);
printToDOM(restInfo);