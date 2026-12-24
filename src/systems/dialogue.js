export class DialogueSystem {
  constructor(game){this.game=game;}
  open(id){
    const d=this.game.dialogues[id]; if(!d) return;
    const already=this.game.state.conversations.includes(id);
    this.game.modal(`<p class="eyebrow">CONVERSATION · ${d.name.toUpperCase()}</p><h2>${d.name}</h2><p class="dialogue-role">${d.role}</p><div class="dialogue-text">${d.lines.map(x=>`<p>${x}</p>`).join("")}</div>
      <div class="choice-list">${d.choices.map((c,i)=>`<button class="choice-button" data-choice="${i}">${c.label}<span>↗</span></button>`).join("")}</div>`);
    this.game.bindModal("[data-choice]",el=>{
      const choice=d.choices[Number(el.dataset.choice)];
      if(choice.clue) this.game.evidence.collect(choice.clue);
      if(choice.flag) this.game.state.flags[choice.flag]=true;
      if(choice.decision) this.game.decisions.choose(choice.decision,choice.value);
      this.game.state.conversations.push(id);
      this.game.state.journal.push({title:`Conversation: ${d.name}`,text:choice.result});
      this.game.save();
      this.game.modal(`<p class="eyebrow">CONVERSATION RECORDED</p><h2>${d.name}</h2><p class="modal-intro">${choice.result}</p><button class="primary-button modal-done" id="dialogue-done">Return to investigation</button>`);
      this.game.bindModal("#dialogue-done",()=>{this.game.closeModal();this.game.render();});
    });
  }
}
