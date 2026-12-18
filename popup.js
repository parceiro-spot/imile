const appUrl = document.getElementById('appUrl');
const status = document.getElementById('status');
const say = (text, error = false) => { status.textContent = text; status.style.color = error ? '#b34f4f' : '#24865d'; };

chrome.storage.local.get({ appUrl: '' }).then(data => { appUrl.value = data.appUrl; });

document.getElementById('save').addEventListener('click', async () => {
  const value = appUrl.value.trim();
  if (!value.startsWith('http://') && !value.startsWith('https://')) return say('Informe uma URL começando com http:// ou https://.', true);
  await chrome.storage.local.set({ appUrl: value.replace(/\?import=.*$/, '') });
  say('URL salva. Agora use o botão flutuante na página da iMile.');
});

document.getElementById('send').addEventListener('click', async () => {
  const data = await chrome.storage.local.get({ appUrl: '', capturedText: '' });
  if (!data.appUrl) return say('Configure a URL primeiro.', true);
  if (!data.capturedText) return say('Nenhuma captura encontrada ainda.', true);
  const separator = data.appUrl.includes('?') ? '&' : '?';
  await chrome.tabs.create({ url: `${data.appUrl}${separator}import=${encodeURIComponent(data.capturedText)}` });
  say('Planilha aberta com a última captura.');
});
