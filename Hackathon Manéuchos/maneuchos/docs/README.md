# 🧠 Manéuchos — Bem-Estar Digital

> Hackathon Manéuchos · Tema: Bem-estar digital e saúde no uso da tecnologia

## Sobre o Projeto
Plataforma de monitoramento de tempo de uso digital com foco em conscientização,
limites personalizados e sistema de recompensas.

**Modelo:** Assinatura mensal/anual (~R$ 7,00/mês)

---

## Estrutura de Pastas

```
maneuchos/
├── docs/
│   ├── README.md                      ← Este arquivo
│   ├── requisitos-funcionais.md
│   ├── requisitos-nao-funcionais.md
│   ├── regras-de-negocio.md
│   ├── casos-de-uso.md
│   └── paleta-de-cores.md
├── src/
│   ├── pages/                         ← Telas da aplicação
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── LimitsPage.jsx
│   │   ├── StatsPage.jsx
│   │   ├── FocusPage.jsx
│   │   └── RewardsPage.jsx
│   ├── components/
│   │   ├── common/                    ← Componentes globais
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Button.jsx
│   │   │   └── Notification.jsx
│   │   ├── dashboard/                 ← Painel principal
│   │   │   ├── UsageSummary.jsx
│   │   │   ├── DailyGoals.jsx
│   │   │   └── PointsBadge.jsx
│   │   ├── limits/                    ← Gerenciamento de limites
│   │   │   ├── LimitCard.jsx
│   │   │   ├── LimitForm.jsx
│   │   │   └── EditWindow.jsx
│   │   ├── stats/                     ← Estatísticas
│   │   │   ├── UsageChart.jsx
│   │   │   └── SiteList.jsx
│   │   ├── focus/                     ← Sessão de foco
│   │   │   ├── FocusTimer.jsx
│   │   │   └── BlockList.jsx
│   │   └── rewards/                   ← Sistema de pontos
│   │       ├── PointsDisplay.jsx
│   │       └── AchievementCard.jsx
│   ├── styles/
│   │   ├── variables.css              ← Design tokens / cores
│   │   ├── global.css
│   │   └── components.css
│   └── assets/icons/                  ← SVGs e ícones
└── public/
    └── index.html
```

---

## Links Rápidos
- [Requisitos Funcionais](./requisitos-funcionais.md)
- [Requisitos Não Funcionais](./requisitos-nao-funcionais.md)
- [Regras de Negócio](./regras-de-negocio.md)
- [Casos de Uso](./casos-de-uso.md)
- [Paleta de Cores](./paleta-de-cores.md)
