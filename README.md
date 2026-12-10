# OLY

Aplicativo mobile de classificados feito com React Native (Expo) e API em Node.js (Express).

## Pré-requisitos (máquina sem nada instalado)

1. Instale o **Node.js (LTS)** (já inclui o `npm`).
2. Instale o **Git** (se for clonar o repositório).
3. Para rodar no **emulador Android**, instale o **Android Studio**, abra o **Device Manager** e crie/inicie um emulador Android.

---

## 1. Subir o Backend (API)

Abra um terminal na pasta `api`:

```bash
cd api
npm install
npm start
```

A API vai rodar em `http://localhost:3000`. Deixe esse terminal aberto.

---

## 2. Configurar o endereço da API

Abra o arquivo `app/contextos/AnunciosContexto.js` e confira a linha `API_URL`:

- **Para Emulador Android:**
  ```js
  export const API_URL = 'http://10.0.2.2:3000';
  ```
- **Para Navegador (Web):**
  ```js
  export const API_URL = 'http://localhost:3000';
  ```

---

## 3. Subir o Frontend (App)

Abra um **segundo terminal** na pasta `app` e instale as dependências:

```bash
cd app
npm install
```

### Rodar no Emulador Android

Com o emulador Android já aberto no Android Studio, rode:

```bash
npm run android
```

*(Ou rode `npm start` e pressione `a` no terminal.)*

### Rodar na Web (Navegador)

Troque `API_URL` para `http://localhost:3000` (passo 2) e rode:

```bash
npm run web
```

*(Ou rode `npm start` e pressione `w` no terminal, depois acesse `http://localhost:8081`.)*
