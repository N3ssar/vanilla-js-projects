# Event Manager

A simple event manager built with HTML, CSS and vanilla JavaScript. Add upcoming events and follow a live countdown for each one.

## Features

- Add an event with a name, organizer and date
- Live countdown, updated every second
- New events are sorted by the nearest date
- Delete events with a confirmation step
- Events are saved in `localStorage`, so they survive a page refresh
- Past dates are disabled in the date picker
- User input is rendered as plain text to prevent XSS
- Responsive grid layout with a classic design

## Built With

- HTML5
- CSS3 (Grid, Flexbox, custom properties)
- Vanilla JavaScript (DOM manipulation, Web Storage API)

## Getting Started

No build step or dependencies are needed.

```bash
git clone https://github.com/N3ssar/vanilla-js-projects.git
cd vanilla-js-projects/event-manager
```

Then open `index.html` in your browser.

## Project Structure

```
event-manager/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## What I Practiced

- Handling form submission and validation
- Creating and updating DOM elements
- Persisting data with `localStorage`
- Working with dates and timers

## Author

**Muhammad Nassar** ([@N3ssar](https://github.com/N3ssar))
