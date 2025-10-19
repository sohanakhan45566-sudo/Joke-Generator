const jokeBtn = document.getElementById("jokeBtn");
const jokeText = document.getElementById("joke");

const getJoke = async () => {
  jokeText.textContent = "Loading... 🤔";

  try {
    const response = await fetch("https://v2.jokeapi.dev/joke/Any");
    const data = await response.json();

    if (data.type === "single") {
      jokeText.textContent = data.joke;
    } else {
      jokeText.textContent = `${data.setup} 😅 ${data.delivery}`;
    }
  } catch (error) {
    jokeText.textContent = "Oops! Failed to fetch joke 😢";
  }
};

jokeBtn.addEventListener("click", getJoke);
