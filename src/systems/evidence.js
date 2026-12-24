import { CLUES } from "../data/clues.js";
export class EvidenceSystem {
  constructor(game){this.game=game;}
  collect(id){
    const clue=CLUES.find(c=>c.id===id); if(!clue) return false;
    if(this.game.state.clues.includes(id)) return false;
    this.game.state.clues.push(id);
    this.game.state.journal.push({title:`Evidence recovered: ${clue.title}`,text:clue.text});
    this.game.save(); this.game.toast(`Evidence added: ${clue.title}`);
    this.game.render(); return true;
  }
  has(id){return this.game.state.clues.includes(id);}
  list(){return CLUES.filter(c=>this.has(c.id));}
  showBoard(){
    const items=this.list();
    this.game.modal(`<p class="eyebrow">CASE FILE 001</p><h2>Evidence board</h2><p class="modal-intro">Every recovered fragment changes the shape of the case. Connect facts, not assumptions.</p>
      <div class="evidence-list">${items.map(c=>`<article class="evidence-item"><span>${c.type} · ${c.date}</span><h3>${c.title}</h3><p>${c.text}</p></article>`).join("") || "<p>No evidence collected yet.</p>"}</div>
      <div class="deduction-area"><h3>Available deductions</h3>${this.game.availableDeductions().map(d=>`<button class="deduction-button" data-deduction="${d.id}">${d.title}<span>→</span></button>`).join("") || "<p class='muted'>No new deduction can be made yet. Keep investigating.</p>"}</div>`);
    this.game.bindModal("[data-deduction]",el=>this.game.makeDeduction(el.dataset.deduction));
  }
}
