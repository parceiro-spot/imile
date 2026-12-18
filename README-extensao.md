# iMile Captura Rápida

Extensão Chrome/Edge Manifest V3 para capturar dados da página da iMile e enviar para o dashboard publicado no GitHub Pages.

## Instalação local

1. Baixe ou clone este repositório.
2. Abra `chrome://extensions` ou `edge://extensions`.
3. Ative o **Modo do desenvolvedor**.
4. Clique em **Carregar sem compactação**.
5. Selecione a pasta raiz do projeto, que contém o arquivo `manifest.json`.
6. Clique no ícone da extensão e informe a URL do dashboard, como `https://seuusuario.github.io/seu-repositorio/`.

## Uso

Na página da iMile, clique no botão flutuante **Capturar iMile**. A extensão lê o texto visível da página ou o trecho selecionado e encaminha os dados para o dashboard. Também é possível copiar um bloco de texto: quando ele contiver rótulos reconhecidos, a captura será encaminhada automaticamente.

Os rótulos reconhecidos incluem AWB, Número de Referência, Nome do cliente, Telefone do cliente, Nome do Produto, data, hora e Motorista.

No dashboard, confira os campos, clique em **Reconhecer dados** e depois em **Adicionar à planilha**.
