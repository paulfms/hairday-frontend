
![hairday-gif](https://github.com/paulfms/projeto-hairday-frontend/assets/15272145/7d8b52d9-a740-4138-afdb-62f4166c0f8a)

<h1 align="center"> Hair Day ✂️ </h1>
<p align="center"> Criado no dia 20/06/2024 </p>

[Abrir a demonstração no GitHub Pages](https://paulfms.github.io/projeto-hairday-frontend/)

Na demonstração, os agendamentos ficam salvos no navegador de cada visitante. O GitHub Actions publica o site a cada alteração na `main` usando `npm run build -- --mode pages`.

## ☀️ Sobre
O Projeto Hair Day do <b>MBA Fullstack Rocketseat</b>, tem como objetivo aplicar os conhecimentos avançados de Javascript aprendidos em aulas de forma prática.

Nesse projeto foi implementado a funcionalidade de Adicionar um novo agendamento a partir de um horário disponível de acordo com o período da Manhã, Tarde e Noite. 
O projeto segue os conceitos de:

- Funções
- Objetos
- createElement
- querySelector
- getElementById
- addEventListener
- preventDefault
- classList
- setAttribute
- textContent
- innerHTML
- append
- Regexr
- Replace
- Try Catch

## 🔔 Ferramentas e Pacotes instalados
O Vite serve a página em desenvolvimento e gera os arquivos estáticos em `dist/`. O Day.js cuida das datas e o JSON Server disponibiliza a API local de agendamentos.

## 🌩️ Como startar a aplicação?
Precisará ter o Node.js 22.23.3 LTS (versão definida em `.nvmrc`), o npm 10.9.9 que acompanha essa versão, o git e um editor de código que recomendo o Visual Studio Code (VScode).

📢 OBS: É importante que o git esteja configurado na máquina local antes de ser clonado via SSH.

1. No terminal faça o clone do projeto na pasta desejada com o comando: `git clone git@github.com:paulfms/projeto-hairday-frontend.git`
2. Após isso abra o projeto no VSCode. Se usar nvm, execute `nvm install` e `nvm use` na raiz.
3. Instale as dependências com `npm ci`, preservando as versões corrigidas do `package-lock.json`.
4. Para iniciar o Server no VScode digite o comando no terminal `npm run server`
5. Ainda no VScode adicione um novo terminal sem fechar o anterior e inicie o frontend com o comando `npm run dev`

Para validar o frontend, execute `npm run build` e `npm audit`. O diretório `backend/` tem um segundo arquivo de dependências; valide-o separadamente com `npm --prefix backend ci` e `npm --prefix backend audit`. O build do frontend deve ser executado na raiz.

## 🎉 Reconhecimento

Rocketseat e Sirius,

Agradeço todo o cuidado que a <b> Rocketseat </b> tem em oferecer o melhor do aprendizado no desenvolvimento web e também muito obrigado ao instrutor e orientador <b> Rodrigo Gonçalves </b> por esse último módulo em Javascript Avançado com conteúdos ricos em conceitos e didática fantástica.
