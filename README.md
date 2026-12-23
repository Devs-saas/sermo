# ![SERMO](./public/images/preview.png)

Senha &amp; Termo!

Uma versão que mistura Termo com Senha, onde o jogador não vê quais letras estão corretas, apenas as quantidades de acertos.

[Clique aqui para acessar o beta em produção](https://sermo-beta.vercel.app)

![anime surpreso](https://media.tenor.com/E4b9ghK-blwAAAAj/okaminc.gif)

---

## 🧠 Conceito

Diferente do Termo tradicional, aqui o jogador recebe apenas:

- 🟢 Quantidade de letras na posição correta  
- 🟡 Quantidade de letras presentes em posição errada  
- 🔴 Quantidade de letras ausentes  

Isso transforma o jogo em um desafio mais lógico e dedutivo.

---

## 🚀 Stack

- ⚡ Vite
- ⚛ React
- 🟦 TypeScript
- 🍞 Bun
- 💾 LocalStorage (persistência diária)
- 🎨 TailwindCSS

---

## 📅 Sistema Diário

A palavra é determinística por data

O progresso é salvo no localStorage

Não é possível jogar novamente no mesmo dia

Um novo jogo começa automaticamente no dia seguinte

---

## 🎮 Como Rodar

#### Instalar dependencias
```bash
bun install
```

#### Rodar em desenvolvimento
```bash
bun run dev
```

#### Build
```bash
bun run build
```

--- 

## 📋 Testes

#### O projeto utiliza:
- Vitest, para as regras do jogo
- Playwright, para usar o site no navegador como um jogador, em tela de computador e de celular

#### Para rodar:

```bash
bun run test
```

#### Para rodar os testes do site no navegador:

```bash
bunx playwright install chromium # só na primeira vez
bun run test:e2e
```

#### Documentação, lint, tipos e testes de uma vez:

```bash
bun run check
```

Tudo isso roda no GitHub Actions a cada pull request e a cada mudança na `main`.

## 💚 Obrigado

![anime palmeiras](https://i.pinimg.com/474x/c3/a9/23/c3a92302f8e7bc2215774ceb558e2ab7.jpg)