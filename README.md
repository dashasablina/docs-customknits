CustomKnits Docs

Source code for the CustomKnits documentation website (https://docs.customknits.ru
).
Built with Docusaurus.

Install
npm install

Develop
npm start


Runs a local dev server with live reload.

### Локальный конструктор свитера

В репозитории редактора соберите редактор и виджеты, затем запустите предпросмотр
на фиксированном порту.

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 4175 --strictPort
```

Запустите документацию с тем же адресом редактора, который используется для сайта.

```bash
NEXT_PUBLIC_SWEATER_WIDGET_ORIGIN=http://127.0.0.1:4175 npm start
```

Виджет на главной странице документации загрузит CSS и JS с этого адреса и будет
открывать на нём инструкцию в редакторе. Если переменная не задана,
используется общий с сайтом адрес `NEXT_PUBLIC_HAT_WIDGET_ORIGIN`, а по умолчанию
— `https://app.customknits.ru`. Если редактор уже собран, для обновления
только виджета запустите `npm run build:widget:sweater-color-block` в репозитории редактора.

Build
npm run build

Deploy

Deployment is automated via GitHub Actions (published to gh-pages).
Manual deploy:

GIT_USER=<your-username> npm run deploy
