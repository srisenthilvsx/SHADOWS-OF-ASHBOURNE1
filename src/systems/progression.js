import { CHAPTERS } from "../data/chapters.js";
export class ProgressionSystem {
  constructor(game){this.game=game;}
  chapter(){return CHAPTERS[this.game.state.act]||CHAPTERS[4];}
  advance(){
    const s=this.game.state;
    if(s.act<4){s.act++;s.scene=["bellwether","station","archive","office","council"][s.act];}
    this.game.save();this.game.render();
  }
  canAdvance(){
    const required=[["photograph","note","ticket","ledger","voice","envelope"],
      ["map","warning","notice","schoolroll"],
      ["helenletter","arthurcopy","thomasdiary"],
      ["payment","minutes","statement","pikeletter"],
      ["masterfile","rowanpromise"]];
    return required[this.game.state.act].every(id=>this.game.evidence.has(id));
  }
}
