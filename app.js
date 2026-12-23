const adventures = [
  {mood:'outside',label:'A LITTLE OUTSIDE',minutes:10,text:'Take the long way home. Notice one thing you’ve never noticed before.'},
  {mood:'outside',label:'A LITTLE OUTSIDE',minutes:15,text:'Find a patch of sunlight and stand in it like a houseplant.'},
  {mood:'outside',label:'A LITTLE OUTSIDE',minutes:8,text:'Look up. Find the smallest visible piece of sky and give it a name.'},
  {mood:'outside',label:'A LITTLE OUTSIDE',minutes:20,text:'Walk until you hear a bird. Wait a moment and see if it has anything else to say.'},
  {mood:'outside',label:'A LITTLE OUTSIDE',minutes:12,text:'Pick a color. Go outside and count how many shades of it you can find.'},
  {mood:'cozy',label:'A LITTLE COZY',minutes:5,text:'Make your next drink slowly. Notice the warmth in your hands.'},
  {mood:'cozy',label:'A LITTLE COZY',minutes:10,text:'Play a song you loved years ago. Let the memory come with it.'},
  {mood:'cozy',label:'A LITTLE COZY',minutes:7,text:'Read the first page of a book you’ve been meaning to start.'},
  {mood:'cozy',label:'A LITTLE COZY',minutes:10,text:'Put on your softest socks and declare the next ten minutes officially yours.'},
  {mood:'cozy',label:'A LITTLE COZY',minutes:6,text:'Light a candle or open a window. Change the atmosphere on purpose.'},
  {mood:'social',label:'A LITTLE CONNECTION',minutes:5,text:'Send someone a photo of something that made you think of them.'},
  {mood:'social',label:'A LITTLE CONNECTION',minutes:10,text:'Ask someone what tiny thing they’re looking forward to.'},
  {mood:'social',label:'A LITTLE CONNECTION',minutes:3,text:'Leave a kind note where a stranger might find it.'},
  {mood:'social',label:'A LITTLE CONNECTION',minutes:8,text:'Tell somebody about a very ordinary thing they do that you appreciate.'},
  {mood:'curious',label:'A LITTLE CURIOSITY',minutes:10,text:'Learn the name of one plant, cloud, or constellation you can see today.'},
  {mood:'curious',label:'A LITTLE CURIOSITY',minutes:5,text:'Open a dictionary to a random page. Use your new word before the day ends.'},
  {mood:'curious',label:'A LITTLE CURIOSITY',minutes:12,text:'Take a close-up photo of an everyday object. What does it look like from another planet?'},
  {mood:'curious',label:'A LITTLE CURIOSITY',minutes:8,text:'Find out one interesting thing about the street you’re on.'}
];
const $=s=>document.querySelector(s);let current=adventures[0],mood='any',lastIndex=-1,toastTimer;
const readNotes=()=>{try{return JSON.parse(localStorage.getItem('tiny-adventures-notes')||'[]')}catch{return[]}};
let notes=readNotes();
function saveNotes(){localStorage.setItem('tiny-adventures-notes',JSON.stringify(notes));renderNotes()}
function renderPrompt(){ $('#prompt-category').textContent=current.label;$('#prompt-text').textContent=current.text;$('#prompt-time').innerHTML='◷ &nbsp;'+current.minutes+' minutes';$('#prompt-number').textContent='FIELD NOTE Nº '+String(adventures.indexOf(current)+1).padStart(3,'0');$('#save-button').classList.toggle('saved',notes.some(n=>n.text===current.text));$('#save-button').innerHTML=notes.some(n=>n.text===current.text)?'♥ <span>Saved</span>':'♡ <span>Save</span>' }
function pick(){const pool=adventures.map((a,i)=>({a,i})).filter(x=>(mood==='any'||x.a.mood===mood)&&x.i!==lastIndex);const choice=pool[Math.floor(Math.random()*pool.length)]||{a:adventures[0],i:0};current=choice.a;lastIndex=choice.i;renderPrompt()}
function renderNotes(){const list=$('#notes-list');list.innerHTML='';$('#note-count').textContent=notes.length;$('#empty-state').hidden=notes.length>0;notes.forEach((n,i)=>{const row=document.createElement('article');row.className='note';const icon=document.createElement('span');icon.className='note-icon';icon.textContent='✳';const body=document.createElement('div');const text=document.createElement('div');text.className='note-text';text.textContent=n.text;const date=document.createElement('div');date.className='note-date';date.textContent='SAVED '+n.date;body.append(text,date);const remove=document.createElement('button');remove.className='remove-note';remove.setAttribute('aria-label','Remove note');remove.textContent='×';remove.onclick=()=>{notes.splice(i,1);saveNotes()};row.append(icon,body,remove);list.append(row)});renderPrompt()}
function showToast(message){const t=$('#toast');t.textContent=message;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2200)}
document.querySelectorAll('.chip').forEach(button=>button.onclick=()=>{document.querySelector('.chip.active').classList.remove('active');button.classList.add('active');mood=button.dataset.mood;pick()});
$('#new-prompt').onclick=pick;
$('#save-button').onclick=()=>{const index=notes.findIndex(n=>n.text===current.text);if(index>=0){notes.splice(index,1);showToast('Removed from your field notes.')}else{notes.unshift({text:current.text,date:new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',year:'numeric'}).format(new Date())});showToast('Tucked into your field notes.')}saveNotes()};
$('#copy-prompt').onclick=async()=>{try{await navigator.clipboard.writeText('Tiny adventure: '+current.text);showToast('Copied. Go make a small wonder.')}catch{showToast('Copy isn’t available in this browser.')}};
$('#journal-link').onclick=()=>$('#notes').scrollIntoView({behavior:'smooth'});
$('#export-button').onclick=()=>{if(!notes.length){showToast('Save an adventure first.');return}const blob=new Blob(['MY TINY ADVENTURES\n\n'+notes.map(n=>'✳ '+n.text+'\n  '+n.date).join('\n\n')],{type:'text/plain'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='my-tiny-adventures.txt';link.click();URL.revokeObjectURL(link.href);showToast('Your notes are on their way.')};
$('#clear-button').onclick=()=>{if(!notes.length)return;if(confirm('Clear all your field notes? This cannot be undone.')){notes=[];saveNotes();showToast('Field notes cleared.')}};
renderNotes();
