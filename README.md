# Torres do Eclipse ♜

Jogo original de batalha de cartas e torres em tempo real para Android, iOS e Web (React Native + Expo + TypeScript). Inspirado apenas no gênero: marca, personagens, cartas e arte são próprios.

## Nova direção de arte realista (v1.4) — visual refeito do zero
- **Arte medieval realista original gerada para o jogo** (sem marca/personagens/assets de terceiros): arena renderizada com rio, pontes de madeira, muralhas de pedra, tochas e grama texturizada (`assets/arena.jpg`).
- **Personagens 3D-like com fundo transparente** (`assets/sprites/`): cavaleiro de armadura/capa, mago, arqueira, dragão, lobo, esqueleto, curandeira, imperatriz, torre de cristal, forja, balista e meteoro — sombra de contato, anel do time, inimigo espelhado, unidades grandes maiores e profundidade pseudo-3D (menores no topo).
- **Castelos realistas** azul/vermelho (Rei e torres laterais) com pedra/telhado/bandeiras, fumaça ao tomar dano, Rei dormindo até ser provocado e escombros ao cair.
- **Menu** com banner da arena e heróis; ícone/splash novos com o castelo azul.
- **Performance**: sprites otimizados (~2,6 MB no total), arena JPG leve, fundo memoizado, efeitos limitados, tick de 50ms. Mecânicas, 43 cartas e online preservados.

## Visual e gameplay (v1.3)
- **Personagens medievais originais desenhados em código**: cavaleiros de elmo/pluma/escudo/espada, magos de chapéu/cajado, arqueiros de capuz/arco, dragões alados que batem as asas, feras, mortos-vivos, curandeiros e construções de pedra.
- **Castelos** com torres laterais, telhados, bandeiras tremulando, portão, ameias e Rei que dorme até ser provocado; torre destruída vira escombros com explosão e tremor de tela.
- **Arena detalhada**: tabuleiro xadrez, rio animado, pontes de pedra/madeira, árvores, metades tingidas por time e zona de invocação destacada.
- **Efeitos**: projéteis arqueados, anéis de invocação/feitiço, partículas de impacto/morte, números de dano/cura flutuantes, emotes em balão.
- **Interface**: HUD com coroas dos dois lados, cronômetro com x2 de elixir, cartas com arte do personagem/raridade/nível/custo, carta selecionada levanta com brilho, prévia fantasma com raio do feitiço, elixir segmentado em 10 células.
- **Regras profundas**: prorrogação de 60s com morte súbita em empate, zona de invocação avança na lane da torre derrubada, Rei só atira após ser provocado.

## Como jogar
- Partidas de 3 minutos contra IA, arena vertical com rio e duas pontes.
- Elixir regenera (dobro no último minuto). Selecione uma carta da mão de 4 e toque na sua metade da arena para invocar.
- Destrua as torres laterais e a Torre do Rei inimiga. Mais coroas vence; derrubar o Rei encerra na hora.
- **43 cartas próprias** (9 Comuns, 14 Raras, 12 Épicas, 8 Lendárias): tropas, feitiços e construções com dano em área, cura, escudo, lentidão, atordoamento, veneno, invocação, renascimento, geração de elixir, voo sobre o rio e aríete anti-torre.
- **Coleção completa** com busca e filtros por raridade/tipo, custo médio do deck e deck editável de 8 cartas com rotação de mão.
- Progressão salva: troféus, **6 arenas temáticas**, nível, moedas/gemas, baús, sequência de vitórias, coroas, deck editável de 8 cartas, emotes e upgrade de cartas.
- **Online com amigo** por código de sala via Supabase Realtime (preparado; ver `docs/online.md` — sem servidor configurado, roda offline contra IA).

## Rodar
```bash
npm install
npm start        # Expo Go (Android/iOS)
npm run web
npm test
npm run typecheck
```

## Builds
- APK direto: workflow **Android Preview APK** publica Release com `.apk` instalável.
- Lojas: `npm run build:store:android` (AAB) e `npm run build:store:ios`, após contas Play Console/Apple Developer ativas.

---
<!-- marca-iran-vilacas -->
### ✦ Marca do autor

<p align="center"><img src="https://raw.githubusercontent.com/IranVilacas/IranVilacas/main/assets/marca-iran.jpg" alt="Marca de Iran Vilacas" width="420"></p>

**Iran Vilacas** — Analista de Desenvolvimento Jr. | Sistemas de Informação  
[GitHub](https://github.com/IranVilacas) · [LinkedIn](https://www.linkedin.com/in/iran-vilacas-0ba99320a/) · Rio das Ostras/RJ, Brasil

> Construído com curiosidade, código e persistência. — **Iran Vilacas**
