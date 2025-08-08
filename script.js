document.getElementById('btnCopy').addEventListener('click', async () => {
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    alert('Link copiado!');
  } catch {
    // fallback simples
    const t = document.createElement('textarea');
    t.value = url; document.body.appendChild(t); t.select();
    document.execCommand('copy'); document.body.removeChild(t);
    alert('Link copiado!');
  }
});
