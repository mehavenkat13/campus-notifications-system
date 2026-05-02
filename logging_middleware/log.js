const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJtZWhhdmVua2F0X291dGxvb2tAZ21haWwuY29tIiwiZXhwIjoxNzc3NzAzMjU2LCJpYXQiOjE3Nzc3MDIzNTYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiIzMDQyODg5MC00MTY3LTRjNzUtODEyOC0yMzNiMjE1NmE3NDQiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtZWhhdmVua2F0Iiwic3ViIjoiYjBkZDRmZmUtOWRkMy00MjIzLTg4NDUtNzU1N2FmMDcwZDA3In0sImVtYWlsIjoibWVoYXZlbmthdF9vdXRsb29rQGdtYWlsLmNvbSIsIm5hbWUiOiJtZWhhdmVua2F0Iiwicm9sbE5vIjoiMTUyIiwiYWNjZXNzQ29kZSI6IlFrYnB4SCIsImNsaWVudElEIjoiYjBkZDRmZmUtOWRkMy00MjIzLTg4NDUtNzU1N2FmMDcwZDA3IiwiY2xpZW50U2VjcmV0IjoiS25LQ21KQk1KZ3JnVHJNQiJ9.u5zUjFZaVqaJr_am5ns-kV5nHKPl2pKeH_kKY7KoJgo';

export async function Log(stack, level, pkg, message) {
  try {
    const response = await fetch(
      "http://20.207.122.201/evaluation-service/logs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${TOKEN}`
        },
        body: JSON.stringify({
          stack: stack,
          level: level,
          package: pkg,
          message: message
        })
      }
    );

    const data = await response.json();
    console.log("Log created successfully:", data);

  } catch (error) {
    console.error("Error sending log:", error);
  }
}