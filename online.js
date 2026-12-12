(() => {
  'use strict';

  const API_URL='https://tusrrizjfzbwmdyuwosv.supabase.co/functions/v1/game-api';
  const SAVE_KEY='fish-farmer-reference-v1';
  const PROFILE_KEY='fish-farmer-telegram-profile-v1';
  const REQUEST_TIMEOUT=8000;
  const SAVE_DELAY=900;
  const telegram=window.Telegram?.WebApp;
  const initData=telegram?.initData||'';
  const telegramUser=initData?telegram?.initDataUnsafe?.user||null:null;
  const playerId=telegramUser?.id?String(telegramUser.id):null;
  const saveKey=playerId?`${SAVE_KEY}:telegram:${playerId}`:`${SAVE_KEY}:browser`;
  let saveTimer=null;
  let pendingFarmState=null;
  let onlineProfile=null;
  let saving=false;
  let saveFailures=0;
  let sessionRejected=false;
  let flushRequested=false;

  async function call(action,payload={},keepalive=false){
    if(!initData)throw new Error('Откройте игру через Telegram');
    const body=JSON.stringify({action,...payload});
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),REQUEST_TIMEOUT);
    try{
      const response=await fetch(API_URL,{
        method:'POST',
        headers:{'Content-Type':'application/json','x-telegram-init-data':initData},
        signal:controller.signal,
        keepalive:keepalive&&new Blob([body]).size<60*1024,
        body
      });
      if(!response.ok){
        const error=new Error('Сетевая ошибка');
        error.status=response.status;
        throw error;
      }
      return await response.json();
    }finally{
      clearTimeout(timeout);
    }
  }

  function readLocal(key){
    try{return JSON.parse(localStorage.getItem(key))||null}catch{return null}
  }

  function localFarm(){
    const farm=readLocal(saveKey);
    if(farm)return farm;
    const legacyPlayer=readLocal(PROFILE_KEY);
    const legacyId=legacyPlayer?.telegram_id?String(legacyPlayer.telegram_id):null;
    // The old key was shared by guests and all Telegram accounts.
    if(playerId!==legacyId||(initData&&!playerId))return {};
    return readLocal(SAVE_KEY)||{};
  }

  const ready=(async()=>{
    if(!playerId)return null;
    try{
      const result=await call('bootstrap',{farmState:localFarm()});
      const player=result.player||null;
      if(String(player?.telegram_id)!==playerId)throw new Error('Профиль не подтверждён');
      onlineProfile=player;
      return player;
    }catch(error){
      console.error('Не удалось подключить онлайн-профиль',error);
      return null;
    }
  })();

  async function flushSave(){
    clearTimeout(saveTimer);
    if(!pendingFarmState||sessionRejected)return;
    if(saving){
      flushRequested=true;
      return;
    }
    const snapshot=pendingFarmState;
    pendingFarmState=null;
    flushRequested=false;
    saving=true;
    let retryDelay=0;
    try{
      await call('save',{farmState:JSON.parse(snapshot)},true);
      saveFailures=0;
    }catch(error){
      pendingFarmState??=snapshot;
      sessionRejected=error.status===401||error.status===403;
      saveFailures++;
      if(saveFailures===1||sessionRejected){
        const message=sessionRejected?'Сеанс Telegram закончился. Чтобы восстановить синхронизацию, откройте игру заново.':'Пока не удалось отправить сохранение в Telegram. Копия прогресса хранится в этом браузере.';
        window.dispatchEvent(new CustomEvent('fishfarm:sync-error',{detail:message}));
      }
      if(saveFailures<=2)retryDelay=saveFailures*2000;
    }finally{
      saving=false;
      if(pendingFarmState&&!sessionRejected){
        clearTimeout(saveTimer);
        if(retryDelay)saveTimer=setTimeout(flushSave,retryDelay);
        else if(saveFailures===0)saveTimer=setTimeout(flushSave,flushRequested?0:SAVE_DELAY);
      }
    }
  }

  function scheduleSave(snapshot){
    if(!onlineProfile||sessionRejected)return;
    pendingFarmState=snapshot;
    clearTimeout(saveTimer);
    saveTimer=setTimeout(flushSave,SAVE_DELAY);
  }

  window.FishFarmerOnline={
    ready,
    telegramUser,
    get profile(){return onlineProfile},
    get enabled(){return !!initData},
    saveKey,
    initialFarm(){
      const farm=onlineProfile?.farm_state||localFarm();
      return farm&&Object.keys(farm).length?farm:null;
    },
    search:username=>call('search',{username}),
    getFriend:telegramId=>call('friend',{telegramId}),
    scheduleSave,
    flushSave
  };

  ready.finally(()=>{
    const script=document.createElement('script');
    script.src='game.js?v=20261212-bugfixes-1';
    document.body.appendChild(script);
  });
})();
