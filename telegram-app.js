(() => {
  'use strict';

  const telegram = window.Telegram?.WebApp;
  const root = document.documentElement;

  function applyViewport() {
    const viewportHeight = telegram?.viewportHeight || window.innerHeight;
    const stableHeight = telegram?.viewportStableHeight || viewportHeight;
    root.style.setProperty('--tg-viewport-height', `${viewportHeight}px`);
    root.style.setProperty('--tg-viewport-stable-height', `${stableHeight}px`);
  }

  function applySafeArea() {
    const safe = telegram?.safeAreaInset || {};
    const content = telegram?.contentSafeAreaInset || {};
    root.style.setProperty('--tg-safe-top', `${Math.max(safe.top || 0, content.top || 0)}px`);
    root.style.setProperty('--tg-safe-right', `${Math.max(safe.right || 0, content.right || 0)}px`);
    root.style.setProperty('--tg-safe-bottom', `${Math.max(safe.bottom || 0, content.bottom || 0)}px`);
    root.style.setProperty('--tg-safe-left', `${Math.max(safe.left || 0, content.left || 0)}px`);
  }

  function applyStageScale() {
    const viewportWidth=Math.max(1,window.innerWidth);
    const viewportHeight=Math.max(1,telegram?.viewportHeight||window.innerHeight);
    const stageScale=Math.min(viewportWidth/1600,viewportHeight/800);
    const stageWidth=Math.max(1600,viewportWidth/stageScale);
    const stageHeight=Math.max(800,viewportHeight/stageScale);
    root.style.setProperty('--telegram-stage-scale',String(stageScale));
    root.style.setProperty('--telegram-stage-width',`${stageWidth}px`);
    root.style.setProperty('--telegram-stage-height',`${stageHeight}px`);
    root.style.setProperty('--telegram-field-fit',String(1600/stageWidth));
    const dialogScale=Math.min(1,viewportHeight*.94/720,viewportWidth*.94/970);
    root.style.setProperty('--tg-dialog-scale',String(dialogScale));
  }

  if (telegram) {
    document.body.classList.add('telegram-mini-app');
    telegram.ready();
    telegram.expand();
    try { telegram.disableVerticalSwipes(); } catch {}
    try { telegram.setHeaderColor('#079dcc'); } catch {}
    try { telegram.setBackgroundColor('#58c3dc'); } catch {}
    const refreshLayout=()=>{applyViewport();applySafeArea();applyStageScale();};
    telegram.onEvent('viewportChanged', refreshLayout);
    telegram.onEvent('safeAreaChanged', refreshLayout);
    telegram.onEvent('contentSafeAreaChanged', refreshLayout);
  }

  applyViewport();
  applySafeArea();
  applyStageScale();
  window.addEventListener('resize', () => {
    applyViewport();
    applySafeArea();
    applyStageScale();
  }, {passive:true});

  document.addEventListener('touchmove', event => {
    if (event.touches.length > 1) event.preventDefault();
  }, {passive:false});
})();
