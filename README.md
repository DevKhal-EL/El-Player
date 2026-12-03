# El-Player — player de músicas locais

![image.png](./assets/image.png)

Projeto acadêmico do no curso Técnico em Desenvolvimento de Sistemas, com o objetivo de praticar conceitos de componentização, design e uso de frameworks de front-end. O projeto é um Aplicativo Android de reprodução de músicas importadas pelo seletor nativo do aparelho. Foi criado com React Native, Expo e JavaScript e usa apenas recursos compatíveis com Expo Go.

## Funcionalidades

- Importa vários arquivos de áudio pelo seletor de documentos do Android.
- Copia cada música para o diretório permanente privado do aplicativo; a biblioteca guarda metadados localmente com AsyncStorage.
- Reproduz e pausa músicas reais, permite avançar e voltar, avança automaticamente ao fim de uma faixa e oferece busca pela barra de progresso.
- Não solicita acesso amplo ao armazenamento, não usa internet para encontrar músicas, não tem streaming, login nem banco de dados.

## Organização

- `App.js`: estado da biblioteca, seleção de faixa e coordenação dos controles do player.
- `src/screens/LibraryScreen.js` e `src/screens/PlayerScreen.js`: biblioteca e tela de reprodução.
- `src/components/`: linha de música, mini player e progresso.
- `src/services/musicStorage.js`: importação, cópia persistente e leitura/gravação dos metadados.
- `src/utils/formatTime.js`: exibição de duração.
- `como_rodar.md`: instruções para iniciar no computador e abrir no Expo Go do Android.

As versões de `expo-audio`, `expo-document-picker`, `expo-file-system`, AsyncStorage e do controle deslizante foram instaladas com `npx expo install` para corresponder ao Expo SDK 58 usado no projeto. A documentação oficial consultada confirma suporte a Expo Go para esses módulos: [Audio](https://docs.expo.dev/versions/v58.0.0/sdk/audio/), [DocumentPicker](https://docs.expo.dev/versions/v58.0.0/sdk/document-picker/), [FileSystem](https://docs.expo.dev/versions/v58.0.0/sdk/filesystem/), [AsyncStorage](https://docs.expo.dev/versions/v58.0.0/sdk/async-storage/) e [Slider](https://docs.expo.dev/versions/v58.0.0/sdk/slider/).

## Limitações importantes

- A seleção é feita pelo seletor do sistema; o app não varre sozinho todas as pastas do telefone.
- O Android e o codec do próprio arquivo determinam quais formatos podem tocar. MP3, M4A, AAC e WAV são boas opções; arquivos incompatíveis ou corrompidos exibem uma mensagem.
- As cópias de áudio ocupam o armazenamento privado do app. Desinstalar o aplicativo remove esses arquivos.
- O projeto foi preparado e validado por compilação do bundle neste ambiente; a reprodução final precisa ser conferida em um Android com Expo Go e arquivos locais reais.
