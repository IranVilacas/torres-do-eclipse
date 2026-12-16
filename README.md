# Torres do Eclipse ♜

Jogo original de batalha de cartas e torres em tempo real para Android, iOS e Web (React Native + Expo + TypeScript). Inspirado apenas no gênero: marca, personagens, cartas e arte são próprios.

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
