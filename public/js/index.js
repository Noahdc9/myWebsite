const winBtnState = document.getElementById("winBtn");
const noahBtnState = document.getElementById("noahBtn");
const jazzBookBtnState = document.getElementById("jazzBookBtn");
const friendBtnState = document.getElementById("friendBtn");
const gamesBtnState = document.getElementById("gamesBtn");
winBtnState.addEventListener("click", () => {
  window.location.href = "pages/winpage.html"
});

noahBtnState.addEventListener("click", () => {
  window.location.href = "pages/noah.html"
});
jazzBookBtnState.addEventListener("click", () => {
  window.location.href = "pages/jazzbook.html"
});

friendBtnState.addEventListener("click", () => {
  window.location.href = "pages/friends.html"
});

gamesBtnState.addEventListener("click", () => {
  window.location.href = "pages/spil.html"
});