// ================= DOM Elements =================
const eventForm = document.querySelector(".event-form");
const popup = document.querySelector(".popup");
const dateInput = document.querySelector(".event-date");
const eventsContainer = document.querySelector(".events-container");

// ================= Global Variables =================
/** @type {{ id?: number, name: string, organizer: string, date: string, timestamp: number }[]} */
let existingEvents = JSON.parse(localStorage.getItem("events")) || [];
let popupTimer;

// Give old saved events an id
existingEvents.forEach((event, index) => {
  if (!event.id) event.id = Date.now() + index;
});

// ================= Functions =================
function saveEvents() {
  localStorage.setItem("events", JSON.stringify(existingEvents));
}

function setMinimumDate() {
  // "en-CA" gives YYYY-MM-DD in local time
  dateInput.min = new Date().toLocaleDateString("en-CA");
}

function getTimeLeft(timestamp) {
  const difference = timestamp - Date.now();

  if (difference <= 0) return "Event has started";

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  return `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

function handleFormSubmit(event) {
  event.preventDefault();

  const formElements = eventForm.elements;
  const name = formElements["event-name"].value.trim();
  const organizer = formElements["event-organizer"].value.trim();
  const date = formElements["event-date"].value;

  if (!name || !organizer || !date) {
    displayPop("All fields are required!", "red");
    return;
  }

  existingEvents.push({
    id: Date.now(),
    name,
    organizer,
    date,
    timestamp: new Date(`${date}T00:00`).getTime(), // local midnight
  });

  // Nearest event first
  existingEvents.sort((a, b) => a.timestamp - b.timestamp);

  saveEvents();
  eventForm.reset();
  displayEvents();
  displayPop("Event saved successfully!", "green");
}

function displayPop(message, color = "red") {
  popup.textContent = message;
  popup.style.color = color;
  popup.style.right = "0";

  clearTimeout(popupTimer);
  popupTimer = setTimeout(() => {
    popup.style.right = "-100%";
  }, 3000);
}

function createEventElement(event) {
  const element = document.createElement("div");
  element.classList.add("event-item");
  element.innerHTML = `
    <h3></h3>
    <p><span>Organizer:</span> </p>
    <p><span>On:</span> </p>
    <p><span>Time left:</span> <time data-timestamp="${event.timestamp}"></time></p>
    <button class="delete-btn">Delete</button>
  `;

  // Add user text as plain text, never as HTML
  const [organizerRow, dateRow] = element.querySelectorAll("p");
  element.querySelector("h3").textContent = event.name;
  organizerRow.append(event.organizer);
  dateRow.append(event.date);
  element.querySelector("time").textContent = getTimeLeft(event.timestamp);

  element
    .querySelector(".delete-btn")
    .addEventListener("click", () => deleteEvent(event.id));

  return element;
}

function displayEvents() {
  eventsContainer.innerHTML = "";
  existingEvents.forEach((event) => {
    eventsContainer.appendChild(createEventElement(event));
  });
}

function updateTimers() {
  document.querySelectorAll("time").forEach((time) => {
    time.textContent = getTimeLeft(Number(time.dataset.timestamp));
  });
}

function deleteEvent(id) {
  if (!confirm("Delete this event?")) return;

  existingEvents = existingEvents.filter((event) => event.id !== id);
  saveEvents();
  displayEvents();
  displayPop("Event deleted successfully!", "green");
}

// ================= Initialization =================
eventForm.addEventListener("submit", handleFormSubmit);

saveEvents();
setMinimumDate();
displayEvents();
setInterval(updateTimers, 1000);
