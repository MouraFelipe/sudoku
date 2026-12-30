# Sudoku

Sudoku clássico 9×9 com o jogo inteiro em um arquivo HTML. Funciona offline, em português do Brasil, sem bibliotecas.

Abra o [`index.html`](./index.html) direto no navegador.

## Como instalar no celular

Precisa do GitHub Pages ligado (Settings → Pages → `main` e `/(root)`).

1. Abra https://mourafelipe.github.io/sudoku/ no celular.
2. No Android (Chrome): menu ⋮ → **Adicionar à tela inicial** → **Instalar**.
3. No iPhone (Safari): Compartilhar → **Adicionar à Tela de Início**.

Depois da primeira visita, o jogo abre sem internet. Com internet, ele busca sozinho a versão mais nova.

## Arquivos

- `index.html`: o jogo inteiro. Também funciona sozinho, aberto direto no navegador.
- `manifest.webmanifest` e `icons/`: nome e ícone do app instalado.
- `sw.js`: guarda o jogo no aparelho para jogar offline.

## O que tem

- Puzzles novos, cada um com uma única solução.
- Níveis pela técnica necessária: Fácil, Médio, Difícil, Expert, Mestre e Extremo.
- Até o Mestre, tudo sai pelas técnicas do jogo. O Extremo passa delas: começa com só 18 a 20 números e sempre tem uma única solução.
- Lápis, desfazer, apagar e dica.
- Erros em vermelho, cronômetro com pausa, tema claro, escuro ou automático.
- Partida com dica não conta para o recorde.
- Estatísticas: partidas concluídas, tempo médio, dias seguidos e últimas partidas.
- A partida e o recorde de cada nível ficam salvos no aparelho.
