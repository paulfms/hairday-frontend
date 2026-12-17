# Hair Day

**English** · [Português](./README.pt-BR.md) · [Live demo](https://paulfms.github.io/projeto-hairday-frontend/)

## About

Choose a date and an available time, enter a client name, and book a salon appointment. The daily schedule supports cancellation. On GitHub Pages, each visitor keeps a separate schedule in their browser.

## Screenshots across devices

![Hair Day · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Mobile |
| --- | --- |
| ![Hair Day · Tablet](./docs/screenshots/tablet.jpg) | ![Hair Day · Mobile](./docs/screenshots/mobile.jpg) |

## Technologies and structure

| Location | Responsibility |
| --- | --- |
| [`src/services`](./src/services) | JavaScript services load, create, and cancel appointments. The local development server exposes the schedules collection on port 3333. |
| [`src/services/browser-schedules.js`](./src/services/browser-schedules.js) | The static demo persists each slot in localStorage. Vite builds the site and Day.js handles calendar dates. |

[Original project notes and acknowledgments](https://github.com/paulfms/projeto-hairday-frontend/blob/bcfc97a148e4da0357f3dd37fcfd0d8aabed6491/README.md)

## How to test locally

Use Node.js 22.23.3 and npm. Open <http://localhost:3000>.

In one terminal, start the local API.

```sh
npm ci
npm run server
```

In a second terminal, start the interface and open the address printed by the development server.

```sh
npm run dev
```
