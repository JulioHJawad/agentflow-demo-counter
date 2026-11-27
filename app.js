import { createCounter } from "./counter.js";

const counter = createCounter();
const valueDisplay = document.querySelector("#counter-value");
const incrementButton = document.querySelector("#increment");
const decrementButton = document.querySelector("#decrement");

function render() {
  valueDisplay.textContent = counter.getValue();
}

incrementButton.addEventListener("click", () => {
  counter.increment();
  render();
});

decrementButton.addEventListener("click", () => {
  counter.decrement();
  render();
});
