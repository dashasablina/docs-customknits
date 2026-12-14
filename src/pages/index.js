import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import SweaterPreviewEmbed from '../components/SweaterPreviewEmbed';
import styles from './index.module.css';

const guides = [
  {
    title: 'Выкройка и расчёт',
    links: [
      ['Выбрать шаблон выкройки', '/pattern-work/pattern-templates-catalog'],
      ['Нарисовать выкройку с нуля', '/pattern-work/draw-and-edit-pattern'],
      ['Рассчитать схему по выкройке', '/workflows/pattern-to-knitting/calculate-from-pattern'],
    ],
  },
  {
    title: 'Схемы и узоры',
    links: [
      ['Нарисовать схему по клеткам', '/knitting-work/draw-swatch-or-chart'],
      ['Настроить узор из библиотеки', '/knitting-work/choose-or-create-pattern'],
      ['Совместить узоры в одной детали', '/knitting-work/combine-patterns-in-piece'],
    ],
  },
  {
    title: 'Вязание по схеме',
    links: [
      ['Оценить расход пряжи', '/knitting-use/estimate-yarn-usage'],
      ['Открыть инструкции по рядам', '/knitting-use/read-row-instructions'],
      ['Отмечать провязанные ряды', '/knitting-use/track-knitting-progress'],
    ],
  },
];

export default function HomePage() {
  return (
    <Layout
      title="Как работать в CustomKnits"
      description="Как построить выкройку, рассчитать петли и ряды по образцу, нарисовать схему вязания по клеткам и вязать по ней. Рассчитайте свитер по своим меркам прямо на странице."
    >
      <main className={`container ${styles.home}`}>
        <header className={styles.intro}>
          <div>
            <h1>CustomKnits — редактор для вязания</h1>
            <p>
              Рассчитайте схему вязания по выкройке и плотности своего образца
              или нарисуйте схему по клеткам на компьютере. Читать инструкции
              и отмечать провязанные ряды можно и{' '}
              <Link to="/work-with-project/use-project-on-mobile">на телефоне</Link>.
            </p>
            <p className={styles.details}>
              Для спиц и домашней вязальной машины. Работает в браузере без регистрации.
            </p>
            <div className={styles.actions}>
              <Link
                className={`button ${styles.editorButton}`}
                href="https://app.customknits.ru"
                target="customknits-editor"
                rel=""
              >
                Открыть редактор
              </Link>
              <Link className={`button ${styles.examplesButton}`} href="https://www.customknits.ru/examples">
                Готовые проекты
              </Link>
            </div>
          </div>
          <figure className={styles.example}>
            <img
              src={require('/img/sweater-calculation.webp').default}
              width="1840"
              height="800"
              alt="Двухцветный свитер и схемы переда, спинки, двух рукавов и воротника"
            />
            <figcaption>
              Сверху — четыре выкройки свитера, снизу — пять схем.
              По одной выкройке рукава редактор рассчитал две детали.
              <Link to="#quick-project-heading">Рассчитать свитер по своим меркам</Link>
            </figcaption>
          </figure>
        </header>

        <section aria-labelledby="guides-heading">
          <div className={styles.guidesHeader}>
            <h2 id="guides-heading">Что вы хотите сделать?</h2>
            <Link to="/start">Начало работы</Link>
          </div>
          <div className={styles.guides}>
            {guides.map(({ title, links }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul role="list">
                  {links.map(([label, to]) => (
                    <li key={to}>
                      <Link to={to}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.quickProject} aria-labelledby="quick-project-heading">
          <h2 id="quick-project-heading">Попробуйте рассчитать свой свитер</h2>
          <p>
            Начните со свитера с прямой проймой, как на рисунке.
            Подберите цвета и посмотрите, как изменится свитер, если укоротить его
            или удлинить рукава.
          </p>
          <p>
            Чтобы задать свои мерки, нажмите на значок сантиметровой ленты.
            Укажите рост, обхваты груди, талии и бёдер. В разделе <strong>Плотность вязания</strong>{' '}
            введите число петель и рядов в 10 см образца.
          </p>
          <p>
            Нажмите <strong>Открыть инструкцию</strong>. В редакторе вы увидите
            выкройки, схемы деталей и описание каждого ряда.
          </p>
          <SweaterPreviewEmbed />
        </section>
      </main>
    </Layout>
  );
}
