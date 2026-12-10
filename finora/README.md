# Finora (30 экран)

Қою: бұл `finora/` папкасын FinWise репозиторийінің түбіне (client/, server/ жанына) салыңыз.

## Іске қосу
```bash
cd finora
npm install
npx expo start --android
```
(expo-local-authentication, expo-image-picker және @types/react енді package.json ішінде бар.)

Қосымша: түбірдегі package.json "workspaces" тізіміне "finora" қоссаңыз, тәуелділіктер ортақ болады.

## Құрылым
App.tsx, index.ts — кіру нүктесі
src/navigation — RootNavigator, NavTypes, TabNav
src/context — AppContext
src/screens — launch, auth, home, transactions, budget, savings, debts, recurring, statistics, tools, profile
src/components, services, utils, data, theme, types
