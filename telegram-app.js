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
    const styles=getComputedStyle(root);
    const number=name=>parseFloat(styles.getPropertyValue(name))||0;
    const usableWidth=Math.max(1,window.innerWidth-number('--tg-safe-left')-number('--tg-safe-right'));
    const usableHeight=Math.max(1,(telegram?.viewportHeight||window.innerHeight)-number('--tg-safe-top')-number('--tg-safe-bottom'));
    root.style.setProperty('--telegram-stage-scale-x',String(usableWidth/1600));
    root.style.setProperty('--telegram-stage-scale-y',String(usableHeight/800));
  }

  function updateOrientation() {
    const portrait = window.innerHeight > window.innerWidth;
    document.body.classList.toggle('telegram-portrait', portrait);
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
  updateOrientation();
  window.addEventListener('resize', () => {
    applyViewport();
    applySafeArea();
    applyStageScale();
    updateOrientation();
  }, {passive:true});

  document.addEventListener('touchmove', event => {
    if (event.touches.length > 1) event.preventDefault();
  }, {passive:false});
})();
