import { Game } from "./engine/game.js";
import { bindInput } from "./engine/input.js";
import { renderMenu } from "./scenes/menu.js";
import { CHAPTERS } from "./data/chapters.js";

const game=new Game();
bindInput(game);
renderMenu(game);
window.addEventListener("beforeunload",()=>game.save());

// Final-act decision flow is deliberately explicit and evidence-led.
document.addEventListener("click",e=>{
 if(e.target.id==="final-decision") openFinalDecision();
});
function openFinalDecision(){
 game.modal(`<p class="eyebrow">THE FINAL DECISION</p><h2>What should Ashbourne receive?</h2><p class="modal-intro">The evidence is assembled. Decide how the record should enter the world.</p>
 <div class="choice-list">
  <button class="choice-button" data-final="publish">Publish the full investigation <span>↗</span></button>
  <button class="choice-button" data-final="archive">Place the complete file in the public archive <span>↗</span></button>
  <button class="choice-button" data-final="withhold">Keep the file sealed for now <span>↗</span></button>
 </div>`);
 game.bindModal("[data-final]",el=>{
  game.state.decisions.finalRecord=el.dataset.final;
  if(el.dataset.final==="archive")game.state.flags.rowanPromise=true;
  game.decisions.finalChoice();
 });
}
window.addEventListener("ashbourne:final-choice",openFinalDecision);
window.ashbourneGame=game;

// Chapter five unlocks a dedicated conclusion lead once its evidence chain is ready.
const originalRender=game.scenes.render.bind(game.scenes);
game.scenes.render=()=>{
 originalRender();
 if(game.state.act===4 && game.state.scene==="council"){
  const area=document.querySelector("#interaction-area");
  if(!document.querySelector("#final-decision")){
   const b=document.createElement("button");b.id="final-decision";b.className="lead-card advance-card";
   b.innerHTML="<span>CASE CONCLUSION</span><b>Decide the fate of the file</b><small>Your final decision shapes the ending.</small><i>CONCLUDE ↗</i>";area.prepend(b);
  }
 }
};
