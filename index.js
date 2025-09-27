const copyBtn = document.getElementById('copyBtn');
const hashCode = document.getElementById('hash').innerText;

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(hashCode).then(() => {
    copyBtn.textContent = 'Copiado!';
    copyBtn.disabled = true;
    setTimeout(() => {
      copyBtn.textContent = 'Copiar';
      copyBtn.disabled = false;
    }, 2000);
  }).catch(err => {
    alert('Erro ao copiar: ', err);
  });
});
