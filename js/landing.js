/* ═══════════════════════════════════════
   DRAWER FUNCTIONS
═══════════════════════════════════════ */
function toggleDrawer() {
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawer-overlay');
  const btn = document.getElementById('ham-btn');
  
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
  btn.classList.toggle('open');
}

function closeDrawer() {
  const drawer = document.getElementById('drawer');
  const overlay = document.getElementById('drawer-overlay');
  const btn = document.getElementById('ham-btn');
  
  drawer.classList.remove('open');
  overlay.classList.remove('open');
  btn.classList.remove('open');
}

/* ═══════════════════════════════════════
   LOGIN MODAL FUNCTIONS
═══════════════════════════════════════ */
function showLoginModal() {
  const backdrop = document.getElementById('login-modal-backdrop');
  const modal = document.getElementById('login-modal');
  
  backdrop.classList.add('open');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeLoginModal() {
  const backdrop = document.getElementById('login-modal-backdrop');
  const modal = document.getElementById('login-modal');
  
  backdrop.classList.remove('open');
  modal.classList.remove('open');
  document.body.style.overflow = ''; // Restore scroll
}

/* Close modal when pressing Escape key */
document.addEventListener('keydown', function(event) {
  if (event.key === 'Escape') {
    closeLoginModal();
    closeSignupModal();
  }
});

/* ═══════════════════════════════════════
   SIGNUP MODAL FUNCTIONS
═══════════════════════════════════════ */
function showSignupModal() {
  const backdrop = document.getElementById('signup-modal-backdrop');
  const modal = document.getElementById('signup-modal');
  
  backdrop.classList.add('open');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}

function closeSignupModal() {
  const backdrop = document.getElementById('signup-modal-backdrop');
  const modal = document.getElementById('signup-modal');
  
  backdrop.classList.remove('open');
  modal.classList.remove('open');
  document.body.style.overflow = ''; // Restore scroll
}

/* ═══════════════════════════════════════
   SIGNUP PASSWORD VISIBILITY TOGGLE
═══════════════════════════════════════ */
function toggleSignupPwd() {
  const input = document.getElementById('signupPwdInput');
  const icon = document.getElementById('signupEyeIcon');
  
  if (input.type === 'password') {
    input.type = 'text';
    // Change icon to eye-off
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type = 'password';
    // Change icon back to eye
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

function toggleSignupConfirmPwd() {
  const input = document.getElementById('signupConfirmPwdInput');
  const icon = document.getElementById('signupConfirmEyeIcon');
  
  if (input.type === 'password') {
    input.type = 'text';
    // Change icon to eye-off
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type = 'password';
    // Change icon back to eye
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

/* ═══════════════════════════════════════
   PASSWORD VISIBILITY TOGGLE
═══════════════════════════════════════ */
function toggleModalPwd() {
  const input = document.getElementById('modalPwdInput');
  const icon = document.getElementById('modalEyeIcon');
  
  if (input.type === 'password') {
    input.type = 'text';
    // Change icon to eye-off
    icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type = 'password';
    // Change icon back to eye
    icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}

/* ═══════════════════════════════════════
   PAGE NAVIGATION
═══════════════════════════════════════ */
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.classList.remove('active'));
  
  // Show selected page
  const selectedPage = document.getElementById('page-' + pageId);
  if (selectedPage) {
    selectedPage.classList.add('active');
  }
  
  // Update active nav button
  const navButtons = document.querySelectorAll('.nav-btn');
  navButtons.forEach(btn => btn.classList.remove('active'));
  
  const activeBtn = document.getElementById('btn-' + pageId);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
  
  // Close drawer on mobile
  closeDrawer();
  
  // Close login modal if open
  closeLoginModal();
}

/* ═══════════════════════════════════════
   AI TYPING ANIMATION
═══════════════════════════════════════ */
const typingWords = [
  'Brainstorm quarterly goals',
  'Write a blog post',
  'Fix grammar & tone',
  'Summarize meeting notes',
  'Create project proposal'
];

let currentWordIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;

function startTypingAnimation() {
  const typingWord = document.getElementById('typing-word');
  if (!typingWord) return;
  
  const word = typingWords[currentWordIndex];
  
  if (isDeleting) {
    currentCharIndex--;
  } else {
    currentCharIndex++;
  }
  
  typingWord.textContent = word.substring(0, currentCharIndex);
  
  if (!isDeleting && currentCharIndex === word.length) {
    isDeleting = true;
    setTimeout(startTypingAnimation, 2000); // Pause before deleting
    return;
  }
  
  if (isDeleting && currentCharIndex === 0) {
    isDeleting = false;
    currentWordIndex = (currentWordIndex + 1) % typingWords.length;
  }
  
  const speed = isDeleting ? 50 : 80;
  setTimeout(startTypingAnimation, speed);
}

// Start animation when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startTypingAnimation);
} else {
  startTypingAnimation();
}

/* ═══════════════════════════════════════
   PROGRESS BAR ANIMATION
═══════════════════════════════════════ */
function animateProgressBar() {
  const progFill = document.querySelector('.prog-fill');
  const progPct = document.getElementById('prog-pct');
  
  if (!progFill || !progPct) return;
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 30;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
    }
    progFill.style.width = progress + '%';
    progPct.textContent = Math.floor(progress) + '%';
  }, 500);
}

// Start progress animation when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', animateProgressBar);
} else {
  animateProgressBar();
}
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
  var drawer = document.getElementById('drawer');
  var overlay = document.getElementById('drawer-overlay');
  var hamBtn = document.getElementById('ham-btn');
  
  if(drawer) drawer.classList.remove('open');
  if(overlay) overlay.classList.remove('open');
  if(hamBtn) hamBtn.classList.remove('open');
}

/* Page Switching */
function showPage(name){
  // Hide all pages
  document.querySelectorAll('.page').forEach(function(p){
    p.classList.remove('active')
  });
  
  // Show target page
  var target=document.getElementById('page-'+name);
  if(target){
    target.classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  }
  
  // Update active nav button (drawer menu)
  document.querySelectorAll('.nav-btn').forEach(function(b){
    b.classList.remove('active')
  });
  var activeBtn=document.getElementById('btn-'+name);
  if(activeBtn) activeBtn.classList.add('active');
  
  // Update active menu item (topbar menu) with glow effect
  document.querySelectorAll('.menu-item').forEach(function(item){
    item.classList.remove('active')
  });
  
  // Map page names to menu labels for matching
  var menuMap = {
    'home': 'Home',
    'features': 'Features',
    'how': 'How It Works',
    'about': 'About'
  };
  
  var menuLabel = menuMap[name];
  if(menuLabel){
    var menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(function(item){
      if(item.textContent.trim() === menuLabel){
        item.classList.add('active');
      }
    });
  }
  
  closeDrawer();
}

/* Typing Animation */
var words=['/write ','sprint goals ✓','  /summarize ','the report…','  ✦ thinking…'];
var wi=0,ci=0,el=document.getElementById('typing-word');
function typeNext(){
  if(!el) return;
  var w=words[wi];
  if(ci<=w.length){
    el.textContent=w.slice(0,ci);
    ci++;
    setTimeout(typeNext,ci===w.length?700:72);
  } else {
    wi=(wi+1)%words.length;
    ci=0;
    el.textContent='';
    setTimeout(typeNext,400);
  }
}
setTimeout(typeNext,900);

/* Progress Counter */
var pct=0,ptEl=document.getElementById('prog-pct');
var iv=setInterval(function(){
  if(pct>=72){clearInterval(iv);return;}
  pct++;
  if(ptEl)ptEl.textContent=pct+'%';
},22);

/* Login Modal */
function showLoginModal(){
  document.getElementById('login-modal-backdrop').classList.add('open');
  document.getElementById('login-modal').classList.add('open');
}

function closeLoginModal(){
  document.getElementById('login-modal-backdrop').classList.remove('open');
  document.getElementById('login-modal').classList.remove('open');
}

function toggleModalPwd(){
  var input=document.getElementById('modalPwdInput');
  var icon=document.getElementById('modalEyeIcon');
  if(input.type==='password'){
    input.type='text';
    icon.innerHTML='<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>';
  } else {
    input.type='password';
    icon.innerHTML='<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>';
  }
}