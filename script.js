if (location.protocol === 'file:') {
  const enviar = document.querySelector('form button')
  enviar.disabled = true
  enviar.textContent = 'Envio disponível após publicação no Netlify'
}
