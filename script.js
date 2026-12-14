/**
 * @typedef {Object} StarredEvent
 * @property {string} name - The GitHub repository name in 'owner/repo' format.
 * @property {string} starred - ISO date string (YYYY-MM-DD) when the repository was starred.
 */

/**
 * Fetches starred repository events from events.json and renders them into the DOM.
 */
function loadStarredEvents() {
  const list = document.querySelector("#starred");
  if (!list) {
    console.error("Target element '#starred' not found in the DOM.");
    return;
  }

  fetch("events.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((events) => {
      if (!Array.isArray(events)) {
        throw new TypeError("Expected an array of events from events.json.");
      }

      list.innerHTML = "";

      if (events.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.textContent = "No starred repositories found.";
        list.appendChild(emptyItem);
        return;
      }

      events.forEach((event) => {
        if (!event.name || !event.starred) return;

        const item = document.createElement("li");

        const repoLink = document.createElement("a");
        repoLink.href = `https://github.com/${event.name}`;
        repoLink.textContent = event.name;

        const dateElement = document.createElement("time");
        dateElement.setAttribute("datetime", event.starred);
        dateElement.textContent = event.starred;

        item.appendChild(repoLink);
        item.appendChild(document.createTextNode(" — starred "));
        item.appendChild(dateElement);

        list.appendChild(item);
      });
    })
    .catch((error) => {
      console.error("Failed to load starred events:", error);
      list.innerHTML = "";
      const errorItem = document.createElement("li");
      errorItem.className = "error";
      errorItem.textContent = "Unable to load starred repositories. Please try again later.";
      list.appendChild(errorItem);
    });
}

document.addEventListener("DOMContentLoaded", loadStarredEvents);
