# Cancellable Function Task

This repository contains my solution for the cancellable generator task.

## Problem Summary

Implement a function `cancellable(generator)` that:

* Executes a generator yielding promises
* Resolves yielded promises back into the generator
* Throws rejected promises back into the generator
* Supports cancellation by throwing `"Cancelled"`

## Files

* `solution.js` → Main implementation

## Tech Used

* JavaScript (ES6)
* Promises
* Generators
* Async flow control
