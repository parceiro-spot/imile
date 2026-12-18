(() => {
  if (window.top !== window) return;
  const button = document.createElement('button');
  button.id = 'imile-capture-button';
  button.innerHTML = '⌁ <span>Capturar iMile</span>';
  button.title = 'Capturar dados da página e enviar para a planilha';
  document.documentElement.appendChild(button);

  const toast = (message, error = false) => {
    const old = document.getElementById('imile-capture-toast');
    old?.remove();
    const node = document.createElement('div');
    node.id = 'imile-capture-toast';
    node.textContent = message;
    if (error) node.dataset.error = 'true';
    document.documentElement.appendChild(node);
    setTimeout(() => node.remove(), 3200);
  };

  const currentText = () => {
    const selected = window.getSelection()?.toString().trim();
    if (selected) return selected;
    return document.body?.innerText?.trim() || '';
  };

  const send = async (text) => {
    if (!text || text.length < 8) {
      toast('Selecione os dados ou copie o bloco da iMile primeiro.', true);
      return;
    }
    await chrome.storage.local.set({ capturedText: text, capturedAt: Date.now() });
    const config = await chrome.storage.local.get({ appUrl: '' });
    if (!config.appUrl) {
      toast('Dados capturados. Clique na extensão e configure a URL da planilha.', true);
      return;
    }
    const separator = config.appUrl.includes('?') ? '&' : '?';
    const target = `${config.appUrl}${separator}import=${encodeURIComponent(text)}`;
    const tab = await chrome.tabs?.query?.({ url: `${config.appUrl}*` }).catch(() => []);
    if (tab?.[0]?.id) {
      chrome.tabs.update(tab[0].id, { url: target, active: true });
      toast('Dados enviados para a planilha.');
    } else {
      window.open(target, '_blank', 'noopener');
      toast('Planilha aberta com os dados capturados.');
    }
  };

  button.addEventListener('click', async (event) => {
    event.preventDefault();
    event.stopPropagation();
    let text = currentText();
    if (!window.getSelection()?.toString().trim()) {
      try { text = await navigator.clipboard.readText() || text; } catch { /* usa o texto da página */ }
    }
    send(text);
  });

  document.addEventListener('copy', () => {
    const copied = window.getSelection()?.toString().trim();
    if (!copied) return;
    chrome.storage.local.set({ capturedText: copied, capturedAt: Date.now() });
    const looksLikeImile = /(awb|refer[eê]ncia|nome do cliente|telefone|nome do produto|motorista|\d{4}[./-]\d{2}[./-]\d{2})/i.test(copied);
    if (looksLikeImile) send(copied);
  }, true);
})();
