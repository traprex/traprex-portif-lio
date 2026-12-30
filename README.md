<div align="center">
<img src="https://raw.githubusercontent.com/traprex/traprex/main/traprex.png" alt="TrapRex Digital Studio mascot" width="145" />

# TrapRex Linux — Developer Edition

**An interactive retro desktop portfolio with a network operations simulator.**

[**Launch the live demo →**](https://traprex-linux.vercel.app/)

</div>

---

## Overview

TrapRex Linux is a browser-based portfolio inspired by retro operating systems. It brings together my professional background, projects, and skills in a desktop interface with application windows, shortcuts, and a simulated terminal.

## HelpDesk RPG

A fictional network operations center (NOC) simulator inspired by my IT support experience. Its incident engine applies business rules to incoming mock network alerts:

- Alerts are validated and routed to the appropriate queue.
- Repeated events for the same device and queue append to the active ticket instead of creating duplicates.
- Simulated OLT configuration issues follow diagnosis, correction, and validation stages.
- Simulated fiber breaks create a mock service order and dispatch it to field support.
- Ticket changes are recorded in an operation log.

Open **HelpDesk RPG** on the demo desktop and maximize its window to watch the automatic simulation. It is an educational browser demo, not connected to a production NOC or live Zabbix instance.

## Tech Stack

React · TypeScript · Vite · Phaser · ESLint

## Run locally

With Node.js and npm installed:

```bash
git clone https://github.com/traprex/traprex-portif-lio.git
cd traprex-portif-lio
npm ci
npm run dev
```

Static analysis and production build:

```bash
npm run lint
npm run build
```

## Explore the code

- [Incident processing and duplicate ticket prevention](src/applications/helpDeskRPG/services/incidentEngine.ts)
- [Fictional monitoring events](src/applications/helpDeskRPG/services/zabbixSimulator.ts)
- [Window manager](src/hooks/useWindowManager.ts)
- [Simulated terminal](src/applications/Terminal.tsx)

---

**Thomas Henrique Ferreira · [TrapRex Digital Studio](https://github.com/traprex)**
