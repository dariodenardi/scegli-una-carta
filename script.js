const rulesModal = document.getElementById("rulesModal");
const confirmModal = document.getElementById("confirmModal");
const startBtn = document.getElementById("startBtn");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const sureModal = document.getElementById("sureModal");
const sureNoBtn = document.getElementById("sureNoBtn");
const sureYesBtn = document.getElementById("sureYesBtn");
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
  closeModal(confirmModal);
  openModal(sureModal);
});

sureNoBtn.addEventListener("click", () => {
  closeModal(sureModal);
  selectedCard = null;
});

sureYesBtn.addEventListener("click", () => {
  if (!selectedCard || alreadyPlayed) return;
  alreadyPlayed = true;
  closeModal(sureModal);
  selectedCard.classList.add("flipped");
  cards.forEach(card => card.disabled = true);
});

// Evita che il popup iniziale si possa chiudere accidentalmente toccando fuori.
[rulesModal, confirmModal, sureModal].forEach(modal => {
  modal.addEventListener("click", e => {
    if (e.target === modal && (modal === confirmModal || modal === sureModal)) {
      closeModal(confirmModal);
      selectedCard = null;
    }
  });
});
