---
id: draw-swatch-or-chart
title: "Нарисовать образец узора или схему"
description: "Как нарисовать схему вязания спицами онлайн в CustomKnits. Создайте образец, нарисуйте раппорт «шахматки» 4 × 4 из лицевых и изнаночных петель и сохраните проект."
sidebar_label: "Нарисовать образец или схему"
sidebar_position: 1
doc_type: "how-to"
product_area: "knitting"
owner: "docs"
status: "done"
last_reviewed: "2026-12-15"
---

import Link from '@docusaurus/Link';
import styles from '@site/src/pages/index.module.css';

# Нарисовать образец узора или схему

<div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--ifm-spacing-horizontal)'}}>
  <div style={{flex: '1 1 19rem'}}>
    <p>В CustomKnits можно нарисовать схему вязания спицами по клеткам.
    Размер и форму схемы вы выбираете сами. Это может быть один раппорт узора,
    часть кокетки или целая вязаная деталь сложной формы.</p>
    <p>Кистью можно рисовать петля за петлёй, а ластиком — удалять лишние петли.</p>
    <p>Откройте редактор в браузере на компьютере. Регистрация не нужна.
    На телефоне рисовать схемы пока нельзя.</p>
    <Link className={`button ${styles.editorButton}`} href="https://app.customknits.ru" target="customknits-editor" rel="">Открыть редактор</Link>
  </div>
  <svg viewBox="0 0 258 132" width="258" style={{maxWidth: '100%'}} role="img"
    aria-label="Раппорт шахматки. В левом верхнем и правом нижнем квадратах по четыре изнаночные петли, в остальных — лицевые.">
    <g fill="currentColor">
      <path opacity="0.12" d="M2 2h64v64H2z M66 66h64v64H66z"/>
      <text x="170" y="54" fontSize="14">лицевая</text>
      <text x="170" y="86" fontSize="14">изнаночная</text>
    </g>
    <g fill="none" stroke="currentColor">
      <path opacity="0.4" d="M2 2H130V130H2Z M34 2V130 M66 2V130 M98 2V130 M2 34H130 M2 66H130 M2 98H130"/>
      <g strokeWidth="2.5" strokeLinecap="round">
        <path d="M82 11v14 M114 11v14 M82 43v14 M114 43v14 M18 75v14 M50 75v14 M18 107v14 M50 107v14 M152 42v14"/>
        <path d="M11 18h14 M43 18h14 M11 50h14 M43 50h14 M75 82h14 M107 82h14 M75 114h14 M107 114h14 M145 81h14"/>
      </g>
    </g>
  </svg>
</div>

## Создать образец {#создать-пустую-схему}

Рисовать кистью целую деталь не всегда удобно, и это может занять много времени.
Поэтому начнём с небольшого раппорта «шахматки» из лицевых и изнаночных петель —
**4 петли × 4 ряда**.

- **При первом входе** редактор предложит пройти обучение. Нажмите
  **Не нужно, я разберусь**, затем **Начать с вязаных деталей**.
- **В открытом проекте** нажмите **+** рядом с заголовком **Вязаные детали** на левой панели.

В окне **Создать вязание** выберите **Образец**.

<img
  src={require('/img/knitting/swatch/choose-swatch.png').default}
  srcSet={require('/img/knitting/swatch/choose-swatch.png').default + " 2x"}
  width={437} height={188} style={{maxWidth: '100%'}} loading="lazy"
  alt="В окне «Создать вязание» выберите «Образец» со значком прямоугольника"
/>

В окне **Размер образца** укажите ширину своего узора в петлях и высоту в рядах.
Если пока не знаете точный размер раппорта, задайте ширину и высоту с запасом.
Позже можно [добавить или удалить ряды и столбцы](select-stitches.md#управлять-сеткой).

Для «шахматки» введите **4** в оба поля.
Оставьте ввод в сантиметрах выключенным и нажмите **Создать образец**.

<img
  src={require('/img/knitting/swatch/swatch-size.png').default}
  srcSet={require('/img/knitting/swatch/swatch-size.png').default + " 2x"}
  width={398} height={221} style={{maxWidth: '100%'}} loading="lazy"
  alt="Размер образца для шахматки. Ширина и высота по 4, ввод в сантиметрах выключен"
/>

В нашем примере на доске появятся 16 лицевых петель. Чтобы рассмотреть их крупнее,
нажмите **+** рядом с процентом масштаба в правом нижнем углу.

## Нарисовать раппорт кистью {#рисовать-и-стирать-петли}

1. Выберите **Кисть** на верхней панели. Сдвиньте ползунок размера до упора
   влево, чтобы менять по одной петле.

   <img
     src={require('/img/knitting/swatch/brush-tool.png').default}
     srcSet={require('/img/knitting/swatch/brush-tool.png').default + " 2x"}
     width={414} height={73} style={{maxWidth: '100%'}} loading="lazy"
     alt="Выбрана обычная кисть. Ползунок размера в крайнем левом положении"
   />

2. На нижней панели выберите **изнаночную** петлю. Её обозначает
   горизонтальная черта, второй символ слева.

   <img
     src={require('/img/knitting/swatch/purl-tool.png').default}
     srcSet={require('/img/knitting/swatch/purl-tool.png').default + " 2x"}
     width={310} height={91} style={{maxWidth: '100%'}} loading="lazy"
     alt="Горизонтальная черта с подсказкой «изнаночная» рядом с вертикальной чертой лицевой петли"
   />

3. Нажмите по очереди на четыре клетки в левом верхнем квадрате 2 × 2.
   Затем так же закрасьте правый нижний квадрат 2 × 2.

   <img
     src={require('/img/knitting/swatch/swatch-checker.png').default}
     srcSet={require('/img/knitting/swatch/swatch-checker.png').default + " 2x"}
     width={366} height={235} style={{maxWidth: '100%'}} loading="lazy"
     alt="Готовая шахматка на доске. В рядах 4 и 3 изнаночные слева, в рядах 2 и 1 — справа"
   />

**Проверьте рисунок.** В двух верхних рядах горизонтальные черты должны
быть слева, в двух нижних — справа. Чтобы исправить ошибку, выберите
лицевую петлю (вертикальную черту) и нажмите на нужную клетку.

<span id="выделять-и-брать-значения-пипеткой" />
<span id="действия-над-выделением" />
<span id="управлять-сеткой" />

Чтобы рисовать только на части схемы, [выделите нужные петли](select-stitches.md).

## Сохранить проект

Откройте **Главное меню** в левом верхнем углу и нажмите **Сохранить проект**.
Позже вы сможете [открыть файл проекта](../work-with-project/open-project.md) `.cknit` и продолжить рисовать.

<img
  src={require('/img/knitting/swatch/save-swatch.png').default}
  srcSet={require('/img/knitting/swatch/save-swatch.png').default + " 2x"}
  width={263} height={220} style={{maxWidth: '100%'}} loading="lazy"
  alt="Команда «Сохранить проект» со значком дискеты в главном меню"
/>

## Как ещё создать узор

«Шахматку» мы нарисовали прямо на схеме, петля за петлёй. Есть и другие способы создать узор.

- [Выбрать узор и настроить его параметры в библиотеке](choose-or-create-pattern.md#выбрать-готовый-узор).
- [Нарисовать жаккард по клеткам](add-color-pattern.md#нарисовать-цветной-узор-по-клеткам) и посмотреть, как повторяется рисунок.
- [Собрать составной узор](choose-or-create-pattern.md#создать-свой-узор) из каймы, фона и центрального мотива.
- [Создать рисунок в генераторе](choose-or-create-pattern.md#создать-свой-узор), например полосы или градиент.
- [Перенести рисунок или фотографию на схему](add-color-pattern.md#сделать-цветной-фрагмент-из-изображения-или-графики).

<Link className={`button ${styles.editorButton}`} href="https://app.customknits.ru" target="customknits-editor" rel="">Открыть редактор</Link>
