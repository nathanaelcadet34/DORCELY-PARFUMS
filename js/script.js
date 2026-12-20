
document.addEventListener('DOMContentLoaded',()=>{
  const year=document.querySelectorAll('.current-year'); year.forEach(el=>el.textContent=new Date().getFullYear());
  const themeBtn=document.getElementById('themeToggle');
  if(themeBtn){themeBtn.addEventListener('click',()=>{
    document.body.classList.toggle('light-mode');
    document.body.style.background=document.body.classList.contains('light-mode')?'#fff':'';
    document.body.style.color=document.body.classList.contains('light-mode')?'#211b13':'';
    themeBtn.innerHTML=document.body.classList.contains('light-mode')?'<i class="bi bi-moon-stars"></i>':'<i class="bi bi-sun"></i>';
  });}
  const contactForm=document.getElementById('contactForm');
  if(contactForm){contactForm.addEventListener('submit',e=>{
    e.preventDefault();
    if(!contactForm.checkValidity()){contactForm.classList.add('was-validated');return;}
    document.getElementById('formMessage').innerHTML='<div class="alert alert-success mt-3" role="alert">Merci ! Votre message a été validé dans cette démonstration. Pour recevoir les messages réellement, connectez le formulaire à un service de formulaire.</div>';
    contactForm.reset();contactForm.classList.remove('was-validated');
  });}
});
