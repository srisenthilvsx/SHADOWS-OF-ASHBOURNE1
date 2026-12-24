export function bindInput(game){
 const on=(id,fn)=>document.getElementById(id).addEventListener("click",fn);
 on("new-game",()=>game.startNew());
 on("continue-game",()=>game.continueGame());
 on("credits-button",()=>game.modal(`<p class="eyebrow">CASE NOTES</p><h2>Ashbourne, 2026</h2><p class="modal-intro">A fictional psychological detective mystery about memory, civic responsibility, and the people omitted from official records. No supernatural explanation. No single mastermind. The truth is a chain of choices.</p><p class="muted">Created as a solo-first narrative game. Co-op is reserved for a future connected release.</p>`));
 on("brand-home",e=>{e.preventDefault();game.returnMenu();});
 on("home-button",()=>game.returnMenu());
 on("save-button",()=>{game.save();game.toast("Case saved on this device.");});
 on("nav-investigate",()=>game.render());
 on("nav-evidence",()=>game.evidence.showBoard());
 on("nav-journal",()=>game.showJournal());
 on("nav-people",()=>game.showPeople());
 on("modal-close",()=>game.closeModal());
 on("modal-backdrop",()=>game.closeModal());
 on("sound-toggle",e=>{const b=e.currentTarget;b.textContent=b.textContent.endsWith("OFF")?"SOUND: ON":"SOUND: OFF";game.toast("Ambient audio is not included in this build.");});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")game.closeModal();});
}
