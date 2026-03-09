"use strict";

const fruitListContent = document.querySelector(".fruitList");
let content = "";

const fruits = ["Mango", "Dragonfruit", "Strawberry", "Blueberry"];
fruits.forEach(fruit => {
  content += `<li>${fruit}</li>`;
});

fruitListContent.innerHTML = content;

