import { LOCATIONS } from "../data/locations.js";
import { officeLeads } from "../scenes/office.js";
import { stationLeads } from "../scenes/station.js";
import { archiveLeads } from "../scenes/archive.js";

const extra = {
 apartment:[
  {title:"The missing-person report",detail:"A report with suspiciously familiar wording.",kind:"POLICE RECORD",text:"The report repeats a phrase from the city's 1999 press statement. Elias had been investigating the source of that wording."},
  {title:"The cleared desk",detail:"A rectangle of dust marks where a file used to be.",kind:"OBSERVATION",text:"Elias removed one folder but left the rest. The folder was likely important enough to keep separate."},
  {title:"Speak to Helen Morrow",detail:"A former resident has come to the apartment.",kind:"PERSON",dialogue:"helen"}
 ],
 bellwether:[
  {title:"The unofficial map",detail:"A route through the erased quarter.",kind:"MAP",clue:"map",text:"The map shows safe routes, meeting points, and the community hall where residents gathered."},
  {title:"The held evacuation notice",detail:"A carbon copy hidden in a wall cabinet.",kind:"NOTICE",clue:"notice",text:"The distribution stamp says HOLD. The city prepared a warning and chose not to deliver it."},
  {title:"The old community hall",detail:"Names are scratched into a wooden bench.",kind:"MEMORY",text:"The names match families on Helen's list. The quarter was inhabited, organised, and very much alive."},
  {title:"Speak to Helen Morrow",detail:"She has returned to the place she left.",kind:"PERSON",dialogue:"helen"}
 ],
 school:[
  {title:"The altered school register",detail:"Children marked transferred before the evacuation.",kind:"SCHOOL RECORD",clue:"schoolroll",text:"Several pupils are marked as transferred weeks before the city claimed Bellwether was vacant."},
  {title:"Eleanor's classroom",detail:"A lesson plan with a list tucked inside.",kind:"PERSONAL RECORD",text:"Eleanor's notes describe a meeting point and a promise to keep every child's name recorded."},
  {title:"Speak to Helen Morrow",detail:"She remembers Eleanor's work.",kind:"PERSON",dialogue:"helen"}
 ],
 council:[
  {title:"The public statement",detail:"The statement that rewrote the district's history.",kind:"PRESS RELEASE",clue:"statement",text:"The statement says Bellwether was unoccupied. Its wording predates the official inspection report and contradicts the station register."},
  {title:"The redevelopment agreement",detail:"A signed arrangement with Northbridge Holdings.",kind:"CONTRACT",text:"The transfer clause required the district to be classed as vacant. The payment schedule reveals who benefited."},
  {title:"Confront Victor Hale",detail:"He has spent years defending the official account.",kind:"PERSON",dialogue:"victor"}
 ]
};
export class SceneManager {
 constructor(game){this.game=game;}
 leads(scene){
  if(scene==="office") {
   const leads=[...officeLeads];
   if(this.game.state.act>=2) leads.push(
    {title:"Thomas's private diary",detail:"A notebook hidden beneath the false bottom of the drawer.",kind:"PERSONAL NOTES",clue:"thomasdiary",text:"Thomas admits he helped circulate the false public statement. Later entries list the documents he copied and the people he intended to contact."}
   );
   if(this.game.state.act>=4) leads.push(
    {title:"Compile the Last File",detail:"Bring the recovered records into one verified chain.",kind:"CASE COMPILATION",clue:"masterfile",text:"The complete file connects the engineering warning, withheld notice, resident-led evacuation, station register, altered public statement, and redevelopment payment."},
    {title:"The promise remembered",detail:"The photograph finally gives up its last detail.",kind:"ROWAN'S MEMORY",clue:"rowanpromise",flag:"rowanPromise",text:"Rowan remembers asking Arthur to keep the names safe. The eight people were witnesses who promised not to let Bellwether vanish twice."}
   );
   return leads;
  }
  if(scene==="station") return stationLeads;
  if(scene==="archive") return archiveLeads;
  return extra[scene]||[];
 }
 render(){
  const g=this.game,s=g.state,loc=LOCATIONS[s.scene]||LOCATIONS.office;
  document.querySelector("#scene-kicker").textContent=loc.kicker;
  document.querySelector("#scene-title").textContent=loc.name;
  document.querySelector("#scene-weather").textContent=loc.weather;
  document.querySelector("#scene-label").textContent=loc.label;
  document.querySelector("#scene-visual").dataset.art=loc.art;
  document.querySelector("#scene-description").textContent=this.description(s.scene);
  document.querySelector("#scene-memory").textContent=this.memory(s.scene);
  document.querySelector("#objective-text").textContent=g.progress.chapter().objective;
  document.querySelector("#chapter-label").textContent=g.progress.chapter().title.toUpperCase();
  document.querySelector("#chapter-number").textContent=`0${s.act+1} / 05`;
  document.querySelector("#progress-fill").style.width=`${(s.act+1)*20}%`;
  document.querySelector("#clue-counter").textContent=`${g.state.clues.length} / 21 EVIDENCE`;
  document.querySelector("#evidence-count").textContent=g.state.clues.length;
  const leads=this.leads(s.scene);
  const html=leads.map((x,i)=>`<button class="lead-card" data-lead="${i}"><span>${x.kind}</span><b>${x.title}</b><small>${x.detail}</small><i>EXAMINE ↗</i></button>`).join("");
  const nav=this.availableTravel();
  document.querySelector("#interaction-area").innerHTML=html+nav;
  g.bindModal("[data-lead]",el=>g.investigation.examine(leads[Number(el.dataset.lead)]));
  g.bindModal("[data-travel]",el=>g.go(el.dataset.travel));
  if(g.progress.canAdvance() && s.act<4){
   document.querySelector("#interaction-area").insertAdjacentHTML("beforeend",`<button class="lead-card advance-card" id="advance-act"><span>CASE PROGRESSION</span><b>Move to next chapter</b><small>${g.progress.chapter().title} evidence gathered.</small><i>CONTINUE ↗</i></button>`);
   document.querySelector("#advance-act").addEventListener("click",()=>g.progress.advance());
  }
 }
 availableTravel(){
  const s=this.game.state;
  const destinations=["office","station","apartment","archive","bellwether","school","council"].filter(x=>x!==s.scene);
  return destinations.map(x=>`<button class="travel-link" data-travel="${x}">↗ ${({office:"Rowan's Office",station:"Ashbourne Central",apartment:"Elias's Apartment",archive:"Municipal Archive",bellwether:"Bellwether Quarter",school:"Old Bellwether School",council:"Civic Hall"})[x]}</button>`).join("");
 }
 description(scene){
  return ({
   office:"Rain crawls down the office window. The anonymous envelope lies open on Rowan's desk. Elias Vane's name appears in the margin of a photograph dated twenty-seven years ago.",
   station:"Ashbourne Central is quieter than Rowan remembers. The west platform clock has stopped at 11:42. A clerk's register sits behind the ticket office glass.",
   apartment:"Elias's apartment looks less abandoned than interrupted. A mug sits beside an open notebook. Someone wanted the room to look ordinary.",
   archive:"The municipal archive smells of paper, dust, and decisions made by people who expected nobody to look twice.",
   bellwether:"New construction rises behind temporary fencing. The street names have changed, but old stone steps still lead toward the quarter that official maps no longer show.",
   school:"The school has been closed for years. Children's names remain in the register, even where the city later claimed there were no pupils.",
   council:"Civic Hall is polished, bright, and designed to make every decision appear inevitable. The old public statement is preserved in a display case."
  })[scene];
 }
 memory(scene){
  return ({office:"ROWAN'S NOTE: I remember the rain. I remember eight faces. I don't remember why they were waiting for me.",station:"MEMORY FRAGMENT: A hand around mine. The west platform. Someone saying: keep the names.",apartment:"FIELD NOTE: Elias did not disappear because he found nothing. He disappeared because he found enough.",archive:"FIELD NOTE: An archive is not neutral. Someone chooses what gets a shelf, a label, and a future.",bellwether:"MEMORY FRAGMENT: Eleanor's voice counting children twice. Nobody was to be left behind.",school:"MEMORY FRAGMENT: My mother wrote every name in a blue notebook.",council:"FIELD NOTE: The official version is a document. That does not make it the truth."})[scene];
 }
}
