# Como rodar no Expo Go (Android)

## O que você precisa

- Um computador com Node.js LTS instalado (Node 22 recomendado) e internet.
- Um celular Android com o aplicativo **Expo Go** instalado pela Play Store.
- Celular e computador conectados à mesma rede Wi-Fi.

Este projeto usa Expo SDK 58 e JavaScript. Não precisa de Android Studio, APK, EAS Build ou Development Build. Os módulos usados para áudio, seleção de documentos, armazenamento local e barra de progresso são compatíveis com Expo Go.

## Passo a passo

1. Baixe e descompacte a pasta `music-player` no computador.
2. Abra um terminal dentro dessa pasta. Ela deve conter `package.json`, `App.js` e `como_rodar.md`.
3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor Expo:

   ```bash
   npx expo start
   ```

5. Aguarde o QR code aparecer no terminal. Abra o **Expo Go** no Android e use a opção para escanear QR code. Aponte a câmera do Expo Go para o código do terminal.
6. Quando o app abrir, toque em **Adicionar músicas**, escolha um ou mais arquivos de áudio e selecione uma faixa na biblioteca para começar a ouvir.

Mantenha o terminal e o servidor Expo em execução enquanto usa o app. Ao alterar o código, o Expo atualiza a tela automaticamente.

## Se o QR code não conectar

Confirme que o celular e o computador estão na mesma rede e que o firewall permite a conexão. Tente reiniciar o servidor limpando o cache:

```bash
npx expo start --clear
```

Se a rede local bloquear a conexão, tente o modo túnel:

```bash
npx expo start --tunnel
```

Se o Expo Go informar incompatibilidade de SDK, atualize o Expo Go pela Play Store e tente novamente. O Expo Go e o projeto precisam suportar o mesmo SDK.

## Observações

- O botão de adicionar usa o seletor nativo do Android. Não é necessário liberar acesso geral a fotos ou arquivos.
- As músicas selecionadas são copiadas para a área privada do app para continuarem disponíveis depois de fechar e abrir novamente. A cópia temporária usada na importação é liberada quando possível; durante a cópia de um áudio grande, pode ser necessário espaço livre adicional. As faixas deixam de existir se o app for desinstalado ou se os dados do app forem apagados.
- MP3, M4A, AAC e WAV são formatos recomendados. A reprodução depende também de o arquivo estar íntegro e de o Android oferecer suporte ao codec usado.
- O projeto não inclui streaming ou busca de músicas na internet; reproduz arquivos que você escolher no próprio aparelho.
