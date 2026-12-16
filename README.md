# Torres do Eclipse ♜

Jogo original de batalha de cartas e torres em tempo real para Android, iOS e Web (React Native + Expo + TypeScript). Inspirado apenas no gênero: marca, personagens, cartas e arte são próprios.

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
