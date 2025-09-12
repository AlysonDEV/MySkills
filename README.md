
# myskill

Projeto mobile desenvolvido em [React Native](https://reactnative.dev) 🚀

## Sobre o projeto

O **myskill** é um aplicativo mobile criado com o objetivo de servir como base para novos projetos em React Native. Ele já vem configurado com as principais dependências e ferramentas para desenvolvimento moderno, incluindo TypeScript, ESLint, Prettier e integração com o Metro bundler.

## Tecnologias

- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Jest](https://jestjs.io/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [react-native-safe-area-context](https://github.com/th3rdwave/react-native-safe-area-context)

## Como rodar o projeto

### Pré-requisitos

- Node.js >= 20.x
- Yarn ou npm
- Android Studio ou Xcode (para rodar emuladores/simuladores)
- [Ambiente React Native configurado](https://reactnative.dev/docs/environment-setup)

### Instalação

Clone o repositório:
```sh
git clone https://github.com/seu-usuario/myskill.git
cd myskill
```

Instale as dependências:
```sh
npm install
# ou
yarn install
```

### Rodando no Android

Inicie o Metro bundler:
```sh
npm start
# ou
yarn start
```

Em outro terminal, execute:
```sh
npm run android
# ou
yarn android
```

### Rodando no iOS

Instale as dependências do CocoaPods:
```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

Inicie o Metro bundler:
```sh
npm start
# ou
yarn start
```

Em outro terminal, execute:
```sh
npm run ios
# ou
yarn ios
```

## Scripts disponíveis

- `npm start` — Inicia o Metro bundler
- `npm run android` — Executa o app no Android
- `npm run ios` — Executa o app no iOS
- `npm run lint` — Executa o ESLint
- `npm test` — Executa os testes unitários com Jest

## Estrutura do projeto

```
myskill/
├── src/
│   ├── components/
│   └── pages/
├── __tests__/
├── android/
├── ios/
├── App.tsx
├── index.js
└── ...
```

## Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Feito com 💙 usando React Native.
