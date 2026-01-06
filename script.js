
// year
document.getElementById('year').textContent = new Date().getFullYear();
// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
    if(mainNav.style.display === 'flex') {
        mainNav.style.display = 'none';
    } else {
        mainNav.style.display = 'flex';
        mainNav.style.flexDirection = 'column';
        mainNav.style.background = 'white';
        mainNav.style.position = 'absolute';
        mainNav.style.right = '20px';
        mainNav.style.top = '72px';
        mainNav.style.padding = '12px';
        mainNav.style.borderRadius = '10px';
        mainNav.style.boxShadow = '0 10px 30px rgba(16,24,40,0.08)';
    }
});
// Contact form submit
const form = document.getElementById('contactForm');
if(form){
  const status = document.getElementById('status');
  form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.textContent = 'Envoi en cours...';
      const data = new FormData(form);
      try {
          const res = await fetch('send_mail.php', { method: 'POST', body: data });
          const text = await res.text();
          if(res.ok) {
              status.textContent = 'Message envoyé. Merci !';
              form.reset();
          } else {
              status.textContent = 'Erreur: ' + text;
          }
      } catch (err) {
          status.textContent = 'Erreur de connexion.';
      }
  });
}
                                                                           