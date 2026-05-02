import { Log } from "../logging_middleware/log.js";
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZWhhdmVua2F0X291dGxvb2tAZ21haWwuY29tIiwiZXhwIjoxNzc3NzAzMjU2LCJpYXQiOjE3Nzc3MDIzNTYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIzMDQyODg5MC00MTY3LTRjNzUtODEyOC0yMzNiMjE1NmE3NDQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtZWhhdmVua2F0Iiwic3ViIjoiYjBkZDRmZmUtOWRkMy00MjIzLTg4NDUtNzU1N2FmMDcwZDA3In0sImVtYWlsIjoibWVoYXZlbmthdF9vdXRsb29rQGdtYWlsLmNvbSIsIm5hbWUiOiJtZWhhdmVua2F0Iiwicm9sbE5vIjoiMTUyIiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYjBkZDRmZmUtOWRkMy00MjIzLTg4NDUtNzU1N2FmMDcwZDA3IiwiY2xpZW50U2VjcmV0IjoiS25LQ21KQk1KZ3JnVHJNQiJ9.u5zUjFZaVqaJr_am5ns-kV5nHKPl2pKeH_kKY7KoJgo';
const API_URL = "http://20.207.122.201/evaluation-service/notifications";
const PRIORITY = {
  Placement: 3,
  Result: 2,
  Event: 1
};
async function loadNotifications() {
    try {
        Log("frontend", "info", "api", "Started fetching notifications");
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    })
       const data = await response.json();
    const notifications = data.notifications || [];
       const sorted = notifications.sort((a, b) => {
      const priorityDiff = (PRIORITY[b.Type] || 0) - (PRIORITY[a.Type] || 0);
      if (priorityDiff !== 0) return priorityDiff;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

  
    const topNotifications = sorted.slice(0, 10);

   
    console.log("Top 10 Priority Notifications:");
    console.log(topNotifications);
    Log(topNotifications);
     displayNotifications(topNotifications);
      } catch (error) {
    console.error("Error:", error);
    document.getElementById("list").innerHTML = `<li>Error: ${error.message}</li>`;
  }
}
function displayNotifications(notifications) {
  const list = document.getElementById("list");
  list.innerHTML = "";
   notifications.forEach((n, index) => {
    const li = document.createElement("li");
    li.className = `item ${n.Type.toLowerCase()}`;
    li.innerHTML = `
      <span class="rank">#${index + 1}</span>
      <span class="type">${n.Type}</span>
      <span class="message">${n.Message}</span>
      <span class="time">${n.Timestamp}</span>
    `;
    list.appendChild(li);
  });
}

loadNotifications();