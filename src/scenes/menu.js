export function renderMenu(game){
  document.querySelector("#menu-screen").classList.remove("hidden");
  document.querySelector("#game-screen").classList.add("hidden");
  document.querySelector("#continue-game").disabled=!game.hasSavedGame();
}
