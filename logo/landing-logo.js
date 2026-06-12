/* ── Drawer toggle ───────── */
function toggleDrawer(){
  var d=document.getElementById('drawer');
  var o=document.getElementById('drawer-overlay');
  var h=document.getElementById('ham-btn');
  var isOpen=d.classList.contains('open');
  if(isOpen){
    d.classList.remove('open');
    o.classList.remove('open');
    h.classList.remove('open');
  } else {
    d.classList.add('open');
    o.classList.add('open');
    h.classList.add('open');
  }
}
function closeDrawer(){
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('drawer-overlay').classList.remove('open');
  document.getElementById('ham-btn').classList.remove('open');
}

/* ── Drawer minimize toggle ─ */
function toggleDrawerMinimize(){
  var d=document.getElementById('drawer');
  d.classList.toggle('minimized');
}

/* ── Page switching ─────── */
function showPage(name){
  // hide all pages
  document.querySelectorAll('.page').forEach(function(p){p.classList.remove('active')});
  // show target
  var target=document.getElementById('page-'+name);
  if(target){
    target.classList.add('active');
    // scroll top
    window.scrollTo({top:0,behavior:'smooth'});
  }
  // update active nav btn
  document.querySelectorAll('.nav-btn').forEach(function(b){b.classList.remove('active')});
  var activeBtn=document.getElementById('btn-'+name);
  if(activeBtn) activeBtn.classList.add('active');

  // close drawer
  closeDrawer();
}

/* ── Typing animation ────── */
var words=['/write ','sprint goals ✓','  /summarize ','the report…','  ✦ thinking…'];
var wi=0,ci=0,el=document.getElementById('typing-word');
function typeNext(){
  if(!el) return;
  var w=words[wi];
  if(ci<=w.length){
    el.textContent=w.slice(0,ci);ci++;
    setTimeout(typeNext,ci===w.length?700:72);
  } else {
    wi=(wi+1)%words.length;ci=0;el.textContent='';
    setTimeout(typeNext,400);
  }
}
setTimeout(typeNext,900);

/* ── Progress counter ─────── */
var pct=0,ptEl=document.getElementById('prog-pct');
var iv=setInterval(function(){
  if(pct>=72){clearInterval(iv);return;}
  pct++;if(ptEl)ptEl.textContent=pct+'%';
},22);
