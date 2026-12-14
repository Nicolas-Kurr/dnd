// --- HELPER SHORTCUTS (Ignore this part, it does all the boring work for you) ---
function addCoins(amount, message) {
  let c = parseInt(localStorage.getItem("coins") || "0", 10) + amount;
  localStorage.setItem("coins", c);
  if (document.getElementById("coin-count")) document.getElementById("coin-count").innerText = c;
  alert(message);
}

function addHP(amount, message) {
  let hp = parseInt(localStorage.getItem("playerHP") || "100", 10) + amount;
  localStorage.setItem("playerHP", hp);
  if (document.getElementById("hp-count")) document.getElementById("hp-count").innerText = hp;
  alert(message);
}

function killPlayer(message) {
 localStorage.setItem("coins", amount);
  if (document.getElementById("coin-count")) document.getElementById("coin-count").innerText = amount;
  alert(message);
}

function ctrlZ(message) {
  window.location.href = "index.html";
}

function setCoins(message) {
  window.location.href = "index.html";
}

const orbEffects = [
  () => addCoins(100, "Mystery Orb: Here's +100 Coins!"),
  () => addHP(500, "Mystery Orb: Healed +500 HP!"),
  () => killPlayer("Mystery Orb: L"),
  () => setCoins(10 000, "Mystery Orb: Jackpot i guess now you have 10 000 coins"),
  () => ctrlZ("Mystery Orb: nah start again"),
  () => hardMode("Mystery Orb: Um..."),
  () => loseHP(499, "Mystery Orb: My bad gng"),
];

document.addEventListener("keydown", e => {
  if (e.key === "1" && localStorage.getItem("slot1Item") === "Super Orange") {
    localStorage.removeItem("slot1Item");
    addHP(200, "Used Super Orange! +200 HP. (Key [1] unassigned)");
  }

  if (e.key.toLowerCase() === "m" && localStorage.getItem("slotMItem") === "Mystery Orb") {
    localStorage.removeItem("slotMItem");
    orbEffects[Math.floor(Math.random() * orbEffects.length)]();
  }
});
