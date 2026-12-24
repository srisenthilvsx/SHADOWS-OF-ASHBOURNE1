export class DecisionSystem {
  constructor(game){this.game=game;}
  choose(key,value){
    this.game.state.decisions[key]=value;
    this.game.state.journal.push({title:"A decision made",text:`${key}: ${value}`});
    this.game.save();
  }
  finalChoice(){
    const s=this.game.state;
    const complete=["warning","notice","map","schoolroll","helenletter","arthurcopy","thomasdiary","payment","minutes","statement","pikeletter","masterfile","rowanpromise"].every(id=>s.clues.includes(id));
    const witness=s.decisions.witnesses==="public" || s.decisions.witnesses==="protect";
    const lastFile=complete && s.flags.rowanPromise && s.decisions.finalRecord==="archive";
    this.game.state.ending=lastFile?"last-file":
      s.decisions.finalRecord==="publish" && witness?"truth":
      s.decisions.finalRecord==="withhold"?"silence":"witnesses";
    this.game.save();
    this.game.showEnding();
  }
}
