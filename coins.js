// 1. Load saved coins from the browser, or start at 0 if it's a new player
let coins = Number(localStorage.getItem("playerCoins")) || 0;

// 2. Find <span id="coin-counter"> on the current page and show the coin count
function updateCoinDisplay() {
  let coinElement = document.getElementById("coin-counter");
  if (coinElement) {
    coinElement.innerText = coins;
  }
}

// 3. Add (or subtract) coins, save to browser memory, and update the screen
function addCoins(amount) {
  coins += amount;
  localStorage.setItem("playerCoins", coins);
  updateCoinDisplay();
}

// 4. Automatically update the coin number as soon as any page finishes loading
window.addEventListener("DOMContentLoaded", updateCoinDisplay);
