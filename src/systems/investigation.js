export class InvestigationSystem {
  constructor(game){this.game=game;}
  examine(item){
    if(item.clue) this.game.evidence.collect(item.clue);
    if(item.flag) this.game.state.flags[item.flag]=true;
    if(item.journal) this.game.state.journal.push({title:item.title,text:item.journal});
    if(item.dialogue) this.game.dialogue.open(item.dialogue);
    else if(item.text) this.game.modal(`<p class="eyebrow">${item.kind||"FIELD NOTE"}</p><h2>${item.title}</h2><p class="modal-intro">${item.text}</p>`);
    if(item.to) this.game.go(item.to);
    this.game.save();
  }
}
