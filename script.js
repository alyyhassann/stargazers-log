fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Failed to load events (${response.status} ${response.statusText})`);
    }
    return response.json();
  })
  .then((events) => {
    const list = document.querySelector("#starred");
    if (!list) return;

    list.innerHTML = ""; // Clear loading message

    if (!Array.isArray(events) || events.length === 0) {
      list.innerHTML = "<li>No starred repositories found.</li>";
      return;
    }

    events.forEach((event) => {
      const item = document.createElement("li");

      const link = document.createElement("a");
      link.href = `https://github.com/${event.name}`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = event.name;

      const timeTag = document.createElement("time");
      timeTag.dateTime = event.starred;
      timeTag.textContent = event.starred;

      item.appendChild(link);
      item.appendChild(document.createTextNode(" — starred "));
      item.appendChild(timeTag);

      list.appendChild(item);
    });
  })
  .catch((error) => {
    console.error("Error fetching starred repositories:", error);
    const list = document.querySelector("#starred");
    if (list) {
      list.innerHTML = `<li class="error">Failed to load starred repositories. Please try again later.</li>`;
    }
  });
