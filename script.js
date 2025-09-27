let credits = 100;
const creditDisplay = document.getElementById("creditValue");
const resultDisplay = document.getElementById("result");
const reels = [document.getElementById("r0"), document.getElementById("r1"), document.getElementById("r2")];
const spinBtn = document.getElementById("spin");
const addCreditBtn = document.getElementById("addCredit");

const symbols = ["🍒", "💎", "7️⃣", "🍀", "🔔", "⭐", "🍋"];

function spinReels() {
  if (credits <= 0) {
    resultDisplay.textContent = "❌ Not enough credits!";
    return;
  }
  credits--;
  creditDisplay.textContent = credits;

  const results = reels.map(reel => {
    reel.classList.add("spinning");
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    setTimeout(() => {
      reel.textContent = symbol;
      reel.classList.remove("spinning");
    }, 500);
    return symbol;
  });

  setTimeout(() => {
    if (results[0] === results[1] && results[1] === results[2]) {
      const win = 50;
      credits += win;
      creditDisplay.textContent = credits;
      resultDisplay.textContent = "🎉 JACKPOT! +" + win + " credits!";
    } else {
      resultDisplay.textContent = "Spin again!";
    }
  }, 600);
}

spinBtn.addEventListener("click", spinReels);
addCreditBtn.addEventListener("click", () => {
  credits += 10;
  creditDisplay.textContent = credits;
});