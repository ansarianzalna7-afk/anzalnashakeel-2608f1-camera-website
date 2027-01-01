const menuButton=document.querySelector('.menu-btn');
const navLinks=document.querySelector('.nav-links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('show');menuButton.setAttribute('aria-expanded',String(open));});}
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const contactForm=document.querySelector('#contactForm');
if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#formMessage').textContent='Thank you! Your message has been prepared. Connect a backend to receive submissions.';contactForm.reset();});}
const search=document.querySelector('#productSearch');
if(search){search.addEventListener('input',()=>{const q=search.value.toLowerCase();document.querySelectorAll('[data-product]').forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q));});}
