import React, { useEffect, useRef, useState } from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

function loadAsset(element) {
  return new Promise((resolve, reject) => {
    element.addEventListener('load', resolve, { once: true });
    element.addEventListener('error', reject, { once: true });
    document.head.append(element);
  });
}

export default function SweaterPreviewEmbed() {
  const { siteConfig } = useDocusaurusContext();
  const editorOrigin = siteConfig.customFields.sweaterWidgetOrigin;
  const containerRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    const container = containerRef.current;
    const widgetUrl = `${editorOrigin}/embed/sweater-color-block`;
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = `${widgetUrl}.css`;
    const script = document.createElement('script');
    script.src = `${widgetUrl}.js`;
    script.async = true;
    let active = true;
    let widget;

    Promise.all([
      loadAsset(stylesheet),
      window.CustomKnits?.mountSweaterColorBlock ? undefined : loadAsset(script),
    ])
      .then(() => {
        if (!active) return;
        widget = window.CustomKnits.mountSweaterColorBlock(container, {
          lang: 'ru',
          editorOrigin,
        });
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
      widget?.unmount();
      script.remove();
      stylesheet.remove();
    };
  }, [editorOrigin]);

  return (
    <>
      {status === 'loading' && <p role="status">Загружаем конструктор свитера…</p>}
      {status === 'error' && (
        <p role="status">
          Конструктор свитера пока недоступен.{' '}
          <Link href="https://www.customknits.ru/examples">Откройте готовый проект из каталога</Link>.
        </p>
      )}
      <div ref={containerRef} />
    </>
  );
}
