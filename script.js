// 1. Seleciona o formulário e o botão
const btn = document.getElementById('button-send');
const form = document.getElementById('contact-form');

form.addEventListener('submit', function(event) {
   event.preventDefault(); // Impede a página de recarregar

   btn.innerText = 'Sending...';

   const serviceID = 'service_s70oluu'; // Seu novo Service ID do print
   const templateID = 'template_zb76m1f'; // Pegue na aba "Email Templates"

   // Envia os dados do formulário
   emailjs.sendForm(serviceID, templateID, this)
    .then(() => {
      btn.innerText = 'Subscribe';
      alert('Sucesso! Verifique seu e-mail.');
      form.reset(); // Limpa o campo após enviar
    }, (err) => {
      btn.innerText = 'Subscribe';
      alert('Erro: ' + JSON.stringify(err));
    });
});
