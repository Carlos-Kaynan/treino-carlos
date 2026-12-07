# Acessar o treino pelo celular

Não é necessário criar conta, configurar banco de dados ou executar SQL. O histórico é salvo no armazenamento local do navegador que você usa para abrir o site.

## Publicar e obter um link

O arquivo guardado no computador não abre automaticamente no celular. Para ter um endereço permanente, publique os arquivos como um site estático:

1. Crie uma conta gratuita no [Cloudflare](https://dash.cloudflare.com/) e abra **Workers & Pages → Create → Pages → Direct Upload**.
2. Envie os arquivos desta pasta: `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `app-icon.svg` e `service-worker.js`.
3. Use o endereço `https://...pages.dev` que o Cloudflare fornecer para abrir o site no celular.

## Guardar na tela inicial

- **Android:** no Chrome, abra o menu e toque em **Instalar app** ou **Adicionar à tela inicial**.
- **iPhone:** no Safari, toque em **Compartilhar → Adicionar à Tela de Início**.

Depois de abrir o site uma vez com internet, a versão instalada também pode abrir offline. Os registros permanecem naquele aparelho e naquele navegador. Eles **não sincronizam** com o computador ou outro celular; limpar os dados do navegador também pode apagá-los.
