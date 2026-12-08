const API_URL = "https://dummyjson.com/quotes/random";

const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const button = document.getElementById("new-quote");

let lastId = null;

async function requestQuote() {
  console.log("Request:", API_URL);

  const response = await fetch(API_URL, { cache: "no-store" });

  if (!response.ok) {
    throw new Error("HTTP error " + response.status);
  }

  const data = await response.json();
  console.log("Response:", data);
  return data;
}

async function showNewQuote() {
  button.disabled = true;

  try {
    let data = await requestQuote();

    // If the API returns the same quote again, try a few more times
    for (let i = 0; i < 3 && data.id === lastId; i++) {
      data = await requestQuote();
    }

    lastId = data.id;
    quoteText.textContent = "“" + data.quote + "”";
    authorText.textContent = "— " + data.author;
  } catch (error) {
    console.error("Error:", error);
    quoteText.textContent = "Could not load a quote. Please try again.";
    authorText.textContent = "";
  } finally {
    button.disabled = false;
  }
}

button.addEventListener("click", showNewQuote);

showNewQuote();
