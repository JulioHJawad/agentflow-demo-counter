import test from "node:test";
import assert from "node:assert/strict";
import { createCounter } from "./counter.js";

test("starts at zero", () => {
  const counter = createCounter();
  assert.equal(counter.getValue(), 0);
});

test("increments by one", () => {
  const counter = createCounter();
  assert.equal(counter.increment(), 1);
  assert.equal(counter.getValue(), 1);
});

test("decrements by one", () => {
  const counter = createCounter();
  assert.equal(counter.decrement(), -1);
  assert.equal(counter.getValue(), -1);
});

test("handles multiple consecutive operations", () => {
  const counter = createCounter();
  counter.increment();
  counter.increment();
  counter.decrement();
  counter.increment();
  assert.equal(counter.getValue(), 2);
});

test("allows negative values", () => {
  const counter = createCounter();
  counter.decrement();
  counter.decrement();
  assert.equal(counter.getValue(), -2);
});
