# Hair Day

[English](./README.md) · **Português** · [Demonstração](https://paulfms.github.io/projeto-hairday-frontend/)

## Sobre

Escolha a data e um horário disponível, informe o nome do cliente e marque um atendimento. A agenda do dia permite cancelamentos. No GitHub Pages, cada visitante tem uma agenda própria no navegador.

## Capturas em diferentes dispositivos

![Hair Day · Desktop](./docs/screenshots/desktop.jpg)

| Tablet | Celular |
| --- | --- |
| ![Hair Day · Tablet](./docs/screenshots/tablet.jpg) | ![Hair Day · Celular](./docs/screenshots/mobile.jpg) |

## Tecnologias e estrutura

| Local | Responsabilidade |
| --- | --- |
| [`src/services`](./src/services) | Os serviços JavaScript consultam, criam e cancelam horários. O servidor de desenvolvimento expõe os agendamentos na porta 3333. |
| [`src/services/browser-schedules.js`](./src/services/browser-schedules.js) | A demonstração estática persiste cada horário em localStorage. O Vite gera o site e o Day.js trata as datas. |

[Notas e agradecimentos originais do projeto](https://github.com/paulfms/projeto-hairday-frontend/blob/bcfc97a148e4da0357f3dd37fcfd0d8aabed6491/README.md)

## Como testar localmente

Use Node.js 22.23.3 e npm. Abra <http://localhost:3000>.

Em um terminal, inicie a API local.

```sh
npm ci
npm run server
```

Em outro terminal, inicie a interface e abra o endereço indicado pelo servidor de desenvolvimento.

```sh
npm run dev
```
