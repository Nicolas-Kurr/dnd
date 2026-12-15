//Mystery orb
function addCoins(amount, message) {
  let c = parseInt(localStorage.getItem("coins") || "0", 10) + amount;
  localStorage.setItem("coins", c);
  if (document.getElementById("coin-count")) document.getElementById("coin-count").innerText = c;
  alert(message);
}

function setCoins(amount, message) {
  localStorage.setItem("coins", amount);
  if (document.getElementById("coin-count")) document.getElementById("coin-count").innerText = amount;
  alert(message);
}

function addHP(amount, message) {
  let hp = parseInt(localStorage.getItem("playerHP") || "100", 10) + amount;
  localStorage.setItem("playerHP", hp);
  if (document.getElementById("hp-count")) document.getElementById("hp-count").innerText = hp;
  alert(message);
}

function loseHP(amount, message) {
  addHP(-amount, message);
}

function killPlayer(message) {
  localStorage.setItem("playerHP", 0);
  if (document.getElementById("hp-count")) document.getElementById("hp-count").innerText = 0;
  alert(message);
  window.location.href = "lose_page.html";
}

function ctrlZ(message) {
  alert(message);
  window.location.href = "index.html";
}

function hardMode(message) {
  localStorage.setItem("hardMode", "true");
  alert(message);
}

function killPlayer(message) {
  if (document.getElementById("player-hp")) document.getElementById("player-hp").innerText = 0;
  alert(message);
  localStorage.setItem("playerHP", 500); // Restores full 500 HP after death!
  window.location.href = "lose_page.html";
}

// --- ORB EFFECTS ---
const orbEffects = [
  () => addCoins(100, "Mystery Orb: Here's +100 Coins!"),
  () => addHP(500, "Mystery Orb: Healed +500 HP!"),
  () => killPlayer("Mystery Orb: L"),
  () => setCoins(10000, "Mystery Orb: Jackpot i guess now you have 10 000 coins"),
  () => ctrlZ("Mystery Orb: nah start again"),
  () => hardMode("Mystery Orb: Um..."),
  () => loseHP(499, "Mystery Orb: My bad gng"),
];

  if (e.key.toLowerCase() === "m" && localStorage.getItem("slotMItem") === "Mystery Orb") {
    localStorage.removeItem("slotMItem");
    orbEffects[Math.floor(Math.random() * orbEffects.length)]();
  }
});

// Orange
document.addEventListener("keydown", e => {
  if (e.key === "1" && localStorage.getItem("slot1Item") === "Super Orange") {
    localStorage.removeItem("slot1Item");
    addHP(200, "Used Super Orange! +200 HP. (Key [1] unassigned)");
  }


