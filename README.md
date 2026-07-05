

# Todo App

A simple todo list app built with vanilla HTML, CSS, and JavaScript to practice core DOM concepts.

## Features

- Add new tasks to the list
- Delete any task (including newly added ones) using the × button
- Clean, card-style UI

## Files

- `index.html` — page structure
- `todo.css` — styling
- `todo.js` — app logic

## How to run

1. Download all three files into the same folder.
2. Open `index.html` in your browser.

## DOM concepts used

- `document.querySelector` — selecting the input, button, and list from the page
- `document.createElement` — creating new `<li>` and `<button>` elements dynamically
- `appendChild` / `append` — inserting new elements into the page
- Event delegation — one click listener on the `<ul>` handles deletes for all tasks, including ones added after the page loaded
- `element.remove()` — removing a task from the DOM

## Possible improvements

- Mark tasks as complete with a strikethrough
- Show a message when the list is empty
- Save tasks in local storage so they persist after refresh
