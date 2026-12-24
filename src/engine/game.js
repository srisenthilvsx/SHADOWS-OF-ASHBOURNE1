import { CONFIG } from "../config.js";
import { loadGame,saveGame,hasSave } from "../systems/save.js";
import { EvidenceSystem } from "../systems/evidence.js";
import { InvestigationSystem } from "../systems/investigation.js";
import { DialogueSystem } from "../systems/dialogue.js";
import { DecisionSystem } from "../systems/decisions.js";
import { ProgressionSystem } from "../systems/progression.js";
import { SceneManager } from "./sceneManager.js";
import { CHARACTERS } from "../data/characters.js";

export class Game {
 constructor(){
  this.state=structuredClone(CONFIG.defaultState);
  this.evidence=new EvidenceSystem(this);this.investigation=new InvestigationSystem(this);
  this.dialogue=new DialogueSystem(this);this.decisions=new DecisionSystem(this);
  this.progress=new ProgressionSystem(this);this.scenes=new SceneManager(this);
  this.dialogues=this.makeDialogues();
 }
 hasSavedGame(){return hasSave();}
 startNew(){
  this.state=structuredClone(CONFIG.defaultState);
  this.state.journal.push({title:"The case begins",text:"An envelope arrived after midnight. The photograph inside was dated 18 December 1999."});
  this.state.flags.started=true;this.save();this.render();
 }
 continueGame(){const saved=loadGame();if(saved)this.state=saved;this.render();}
 returnMenu(){this.save();document.querySelector("#game-screen").classList.add("hidden");document.querySelector("#menu-screen").classList.remove("hidden");}
 render(){
  document.querySelector("#menu-screen").classList.add("hidden");document.querySelector("#game-screen").classList.remove("hidden");
  this.scenes.render();document.querySelector("#save-status").textContent="CASE SAVED LOCALLY";
 }
 go(scene){this.state.lastScene=this.state.scene;this.state.scene=scene;if(!this.state.visited.includes(scene))this.state.visited.push(scene);this.save();this.render();}
 save(){const ok=saveGame(this.state);document.querySelector("#save-status").textContent=ok?"CASE SAVED LOCALLY":"SAVE UNAVAILABLE";}
 modal(html){document.querySelector("#modal-content").innerHTML=html;document.querySelector("#modal-layer").classList.remove("hidden");}
 closeModal(){document.querySelector("#modal-layer").classList.add("hidden");}
 bindModal(selector,fn){document.querySelectorAll(selector).forEach(el=>el.addEventListener("click",()=>fn(el)));}
 toast(msg){const t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300);}
 showJournal(){
  const entries=this.state.journal;
  this.modal(`<p class="eyebrow">ROWAN VALE · PRIVATE JOURNAL</p><h2>Fragments & observations</h2><div class="journal-list">${entries.map(e=>`<article><h3>${e.title}</h3><p>${e.text}</p></article>`).join("")||"<p>No entries yet.</p>"}</div>`);
 }
 showPeople(){
  this.modal(`<p class="eyebrow">CASE DIRECTORY</p><h2>People connected to Bellwether</h2><div class="people-list">${CHARACTERS.map(c=>`<article><h3>${c.name}</h3><span>${c.role}</span><p>${c.detail}</p></article>`).join("")}</div>`);
 }
 availableDeductions(){
  const has=id=>this.evidence.has(id),done=id=>this.state.deductions.includes(id);
  const all=[
   {id:"station-link",title:"The photograph and the erased register",needs:["photograph","ticket","ledger","initials"],result:"The photograph, child ticket, and erased register point to the same night. Rowan was not merely passing through Ashbourne Central. The eight people were waiting together."},
   {id:"district-link",title:"Bellwether was inhabited",needs:["map","schoolroll","notice"],result:"The map, school register, and held notice prove that Bellwether had residents and that the city prepared, then withheld, an evacuation notice."},
   {id:"witness-link",title:"The witnesses preserved the record",needs:["helenletter","arthurcopy","thomasdiary"],result:"Helen, Arthur, and Thomas preserved different pieces of the same event. Their records corroborate one another without relying on a single witness."},
   {id:"committee-link",title:"The redevelopment arrangement",needs:["payment","minutes","statement","pikeletter"],result:"The informal Committee connected the delayed engineering warning to the false public statement. Northbridge benefited from the district being labelled vacant. Responsibility was shared, though the benefits were not."},
   {id:"final-link",title:"The complete chain of evidence",needs:["masterfile","rowanpromise","warning","notice","map","payment","statement"],result:"The Last File reconstructs the full chain: warning, withheld notice, resident-led evacuation, erased records, false statement, and redevelopment payment. The eight in the photograph were witnesses, not conspirators."}
  ];
  return all.filter(d=>!done(d.id)&&d.needs.every(has));
 }
 makeDeduction(id){
  const d=this.availableDeductions().find(x=>x.id===id);if(!d)return;
  this.state.deductions.push(id);this.state.journal.push({title:`Deduction: ${d.title}`,text:d.result});this.save();
  this.modal(`<p class="eyebrow">DEDUCTION ESTABLISHED</p><h2>${d.title}</h2><p class="modal-intro">${d.result}</p><button class="primary-button modal-done" id="deduction-done">Return to evidence board</button>`);
  this.bindModal("#deduction-done",()=>this.evidence.showBoard());
 }
 showEnding(){
  const endings={
   truth:["THE TRUTH","Rowan publishes the complete record. Ashbourne cannot undo what happened, but it can no longer pretend the district was empty. The residents' names return to the public archive."],
   silence:["THE SILENCE","Rowan withholds the file. The evidence remains safe, but the official account survives. Some truths are protected. Others are buried again."],
   witnesses:["THE WITNESSES","Rowan gives the records to the former residents and their families. The story is told through the people who lived it, not through the city's polished statement."],
   "last-file":["THE LAST FILE","The complete evidence is placed in the public archive alongside the names of all eight witnesses. Rowan remembers the promise: no one would be left out of the record again."]
  };
  const [title,copy]=endings[this.state.ending]||endings.witnesses;
  this.modal(`<p class="eyebrow">CASE FILE 001 · CONCLUSION</p><h2>${title}</h2><p class="modal-intro">${copy}</p><p class="muted">The investigation is complete. Your decisions and collected evidence remain in this local case file.</p><button class="primary-button" id="ending-home">Return to title</button>`);
  this.bindModal("#ending-home",()=>{this.closeModal();this.returnMenu();});
 }
 makeDialogues(){
  return {
   arthur:{name:"Arthur Reed",role:"Retired station clerk",lines:["I kept the page because the official copy was wrong. Eight people came through that station. One of them was a child who asked me to remember the names.","Your mother was there, Rowan. She was making sure the children were counted. Your father arrived later with an envelope."],choices:[
    {label:"Ask about the child in the photograph",result:"Arthur confirms Rowan was brought to the station by Eleanor. Rowan had asked him to keep the names safe.",clue:"arthurcopy",flag:"rowanPromise"},
    {label:"Ask who removed the register page",result:"Arthur says he saw a municipal records officer collect the page. Elias later found Arthur's carbon copy.",clue:"arthurcopy"}
   ]},
   helen:{name:"Helen Morrow",role:"Former Bellwether resident",lines:["We were never an empty district. We had neighbours, teachers, shops, and children who knew every shortcut.","Eleanor organised the families. We left by routes the city did not publish. We were told the accommodation was temporary. Some of us waited years."],choices:[
    {label:"Ask for the residents' letter",result:"Helen gives Rowan a letter and the names of families who helped one another leave.",clue:"helenletter",decision:"witnesses",value:"public"},
    {label:"Promise to protect the families first",result:"Helen agrees to share the records if Rowan keeps the residents' safety and consent at the centre of the investigation.",clue:"helenletter",decision:"witnesses",value:"protect"}
   ]},
   mara:{name:"Mara Ellis",role:"Municipal archivist",lines:["The archive is full of boxes that have been renamed. Bellwether was filed under 'site clearance' before the inspection was complete.","I found a set of meeting notes. Five people attended. It was not a formal committee, but they had enough influence to shape the public account."],choices:[
    {label:"Ask for the mislabelled boxes",result:"Mara directs Rowan to the engineering warning and the withheld notice.",clue:"warning",flag:"archiveAccess"},
    {label:"Ask about the five names",result:"Mara reveals a meeting record and a payment schedule tied to the redevelopment.",clue:"minutes",flag:"committeeKnown"}
   ]},
   victor:{name:"Victor Hale",role:"Former redevelopment liaison",lines:["You have a collection of old papers. That is not the same thing as proof. The quarter was unsafe. The city made difficult decisions.","Northbridge did not create the engineering problem. It simply had an agreement with the council."],choices:[
    {label:"Present the payment schedule",result:"Victor admits the redevelopment payment depended on the vacant-site designation. He denies knowing the warning had been withheld.",clue:"payment",flag:"victorConfronted"},
    {label:"Ask about the Committee",result:"Victor confirms five people discussed the public wording. He insists there was no single mastermind and refuses to name who drafted the statement.",clue:"pikeletter",flag:"committeeAdmission"}
   ]}
  };
 }
}
