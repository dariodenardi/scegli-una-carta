const rulesModal = document.getElementById("rulesModal");
const confirmModal = document.getElementById("confirmModal");
const startBtn = document.getElementById("startBtn");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const cards = [...document.querySelectorAll(".card")];

let selectedCard = null;
let alreadyPlayed = false;

function openModal(modal) {
  modal.classList.add("show");
}
function closeModal(modal) {
  modal.classList.remove("show");
}

startBtn.addEventListener("click", () => closeModal(rulesModal));

cards.forEach(card => {
  card.addEventListener("click", () => {
    if (alreadyPlayed) return;
    selectedCard = card;
    openModal(confirmModal);
  });
});

noBtn.addEventListener("click", () => {
  selectedCard = null;
  closeModal(confirmModal);
});

yesBtn.addEventListener("click", () => {
  if (!selectedCard || alreadyPlayed) return;
  alreadyPlayed = true;
  closeModal(confirmModal);
  selectedCard.classList.add("flipped");
  cards.forEach(card => card.disabled = true);
});

// Evita che il popup iniziale si possa chiudere accidentalmente toccando fuori.
[rulesModal, confirmModal].forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal && modal === confirmModal) {
      closeModal(confirmModal);
      selectedCard = null;
    }
  });
});
