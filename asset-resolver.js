(function(){
  'use strict';
  const aliases=window.FISH_FARM_ASSET_ALIASES||{};
  const normalize=value=>{
    try{return decodeURI(String(value)).normalize('NFC').replace(/^\.\//,'')}
    catch(_){return String(value).normalize('NFC').replace(/^\.\//,'')}
  };
  const resolve=value=>{
    if(!value||/^(?:data:|blob:|https?:|\/\/)/i.test(value))return value;
    const clean=String(value).split(/[?#]/,1)[0];
    return aliases[normalize(clean)]||aliases[clean]||value;
  };
  const rewrite=node=>{
    if(!(node instanceof Element))return;
    const candidates=node.matches('img,image')?[node]:[];
    candidates.push(...node.querySelectorAll('img,image'));
    candidates.forEach(element=>{
      const attribute=element.localName==='image'?'href':'src';
      const current=element.getAttribute(attribute);
      const replacement=resolve(current);
      if(replacement&&replacement!==current)element.setAttribute(attribute,replacement);
    });
  };
  window.resolveFishFarmAsset=resolve;
  const imageSource=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
  if(imageSource?.get&&imageSource?.set){
    Object.defineProperty(HTMLImageElement.prototype,'src',{
      configurable:true,
      enumerable:imageSource.enumerable,
      get:imageSource.get,
      set(value){imageSource.set.call(this,resolve(value));}
    });
  }
  new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(rewrite)))
    .observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('error',event=>{
    const element=event.target;
    if(!(element instanceof Element)||!element.matches('img,image')||element.dataset.assetFallback==='1')return;
    const attribute=element.localName==='image'?'href':'src';
    const current=element.getAttribute(attribute);
    const replacement=resolve(current);
    if(replacement&&replacement!==current){
      element.dataset.assetFallback='1';
      element.setAttribute(attribute,replacement);
    }
  },true);
  if(document.body)rewrite(document.body);else document.addEventListener('DOMContentLoaded',()=>rewrite(document.body),{once:true});
})();
