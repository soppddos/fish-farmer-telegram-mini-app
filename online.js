(() => {
  'use strict';

  const API_URL='https://tusrrizjfzbwmdyuwosv.supabase.co/functions/v1/game-api';
  const SAVE_KEY='fish-farmer-reference-v1';
  const PROFILE_KEY='fish-farmer-telegram-profile-v1';
  const telegram=window.Telegram?.WebApp;
  const initData=telegram?.initData||'';
  const telegramUser=telegram?.initDataUnsafe?.user||null;
  let saveTimer=null;
  let pendingFarmState=null;
  let onlineProfile=null;

  async function call(action,payload={}){
    if(!initData)throw new Error('Откройте игру через Telegram');
    const response=await fetch(API_URL,{
      method:'POST',
      headers:{'Content-Type':'application/json','x-telegram-init-data':initData},
      body:JSON.stringify({action,...payload})
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||'Сетевая ошибка');
    return data;
  }

  function localFarm(){
    try{return JSON.parse(localStorage.getItem(SAVE_KEY))||{}}catch{return{}}
  }

  function rememberProfile(player){
    try{localStorage.setItem(PROFILE_KEY,JSON.stringify(player||{}))}catch{}
  }

  const ready=(async()=>{
    if(!initData)return null;
    try{
      const result=await call('bootstrap',{farmState:localFarm()});
      const player=result.player||null;
      onlineProfile=player;
      if(player?.farm_state&&Object.keys(player.farm_state).length){
        localStorage.setItem(SAVE_KEY,JSON.stringify(player.farm_state));
      }
      rememberProfile(player);
      return player;
    }catch(error){
      console.error('Не удалось подключить онлайн-профиль',error);
      return null;
    }
  })();

  function scheduleSave(farmState){
    if(!initData||!farmState)return;
    clearTimeout(saveTimer);
    pendingFarmState=farmState;
    saveTimer=setTimeout(()=>{
      const snapshot=JSON.parse(JSON.stringify(pendingFarmState));
      pendingFarmState=null;
      call('save',{farmState:snapshot}).catch(error=>console.error('Не удалось синхронизировать ферму',error));
    },900);
  }

  window.FishFarmerOnline={
    ready,
    telegramUser,
    get profile(){return onlineProfile||(()=>{try{return JSON.parse(localStorage.getItem(PROFILE_KEY))||null}catch{return null}})()},
    get enabled(){return !!initData},
    search:username=>call('search',{username}),
    getFriend:telegramId=>call('friend',{telegramId}),
    scheduleSave
  };

  ready.finally(()=>{
    const script=document.createElement('script');
    script.src='game.js?v=20261207-mobile-density-1';
    document.body.appendChild(script);
  });
})();
