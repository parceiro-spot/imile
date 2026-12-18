# iMile Completo

Dashboard de planilha rápida para organizar entregas da iMile, acompanhado de uma extensão Chrome/Edge para capturar dados da página da iMile.

## Estrutura do repositório

Todos os arquivos ficam na raiz de propósito. Assim, a mesma pasta pode ser publicada como site estático e carregada como extensão sem compactação.

- `index.html`, `dashboard.js` e `dashboard.css`: dashboard da planilha.
- `manifest.json`, `content.js`, `content.css`, `popup.html`, `popup.css` e `popup.js`: extensão Chrome/Edge Manifest V3.
- `config.js`: configuração pública do dashboard gerada pelo ambiente do projeto.
- `.github/workflows/deploy-pages.yml`: publicação automática no GitHub Pages.

## Publicar no GitHub

1. Crie um repositório novo no GitHub.
2. Envie todos os arquivos desta pasta para a branch `main`.
3. Em **Settings > Pages**, selecione **GitHub Actions** como origem, se o GitHub ainda não tiver selecionado essa opção automaticamente.
4. Aguarde o workflow **Publicar no GitHub Pages** terminar.
5. Acesse a URL exibida em **Settings > Pages**.

Também é possível publicar manualmente: em **Settings > Pages**, escolha a branch `main` e a pasta `/ (root)`.

> O dashboard usa as configurações e APIs definidas em `config.js`. Esse arquivo contém configuração de navegador, não deve receber tokens privados ou senhas. Nunca coloque credenciais secretas em arquivos publicados no GitHub.

## Instalar a extensão

1. Abra `chrome://extensions` no Chrome ou `edge://extensions` no Edge.
2. Ative o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação**.
4. Selecione a pasta raiz deste repositório, onde está o `manifest.json`.
5. Clique no ícone da extensão e informe a URL pública do dashboard, por exemplo:
   `https://seuusuario.github.io/seu-repositorio/`

## Usar a extensão

Na página da iMile, clique em **Capturar iMile** para ler o texto visível ou copie um bloco de dados. Quando forem encontrados sinais de um registro de entrega, a extensão abrirá o dashboard com os dados preenchidos para conferência.

Os rótulos reconhecidos incluem AWB, número de referência, nome do cliente, telefone, produto, data, hora e motorista. Depois da conferência, clique em **Reconhecer dados** e **Adicionar à planilha**.

## Observações

- Os dados da planilha são salvos automaticamente no navegador.
- A extensão exige permissão para ler o conteúdo das páginas em que o botão de captura é usado.
- Para atualizar a extensão depois de alterar o código, volte à página de extensões e clique em **Recarregar**.
