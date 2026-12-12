(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  document.title='Рыбный фермер — Рыба ждёт';
  const STATIC_STAGE_WIDTH=1600,STATIC_STAGE_HEIGHT=800;
  function fitStaticStage(){
    const scale=Math.min(window.innerWidth/STATIC_STAGE_WIDTH,window.innerHeight/STATIC_STAGE_HEIGHT);
    document.documentElement.style.setProperty('--static-stage-scale',String(Math.max(.1,scale)));
  }
  fitStaticStage();
  window.addEventListener('resize',fitStaticStage);
  const editorMenu=$('editors-menu'),editorMenuButton=$('editors-menu-button'),editorMenuList=$('editors-menu-list');
  const editorToggleIds=[
    'main-scene-editor-toggle','pond-editor-toggle','cell-editor-toggle','lily-editor-toggle',
    'fish-editor-toggle','water-fx-editor-toggle','floating-decor-editor-toggle',
    'waterfall-decor-editor-toggle','fountain-decor-editor-toggle','house-decor-editor-toggle',
    'guard-decor-editor-toggle','addon-scene-editor-toggle','gift-decor-editor-toggle',
    'trash-editor-toggle','predator-editor-toggle'
  ];
  editorToggleIds.forEach(id=>{const button=$(id);if(button)editorMenuList.appendChild(button)});
  const setEditorsMenuOpen=open=>{
    editorMenuList.classList.toggle('hidden',!open);
    editorMenu.classList.toggle('open',open);
    editorMenuButton.setAttribute('aria-expanded',String(open));
  };
  editorMenuButton.addEventListener('click',()=>setEditorsMenuOpen(editorMenuButton.getAttribute('aria-expanded')!=='true'));
  editorMenuList.addEventListener('click',event=>{if(event.target.closest('button[id$="-editor-toggle"]'))setEditorsMenuOpen(false)});
  document.addEventListener('click',event=>{if(!editorMenu.contains(event.target))setEditorsMenuOpen(false)});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setEditorsMenuOpen(false)});
  const FISH_DISPLAY_NAMES={
    gramma:'Рак отшельник',
    eagle:'Полярный медведь',
    aurelia:'Камышовая жаба',
    betta:'Морская звезда',
    mandarin:'Морская черепаха',
    'blue-tang':'Глубоководный удильщик',
    copperband:'Голубая медуза',
    discus:'Фламинго',
    arapaima:'Выдра',
    sunfish:'Королевский пингвин',
    'great-seahorse':'Водный Уж',
    lionfish:'Пурпурный кальмар',
    'blue-marlin':'Гребнистый крокодил',
    'zebra-shark':'Белуха',
    'giant-octopus':'Акула молот'
  };
  const FISH_CURSOR_NAMES={
    gramma:'Королевская грамма',eagle:'Пятнистый орляк',aurelia:'Ушастая аурелия',betta:'Сиамский петушок',mandarin:'Мандаринка',
    'blue-tang':'Голубой хирург',copperband:'Полосатая рыба-бабочка',discus:'Дискус',arapaima:'Арапайма',sunfish:'Обыкновенная луна-рыба',
    'great-seahorse':'Большой морской конёк',lionfish:'Крылатка-зебра','blue-marlin':'Атлантический голубой марлин','zebra-shark':'Зебровая акула','giant-octopus':'Гигантский тихоокеанский осьминог'
  };
  const FISH = [
    ['red','Красная рыбка','🐟',250,6*3600,0,22,17,374,10],
    ['gold','Золотая рыбка','🐠',375,8*3600,1,27,22,594,14],
    ['yellow','Желтая рыба','🐟',500,10*3600,1,30,27,810,18],
    ['turtle','Черепаха','🐢',0,14*3600,1,63,27,1701,108,2],
    ['shrimp','Креветка','🦐',750,12*3600,2,34,34,1156,22],
    ['clown','Рыба клоун','🐠',875,14*3600,2,36,31,1116,31],
    ['dalmatin','Рыба далматин','🐟',975,15*3600,3,39,38,1482,28],
    ['double','Двойная рыба','🐠',1400,17*3600,3,45,37,1665,37],
    ['octopus','Осьминог','🐙',0,29*3600,3,65,75,4875,153,4],
    ['square','Квадратная рыба','🐡',1575,18*3600,5,47,53,2491,34],
    ['urchin','Рыба ёж','🐡',1800,18*3600,5,49,44,2156,41,3,123],
    ['stingray','Скат','🐟',1975,20*3600,7,51,60,3060,38],
    ['seahorse','Морской конек','🐉',2190,25*3600,7,55,53,2915,54],
    ['whale','Кашалот','🐳',0,44*3600,7,90,75,6750,210,6],
    ['angel','Рыба ангел','🐠',2355,26*3600,8,58,65,3770,60],
    ['gramma','Рак отшельник','🐟',2600,27*3600,9,60,55,3300,62],
    ['eagle','Полярный медведь','🐟',3350,28*3600,11,64,58,3712,70],
    ['aurelia','Камышовая жаба','🪼',3700,29*3600,13,68,61,4148,78],
    ['betta','Морская звезда','🐠',4050,30*3600,15,72,64,4608,88],
    ['mandarin','Морская черепаха','🐠',4975,31*3600,18,76,68,5168,100],
    ['blue-tang','Глубоководный удильщик','🐠',5200,32*3600,21,80,72,5760,112],
    ['copperband','Голубая медуза','🐠',5400,33*3600,24,84,76,6384,126],
    ['discus','Фламинго','🐠',5600,34*3600,27,88,80,7040,140],
    ['arapaima','Выдра','🐟',5800,(34*60+30)*60,30,92,84,7728,152],
    ['sunfish','Королевский пингвин','🐟',6000,35*3600,33,96,88,8448,160],
    ['great-seahorse','Водный Уж','🐠',6175,(35*60+30)*60,36,100,92,9200,165],
    ['lionfish','Пурпурный кальмар','🐠',6400,36*3600,39,103,95,9785,172],
    ['blue-marlin','Гребнистый крокодил','🐟',6575,40*3600,42,110,105,11550,195],
    ['zebra-shark','Белуха','🦈',6800,44*3600,45,118,115,13570,220],
    ['giant-octopus','Акула молот','🐙',6975,48*3600,48,128,125,16000,245]
  ].map(([id,assetName,icon,cost,grow,level,yieldKg,priceKg,sell,xp,greenCost,greenXp],sprite)=>({id,name:FISH_DISPLAY_NAMES[id]||assetName,assetName,icon,cost,grow,level,sprite,greenCost:greenCost||0,yieldKg,priceKg,sell,xp,greenXp:greenXp||xp}));
  // Латинские названия прежних рыб нельзя показывать после замены персонажей:
  // они относятся к старым видам и вводят игрока в заблуждение.
  const SCIENTIFIC={};
  const backgroundDecorIcon=name=>`<img class="decor-product-image background-product-image" src="${encodeURI(`assets/декорации/${name}/иконка.png`)}" alt="${name}">`;
  const DECOR = [
    {name:'Стандартный фон',icon:backgroundDecorIcon('Стандартный фон'),price:0,category:'Фон',base:true,folder:'Стандартный фон'},
    {name:'Романтичный фон',icon:backgroundDecorIcon('Романтичный фон'),price:70800,green:21,category:'Фон',folder:'Романтичный фон'},
    {name:'Болотный фон',icon:backgroundDecorIcon('Болотный фон'),price:61200,green:18,category:'Фон',folder:'Болотный фон'},
    {name:'Каменный фон',icon:backgroundDecorIcon('Каменный фон'),price:75600,green:23,category:'Фон',folder:'Каменный фон'},
    {name:'Современный фон',icon:backgroundDecorIcon('Современный фон'),price:66000,green:20,category:'Фон',folder:'Современный фон'},
    {name:'Зимний фон',icon:backgroundDecorIcon('Зимний фон'),price:57000,green:15,category:'Фон',folder:'Зимний фон'},
    {name:'Хибара',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/хибара.png" alt="Хибара">',image:'assets/декорации/дом/хибара.png',price:35000,category:'Дом'},
    {name:'Легкий дом',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/навес.png" alt="Легкий дом">',image:'assets/декорации/дом/навес.png',price:113000,category:'Дом',base:true},
    {name:'Сказка',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/сказка.png" alt="Сказка">',image:'assets/декорации/дом/сказка.png',price:130000,category:'Дом'},
    {name:'Каменный дом',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/Каменный%20дом.png" alt="Каменный дом">',image:'assets/декорации/дом/Каменный дом.png',price:113000,green:21,category:'Дом'},
    {name:'Вилла',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/Вилла.png" alt="Вилла">',image:'assets/декорации/дом/Вилла.png',price:130000,green:23,category:'Дом'},
    {name:'Склеп',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/Склеп.png" alt="Склеп">',image:'assets/декорации/дом/Склеп.png',price:145000,green:25,category:'Дом'},
    {name:'Капсула',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/Капсула.png" alt="Капсула">',image:'assets/декорации/дом/Капсула.png',price:145000,green:25,category:'Дом'},
    {name:'Зимний дом',icon:'<img class="decor-product-image house-product-image" src="assets/декорации/дом/Зимний%20дом.png" alt="Зимний дом">',image:'assets/декорации/дом/Зимний дом.png',price:160000,green:27,category:'Дом'},
    {name:'Деревянный плот',icon:'<img class="decor-product-image" src="assets/декорации/плот/плот.png" alt="Деревянный плот">',image:'assets/декорации/плот/плот.png',price:25000,category:'Плавучий объект',base:true},
    {name:'Резиновая шлюпка',icon:'<img class="decor-product-image" src="assets/декорации/плот/Резиновая%20шлюпка.png" alt="Резиновая шлюпка">',image:'assets/декорации/плот/Резиновая шлюпка.png',price:47500,green:9,category:'Плавучий объект'},
    {name:'Деревянная шлюпка',icon:'<img class="decor-product-image" src="assets/декорации/плот/деревянная%20шлюпка.png" alt="Деревянная шлюпка">',image:'assets/декорации/плот/деревянная шлюпка.png',price:51000,green:11,category:'Плавучий объект'},
    {name:'Гандола',icon:'<img class="decor-product-image" src="assets/декорации/плот/Гандола.png" alt="Гандола">',image:'assets/декорации/плот/Гандола.png',price:55000,green:12,category:'Плавучий объект'},
    {name:'Черная жемчужина',icon:'<img class="decor-product-image" src="assets/декорации/плот/Черная%20жемчужина.png" alt="Черная жемчужина">',image:'assets/декорации/плот/Черная жемчужина.png',price:59000,green:13,category:'Плавучий объект'},
    {name:'Плавающий шаттл',icon:'<img class="decor-product-image" src="assets/декорации/плот/Плавающий%20шаттл.png" alt="Плавающий шаттл">',image:'assets/декорации/плот/Плавающий шаттл.png',price:59000,green:13,category:'Плавучий объект'},
    {name:'Зимний корабль',icon:'<img class="decor-product-image" src="assets/декорации/плот/Зимний%20корабль.png" alt="Зимний корабль">',image:'assets/декорации/плот/Зимний корабль.png',price:63000,green:14,category:'Плавучий объект'},
    {name:'Дракон',icon:'<img class="decor-product-image" src="assets/декорации/фонтаны/Дракон.png" alt="Дракон">',image:'assets/декорации/фонтаны/Дракон.png',price:85000,green:17,category:'Водопад'},
    {name:'Радужный',icon:'<img class="decor-product-image" src="assets/декорации/фонтаны/Радужный.png" alt="Радужный">',image:'assets/декорации/фонтаны/Радужный.png',price:94000,green:18,category:'Водопад'},
    {name:'Ротондальный фонтан',icon:'<img class="decor-product-image" src="assets/декорации/фонтаны/Ротондальный%20фонтан.png" alt="Ротондальный фонтан">',image:'assets/декорации/фонтаны/Ротондальный фонтан.png',price:90000,green:21,category:'Водопад'},
    {name:'Фонтан ужасов',icon:'<img class="decor-product-image" src="assets/декорации/фонтаны/Фонтан%20ужасов.png" alt="Фонтан ужасов">',image:'assets/декорации/фонтаны/Фонтан ужасов.png',price:104000,green:23,category:'Водопад'},
    {name:'Водопад ручей',icon:'<img class="decor-product-image waterfall-product-image" src="assets/декорации/фонтаны/Водопад%20ручей.png" alt="Водопад ручей">',image:'assets/декорации/фонтаны/Водопад ручей.png',price:0,category:'Водопад',base:true},
    {name:'Сторож',icon:'<img class="decor-product-image guard-product-image" src="assets/декорации/сторож/сторож%20обычный.png" alt="">',image:'assets/декорации/сторож/сторож обычный.png',price:30000,category:'Сторож',base:true},
    {name:'Сторож Бендер',icon:'<img class="decor-product-image guard-product-image" src="assets/декорации/сторож/сторож%20бендер.png" alt="">',image:'assets/декорации/сторож/сторож бендер.png',price:50000,category:'Сторож'},
    {name:'Сторож Пират',icon:'<img class="decor-product-image guard-product-image" src="assets/декорации/сторож/сторож%20пират.png" alt="">',image:'assets/декорации/сторож/сторож пират.png',price:75000,category:'Сторож'}
  ];
  const DECOR_LIFETIME_MS=30*24*3600*1000;
  const DECOR_XP={
    'Зимний фон':{gold:140,green:0},'Болотный фон':{gold:152,green:0},
    'Современный фон':{gold:170,green:0},'Романтичный фон':{gold:184,green:0},'Каменный фон':{gold:196,green:0},
    'Хибара':{gold:70,green:0},'Сказка':{gold:260,green:0},
    'Резиновая шлюпка':{gold:95,green:270},'Деревянная шлюпка':{gold:100,green:330},
    'Гандола':{gold:110,green:360},'Черная жемчужина':{gold:120,green:390},
    'Плавающий шаттл':{gold:120,green:390},'Зимний корабль':{gold:125,green:420},
    'Дракон':{gold:170,green:510},'Радужный':{gold:190,green:540},
    'Ротондальный фонтан':{gold:180,green:630},'Фонтан ужасов':{gold:210,green:690},
    'Каменный дом':{gold:225,green:630},'Вилла':{gold:260,green:690},
    'Склеп':{gold:290,green:750},'Капсула':{gold:290,green:750},
    'Зимний дом':{gold:320,green:810},
    'Сторож Бендер':{gold:100,green:0},'Сторож Пират':{gold:150,green:0}
  };
  const isTimedDecor=name=>{const item=DECOR.find(d=>d.name===name);return !!item&&!item.base&&item.price>0};
  const guardImage=file=>`<img class="decor-product-image guard-product-image" src="${encodeURI(`assets/декорации/сторож/${file}`)}" alt="">`;
  const CATS=['Рыбы','Хозтовары','Дополнения','Декорации','Подарки','За друзей'];
  const giftStageIcon=(giftOrName,stage=3)=>{const name=typeof giftOrName==='string'?giftOrName:giftOrName.name;return `<img class="gift-placeholder-image gift-stage-image gift-stage-${stage}" src="${encodeURI(`assets/подарки/${name}/${stage}.png`)}" alt="${name}">`};
  const giftIcon=name=>giftStageIcon(name,3);
  const GIFTS=[
    {id:'lotus',name:'Лотос',icon:giftIcon('Лотос'),gold:150,grow:4*3600,xp:6,description:'Красивый лотос, который можно вырастить, подарить другу или оставить себе.'},
    {id:'mermaid',name:'Русалка',icon:giftIcon('Русалка'),green:32,grow:8*3600,xp:370,description:'Всегда молода, всегда веселая и очень любвеобильна.'},
    {id:'cthulhu',name:'Ктулху',icon:giftIcon('Ктулху'),green:26,grow:10*3600,xp:340,description:'Кто он или что, никто толком не знает, но даже сторож его боится.'},
    {id:'frog-princess',name:'Царевна лягушка',icon:giftIcon('Царевна лягушка'),green:22,grow:16*3600,xp:300,description:'Вразумит мудрость, подарует молодость.'},
    {id:'hippo',name:'Бегемотик',icon:giftIcon('Бегемотик'),green:16,grow:20*3600,xp:260,description:'Неотъемлемый атрибут настоящего рыбного фермера!'},
    {id:'hydra',name:'Гидра',icon:giftIcon('Гидра'),gold:18000,grow:72*3600,xp:180,description:'Оберегает ферму от нападений лягушек и прочей нечисти.'},
    {id:'sea-dragon',name:'Морской дракон',icon:giftIcon('Морской дракон'),gold:14000,grow:60*3600,xp:180,description:'Приносит удачу и способствует накоплению благосостояния. Всё по феншую.'}
  ];
  const giftBy=id=>GIFTS.find(g=>g.id===id);
  let FRIENDS=[];
  const friendBy=id=>FRIENDS.find(friend=>friend.id===id);
  let visitingFriendId=null;
  let friendSearchSequence=0;
  let friendVisitSequence=0;
  async function renderFriendsDrawer(query=''){
    const list=$('friends-list');if(!list)return;
    const username=String(query).trim().replace(/^@/,'');
    const sequence=++friendSearchSequence;
    const showMessage=message=>{
      const status=document.createElement('p');
      status.className='friends-empty';
      status.textContent=message;
      list.replaceChildren(status);
    };
    if(!username){FRIENDS=[];showMessage('Введите @username игрока');requestAnimationFrame(()=>list._updateFriendsScroll?.());return}
    showMessage('Ищем игрока…');
    try{
      const result=await window.FishFarmerOnline?.search(username);
      if(sequence!==friendSearchSequence)return;
      FRIENDS=(result?.players||[]).map(player=>({id:String(player.telegram_id),telegramId:player.telegram_id,username:player.username,name:player.display_name||`@${player.username}`,avatarUrl:player.photo_url||'',avatar:'👤',level:player.level||0}));
      if(FRIENDS.length){
        list.replaceChildren(...FRIENDS.map(friend=>{
          const button=document.createElement('button');
          button.type='button';
          button.className='friend-card';
          button.dataset.visitFriend=friend.id;
          button.innerHTML='<span class="friend-card-avatar"></span><span><b></b><small></small></span><i class="friend-card-arrow" aria-hidden="true">›</i>';
          button.querySelector('b').textContent=friend.username?`@${friend.username}`:friend.name;
          button.querySelector('small').textContent=`${friend.level} уровень · ферма игрока`;
          const avatar=button.firstElementChild;
          avatar.textContent=friend.avatar;
          if(friend.avatarUrl){
            const image=new Image();
            image.alt='';
            image.addEventListener('load',()=>avatar.replaceChildren(image),{once:true});
            image.src=friend.avatarUrl;
          }
          return button;
        }));
      }else showMessage('Игрок не найден или ещё не запускал игру');
    }catch(error){if(sequence===friendSearchSequence)showMessage(error.message||'Поиск временно недоступен')}
    requestAnimationFrame(()=>list._updateFriendsScroll?.());
  }
  function initFriendsScroll(){
    const list=$('friends-list'),track=$('friends-scrollbar'),thumb=$('friends-scroll-thumb');if(!list||!track||!thumb)return;
    const update=()=>{const max=list.scrollHeight-list.clientHeight,trackRoom=track.clientHeight,requestedHeight=Math.max(42,Math.round(trackRoom*list.clientHeight/Math.max(1,list.scrollHeight))),thumbHeight=Math.min(trackRoom,requestedHeight);thumb.style.height=thumbHeight+'px';thumb.style.top=(max?list.scrollTop/max*Math.max(0,trackRoom-thumbHeight):0)+'px';track.style.visibility=max>1?'visible':'hidden';track.setAttribute('aria-valuenow',String(Math.round(max?list.scrollTop/max*100:0)))};
    list._updateFriendsScroll=update;list.addEventListener('scroll',update);window.addEventListener('resize',update);
    track.addEventListener('pointerdown',e=>{if(e.target===thumb)return;const r=track.getBoundingClientRect();list.scrollTop=((e.clientY-r.top)/r.height)*list.scrollHeight-list.clientHeight/2});
    track.addEventListener('keydown',e=>{const step=Math.max(55,list.clientHeight*.2);if(e.key==='ArrowDown')list.scrollTop+=step;else if(e.key==='ArrowUp')list.scrollTop-=step;else if(e.key==='PageDown')list.scrollTop+=list.clientHeight;else if(e.key==='PageUp')list.scrollTop-=list.clientHeight;else if(e.key==='Home')list.scrollTop=0;else if(e.key==='End')list.scrollTop=list.scrollHeight;else return;e.preventDefault();update()});
    thumb.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();thumb.setPointerCapture(e.pointerId);const startY=e.clientY,startTop=list.scrollTop;const move=ev=>{const room=track.clientHeight-thumb.offsetHeight,max=list.scrollHeight-list.clientHeight;list.scrollTop=startTop+(ev.clientY-startY)*(max/Math.max(1,room))};thumb.addEventListener('pointermove',move);thumb.addEventListener('pointerup',()=>thumb.removeEventListener('pointermove',move),{once:true})});
    update();
  }
  function setFriendsDrawer(open){
    const drawer=$('friends-drawer'),toggle=$('friends-drawer-toggle');if(!drawer||!toggle)return;
    drawer.classList.toggle('open',open);toggle.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));
    if(open){renderFriendsDrawer($('friends-search')?.value||'');setTimeout(()=>{$('friends-search')?.focus({preventScroll:true});$('friends-list')?._updateFriendsScroll?.()},320)}
  }
  async function visitFriendFarm(id){
    const friend=friendBy(id);if(!friend)return;
    const sequence=++friendVisitSequence;
    let remote;
    try{remote=await window.FishFarmerOnline?.getFriend(friend.telegramId)}catch(error){if(sequence===friendVisitSequence)notify(error.message||'Не удалось открыть ферму');return}
    if(sequence!==friendVisitSequence)return;
    const farm=remote?.player?.farm_state;
    const arrays=['fish','growingGifts','unlockedCells','trash','predator','messages','cellWater'];
    const maps=['addons','decorTimers','decorEquipped','items','cleanUntil','trashSince'];
    if(!arrays.every(key=>Array.isArray(farm?.[key]))||!maps.every(key=>farm[key]&&typeof farm[key]==='object')){
      notify('Ферма игрока пока недоступна');return;
    }
    if(visitingFriendId)leaveFriendFarm(false);
    friend.name=remote.player.display_name||friend.name;friend.username=remote.player.username||friend.username;friend.avatarUrl=remote.player.photo_url||friend.avatarUrl;
    playerState=state;state=farm;visitingFriendId=friend.id;setFriendsDrawer(false);close();pendingItem=null;placing=null;placingGift=null;mode='pointer';hideHeldItemCursor();hideMoveFishCursor();
    $('world').classList.add('visiting-friend');$('world').dataset.friendFarm=friend.id;
    const farmName=$('farm-name');farmName.textContent=friend.username?`@${friend.username}`:friend.name;farmName.contentEditable='false';showFriendAvatar(friend);
    render();notify(`Вы перешли на ферму игрока ${friend.username?`@${friend.username}`:friend.name}`);
  }
  function leaveFriendFarm(showNotice=true){
    friendVisitSequence++;
    if(!visitingFriendId)return;save();state=playerState;playerState=null;visitingFriendId=null;$('world').classList.remove('visiting-friend');delete $('world').dataset.friendFarm;
    const farmName=$('farm-name');restorePlayerProfile();
    mode='pointer';render();if(showNotice)notify('Вы вернулись на свою ферму');
  }
  const GIFT_DECOR_EDITOR_KEY='fish-farm-gift-decor-layouts-v1';
  const GIFT_DECOR_DEFAULTS={lotus:{x:48,y:45,size:100},mermaid:{x:54,y:48,size:100},cthulhu:{x:58,y:52,size:100},'frog-princess':{x:62,y:48,size:100},hippo:{x:66,y:52,size:100},hydra:{x:70,y:48,size:100},'sea-dragon':{x:74,y:52,size:100}};
  let giftDecorLayouts={};try{giftDecorLayouts=JSON.parse(localStorage.getItem(GIFT_DECOR_EDITOR_KEY))||{}}catch{}
  Object.keys(GIFT_DECOR_DEFAULTS).forEach(id=>{giftDecorLayouts[id]={...GIFT_DECOR_DEFAULTS[id],...(giftDecorLayouts[id]||{})}});
  let giftDecorEditorActive=false,giftDecorEditorSelected='lotus';
  const addonIcon=file=>`<img class="addon-icon" src="assets/дополнения/${file}.png" alt="">`;
  const ADDONS={
    'Сторож':{icon:addonIcon('сторож'),green:8,description:'Сторож охраняет созревший улов от посетителей фермы.',effect:'Уменьшает вероятность кражи и количество улова, которое могут унести друзья. После найма открывает стандартный облик и костюмы сторожа в декорациях.'},
    'Дельфин':{icon:addonIcon('дельфин'),sceneImage:'assets/декорации/дельфин/дельфин.png',green:16,description:'Дельфин приобретается на 30 дней и всё это время патрулирует пруды рыбной фермы.',effect:'Прогоняет хищных рыб и помогает защищать здоровье выращиваемых рыб. После окончания 30 дней дельфина можно приобрести повторно.'},
    'Пчелиный улей':{icon:addonIcon('улей'),sceneImage:'assets/дополнения/улей2.png',gold:120000,green:60,description:'Пчелиный улей позволяет получать дополнительный доход и опыт.',effect:'Покупается на 30 дней. 25 кг мёда производятся за 07:00. 1 кг равен 150 монетам, каждый сбор даёт 30 опыта. Чем толще пчёлы, тем больше мёда.'},
    'Жемчугомоллюск':{icon:addonIcon('жемчугомолюск'),sceneImage:'assets/дополнения/жемчугомолюск.png',gold:100000,green:50,description:'Жемчугомоллюск выращивает ценный жемчуг, который после сбора попадает на склад.',effect:'Для производства нужен корм на 7 дней. Каждый собранный жемчуг можно продать на складе за 4 000 золотых монет.'},
    'Музыкальная улитка':{icon:addonIcon('улитка'),sceneImage:'assets/дополнения/улитка.png',green:80,description:'Музыкальная улитка приобретается на 30 дней и ускоряет рост всех рыб на ферме.',effect:'Пока улитка активна, время роста рыб сокращается на 20%. Через 30 дней улитка исчезает, а накопленный прогресс рыб сохраняется.'}
  };
  const supplyIcon=file=>`<img class="supply-icon" src="assets/хозтовары/${file}.png" alt="">`;
  const ITEM_INFO={
    'Червяки':[supplyIcon('Червяки'),50,'Любимое лакомство рыб. Помогают рыбке немного быстрее расти.','Сокращают оставшееся время роста выбранной рыбы на 5 минут.'],
    'Жмых':[supplyIcon('Жмых'),250,'Отжим из семечек. Рыбки любят кушать его, обсуждая последние сплетни водоёма.','Сокращает оставшееся время роста выбранной рыбы на 1 час.'],
    'Комбикорм':[supplyIcon('комбикорм'),4000,'Питательный корм для максимально быстрого роста рыбы.','Мгновенно завершает рост выбранной рыбы.',4],
    'Пиво':[supplyIcon('Пиво'),0,'Еда для сторожа.','Продлевает работу сторожа на 1 день.',2],
    'Водка':[supplyIcon('Водка'),0,'Крепкая еда для сторожа.','Продлевает работу сторожа на 3 дня.',4],
    'Пельмени':[supplyIcon('Пельмени'),0,'Сытная еда для сторожа.','Продлевает работу сторожа на 7 дней.',6],
    'Стейк':[supplyIcon('Стейк'),0,'Любимая еда сторожа.','Продлевает работу сторожа на 14 дней.',10],
    'Моллюскокорм':[supplyIcon('моллюскокорм'),1000,'Обычный корм для жемчугомоллюска.','Действует 7 дней и позволяет вырастить до 50 жемчужин.',1],
    'Моллюскофрешь':[supplyIcon('моллюскофрешь'),4000,'Улучшенный корм для жемчугомоллюска.','Действует 7 дней и позволяет вырастить до 80 жемчужин.',4],
    'Худые пчёлы':[supplyIcon('Худые пчелы'),2500,'Рабочие пчёлы для пчелиного улья.','Постепенно производят до 23 кг мёда за 7 часов.'],
    'Толстые пчёлы':[supplyIcon('Толстые пчелы'),5000,'Усиленная семья пчёл для пчелиного улья.','Постепенно производят до 26 кг мёда за 7 часов.'],
    'Очиститель воды':[supplyIcon('очеститель воды'),250,'Очищает воду в выбранной клетке.','На 12 часов делает воду ярче и защищает клетку от мусора.'], 'Защита от хищников':[supplyIcon('защита от хищников'),450,'Защищает ферму от хищных рыб.','Прогоняет находящихся в пруду хищников и не позволяет новым появляться в течение 6 часов.'],
    'Расширение пруда':['🌊',500,'Добавляет место для новой рыбы.','Открывает одну дополнительную клетку пруда.'], 'Быстрый рост':['✨',800,'Ускоряет развитие всех рыб.','Сокращает оставшееся время роста.'],
    'Водяная лилия':['🪷',150,'Красивое украшение для пруда.','Добавляется в коллекцию подарков.'], 'Сундук':['🎁',400,'Подарочный сундук с сюрпризом.','Сохраняется на складе подарков.'], 'Золотая рыбка':['🐠',375,'Подарочная рыбка для друга.','Сохраняется на складе подарков.'],
    'Пригласить друга':['👥',0,'Пригласите друга на свою рыбную ферму.','Социальные функции будут подключены позже.'], 'Подарок другу':['🎁',0,'Отправьте другу предмет или рыбку.','Социальные функции будут подключены позже.']
  };
  const KEY=window.FishFarmerOnline?.saveKey||'fish-farmer-reference-v1';
  const AVATAR_KEY='fish-farmer-avatar-v1';
  const FARM_NAME_KEY='fish-farmer-name-v1';
  const HONEY_BATCH_CAPACITY=26,PEARL_BATCH_CAPACITY=24;
  const CELL_UNLOCK_ORDER=[0,1,6,7,2,8,12,13,14,15,9,3,16,10,4,17,11,5];
  const CELL_UPGRADES=[
    {number:7,gold:7000,green:1,level:0},{number:8,gold:15000,green:2,level:3},{number:9,gold:22000,green:4,level:5},
    {number:10,gold:30000,green:8,level:7},{number:11,gold:40000,green:12,level:9},{number:12,gold:50000,green:16,level:11},
    {number:13,gold:60000,green:22,level:13},{number:14,gold:70000,green:28,level:15},{number:15,gold:85000,green:36,level:17},
    {number:16,gold:100000,green:42,level:19},{number:17,gold:115000,green:50,level:21},{number:18,gold:150000,green:58,level:23}
  ];
  const POLLUTION_ABSENCE_MS=6*3600*1000;
  const newState=()=>{const now=Date.now(),fish=Array(18).fill(null),redGrow=6*3600*1000,goldGrow=8*3600*1000;fish[1]={id:'red',at:now-redGrow*.5,health:100,sick:false};fish[7]={id:'gold',at:now-goldGrow*.12,health:100,sick:false};return {coins:1000,green:0,xp:0,levelRewardsThrough:0,water:100,cellWater:Array(18).fill(100),fish,inventory:{},catches:{},items:{},addons:{},giftSeeds:{},giftReady:{},giftDecor:{},placedGiftDecor:{},sentGifts:[],growingGifts:Array(18).fill(null),decorOwned:['Стандартный фон','Легкий дом','Деревянный плот','Водопад ручей'],decorEquipped:{'Фон':'Стандартный фон','Дом':'Легкий дом','Плавучий объект':'Деревянный плот','Водопад':'Водопад ручей'},resources:{honeyBatches:[],pearlBatches:[]},guardFoodUntil:0,predatorProtectionUntil:0,unlocked:6,unlockedCells:CELL_UNLOCK_ORDER.slice(0,6),cellUnlockOrderVersion:2,pondLayout:18,starterLayoutVersion:3,playableFieldVersion:1,theme:0,trash:[],trashStrength:{},trashSince:{},cleanCooldown:{},cleanUntil:{},predator:[],messages:[],lastEvent:now,lastPredatorCheck:now,lastHealthTick:now,lastActiveAt:now}};
  let state;try{state=(window.FishFarmerOnline?window.FishFarmerOnline.initialFarm():JSON.parse(localStorage.getItem(KEY)))||newState();if(!state.inventory)state.inventory={};if(!state.items)state.items={};if(state.pondLayout!==18||!state.fish||state.fish.length!==18){const oldFish=Array.isArray(state.fish)?state.fish:[];state.fish=Array(18).fill(null);for(let i=0;i<Math.min(18,oldFish.length);i++)state.fish[i]=oldFish[i];state.unlocked=Math.min(18,state.unlocked||15);state.pondLayout=18;state.trash=(state.trash||[]).filter(i=>i<18);state.predator=(state.predator||[]).filter(i=>i<18)}}catch{state=newState()}
  // Старые сохранения мигрируют на новую разметку поля без потери прогресса.
  if(state.playableFieldVersion!==1)state.playableFieldVersion=1;
  if(state.starterLayoutVersion!==3){state.unlocked=Math.max(6,Math.min(18,state.unlocked||6));state.unlockedCells=Array.isArray(state.unlockedCells)?state.unlockedCells:CELL_UNLOCK_ORDER.slice(0,state.unlocked);state.starterLayoutVersion=3;try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}state.unlocked=Math.max(6,Math.min(18,state.unlocked||6));if(state.cellUnlockOrderVersion!==2){state.unlockedCells=CELL_UNLOCK_ORDER.slice(0,state.unlocked);state.cellUnlockOrderVersion=2;try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}}state.unlockedCells=Array.isArray(state.unlockedCells)?state.unlockedCells:CELL_UNLOCK_ORDER.slice(0,state.unlocked);state.cellWater=Array.isArray(state.cellWater)&&state.cellWater.length===18?state.cellWater:Array(18).fill(Number.isFinite(state.water)?state.water:100);state.trashStrength=state.trashStrength||{};state.trashSince=state.trashSince||{};state.cleanCooldown=state.cleanCooldown||{};state.cleanUntil=state.cleanUntil||{};state.messages=state.messages||[];state.lastHealthTick=state.lastHealthTick||Date.now();state.fish.forEach(entry=>{if(entry){if(!Number.isFinite(entry.health))entry.health=100;if(typeof entry.sick!=='boolean')entry.sick=false}});state.trash.forEach(i=>{if(!state.trashStrength[i])state.trashStrength[i]=6;if(!state.trashSince[i])state.trashSince[i]=Date.now()});
  if(state.trashTestFillVersion){
    const originalTrash=state.trash.length?[state.trash[0]]:[];
    state.trash=originalTrash;
    state.trashStrength=originalTrash.length?{[originalTrash[0]]:state.trashStrength[originalTrash[0]]||6}:{};
    state.trashSince=originalTrash.length?{[originalTrash[0]]:state.trashSince[originalTrash[0]]||Date.now()}:{};
    delete state.trashTestFillVersion;
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}
  }
  // Мусор и хищник не могут находиться в одной клетке.
  state.predator=(state.predator||[]).filter(i=>!state.trash.includes(i));
  state.addons=state.addons||{};
  state.catches=state.catches||{};
  state.inventoryGreen=state.inventoryGreen||{};
  state.coins=Number.isFinite(Number(state.coins))?Math.max(0,Number(state.coins)):1000;
  state.green=Number.isFinite(Number(state.green))?Math.max(0,Number(state.green)):0;
  state.xp=Number.isFinite(Number(state.xp))?Math.max(0,Number(state.xp)):0;
  state.inventory=state.inventory&&typeof state.inventory==='object'?state.inventory:{};
  state.items=state.items&&typeof state.items==='object'?state.items:{};
  delete state.items['Сачок'];
  delete state.items['Лекарство'];
  state.predatorProtectionUntil=Math.max(0,Number(state.predatorProtectionUntil)||0);
  state.lastPredatorCheck=Number(state.lastPredatorCheck)||Date.now();
  Object.keys(state.inventoryGreen).forEach(id=>{const total=Math.max(0,Number(state.inventory[id])||0),premium=Math.max(0,Number(state.inventoryGreen[id])||0);if(!total||!premium)delete state.inventoryGreen[id];else state.inventoryGreen[id]=Math.min(total,premium)});
  if(!Number.isFinite(state.levelRewardsThrough))state.levelRewardsThrough=Math.floor(Math.max(0,Number(state.xp)||0)/200);
  state.giftSeeds=state.giftSeeds||{};
  state.giftReady=state.giftReady||{};
  state.giftDecor=state.giftDecor||{};
  state.placedGiftDecor=state.placedGiftDecor||{};
  if(state.giftCollectionVersion!==1){Object.keys(state.placedGiftDecor).forEach(id=>{if(state.placedGiftDecor[id])state.giftDecor[id]=Math.max(1,Number(state.giftDecor[id])||0)});state.giftCollectionVersion=1}
  if(state.giftAutoInstallVersion!==1){Object.keys(state.giftDecor).forEach(id=>{if(Number(state.giftDecor[id])>0)state.placedGiftDecor[id]=true});state.giftAutoInstallVersion=1}
  state.sentGifts=Array.isArray(state.sentGifts)?state.sentGifts:[];
  state.growingGifts=Array.isArray(state.growingGifts)&&state.growingGifts.length===18?state.growingGifts:Array(18).fill(null);
  const loadedAt=Date.now(),previousActiveAt=Number(state.lastActiveAt)||loadedAt;
  state.lastActiveAt=previousActiveAt;
  function applyAbsencePollution(now=Date.now()){
    const absentFrom=Number(state.lastActiveAt)||now;
    if(now-absentFrom<POLLUTION_ABSENCE_MS)return false;
    const pollutedAt=absentFrom+POLLUTION_ABSENCE_MS;
    let changed=false;
    for(let i=0;i<18;i++){
      const fish=state.fish[i],giftEntry=state.growingGifts[i],entry=fish||giftEntry;
      if(!entry||entry.pollutedAt)continue;
      const stillGrowing=fish
        ?effectiveGrowthElapsed(fish,pollutedAt)<fishBy(fish.id).grow*1000
        :giftGrowthElapsed(giftEntry,pollutedAt)<giftBy(giftEntry.id).grow*1000;
      if(stillGrowing){entry.pollutedAt=pollutedAt;changed=true}
    }
    if(changed)state.messages.push({at:now,read:false,text:'После долгого отсутствия занятые клетки загрязнились. Используйте «Оздоровление воды», чтобы продолжить рост.'});
    return changed;
  }
  if(state.giftRulesVersion!==2){const legacyLotus=Number(state.giftReady.lotus)||0;if(legacyLotus>0){state.giftSeeds.lotus=(state.giftSeeds.lotus||0)+legacyLotus;delete state.giftReady.lotus}state.giftRulesVersion=2}
  state.resources=state.resources||{honeyBatches:[],pearlBatches:[]};
  if(!Array.isArray(state.resources.honeyBatches)){
    const legacyHoneyKg=Math.max(0,Number(state.resources.honeyKg)||0);
    const legacyBatchCount=Math.ceil(legacyHoneyKg/25);
    state.resources.honeyBatches=Array.from({length:legacyBatchCount},(_,i)=>({id:`legacy-${Date.now()}-${i}`,kg:Math.min(25,legacyHoneyKg-i*25),collectedAt:Date.now()}));
  }
  delete state.resources.honeyKg;
  state.resources.pearlBatches=Array.isArray(state.resources.pearlBatches)?state.resources.pearlBatches:[];
  if(Array.isArray(state.resources.pearls)&&state.resources.pearls.length){
    state.resources.pearlBatches.push({id:`legacy-pearls-${Date.now()}`,qty:state.resources.pearls.length,collectedAt:Date.now()});
  }
  delete state.resources.pearls;
  const repackResourceBatches=(batches,key,capacity,prefix)=>{
    const total=batches.reduce((sum,batch)=>sum+Math.max(0,Math.floor(Number(batch?.[key])||0)),0),oldest=batches.reduce((value,batch)=>Math.min(value,Number(batch?.collectedAt)||value),Date.now());
    return Array.from({length:Math.ceil(total/capacity)},(_,index)=>({id:`${prefix}-${Date.now()}-${index}`,[key]:Math.min(capacity,total-index*capacity),collectedAt:oldest}));
  };
  if(state.resourceBatchPackingVersion!==1){
    state.resources.honeyBatches=repackResourceBatches(state.resources.honeyBatches,'kg',HONEY_BATCH_CAPACITY,'honey-packed');
    state.resources.pearlBatches=repackResourceBatches(state.resources.pearlBatches,'qty',PEARL_BATCH_CAPACITY,'pearls-packed');
    state.resourceBatchPackingVersion=1;
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch{}
  }
  state.guardFoodUntil=Number(state.guardFoodUntil)||0;
  state.decorOwned=Array.isArray(state.decorOwned)?state.decorOwned:['Стандартный фон','Легкий дом','Деревянный плот','Водопад ручей'];
  state.decorEquipped=state.decorEquipped||{'Фон':'Стандартный фон','Дом':'Легкий дом','Плавучий объект':'Деревянный плот','Водопад':'Водопад ручей'};
  state.decorTimers=state.decorTimers&&typeof state.decorTimers==='object'?state.decorTimers:{};
  const renamedDecor={'Лодка':'Деревянная шлюпка','Космолёт':'Плавающий шаттл','Навес':'Легкий дом','Плот':'Деревянный плот','Обычный фон':'Стандартный фон'};
  state.decorOwned=state.decorOwned.map(name=>renamedDecor[name]||name);
  Object.keys(state.decorEquipped).forEach(category=>{state.decorEquipped[category]=renamedDecor[state.decorEquipped[category]]||state.decorEquipped[category]});
  state.decorOwned=[...new Set(state.decorOwned)].filter(name=>name!=='Водопад II'&&name!=='Хрустальный водопад');
  ['Стандартный фон','Легкий дом','Деревянный плот','Водопад ручей'].forEach(name=>{if(!state.decorOwned.includes(name))state.decorOwned.push(name)});
  if(!DECOR.some(d=>d.category==='Фон'&&d.name===state.decorEquipped['Фон']))state.decorEquipped['Фон']='Стандартный фон';
  if(!DECOR.some(d=>d.category==='Дом'&&d.name===state.decorEquipped['Дом']))state.decorEquipped['Дом']='Легкий дом';
  if(!DECOR.some(d=>d.category==='Плавучий объект'&&d.name===state.decorEquipped['Плавучий объект']))state.decorEquipped['Плавучий объект']='Деревянный плот';
  if(state.decorEquipped['Фонтан']){
    const migratedWaterfall=state.decorEquipped['Фонтан'];
    if(state.decorOwned.includes(migratedWaterfall))state.decorEquipped['Водопад']=migratedWaterfall;
    delete state.decorEquipped['Фонтан'];
  }
  if(state.decorEquipped['Водопад']==='Водопад II'||state.decorEquipped['Водопад']==='Хрустальный водопад')state.decorEquipped['Водопад']='Водопад ручей';
  if(!state.decorOwned.includes('Водопад ручей'))state.decorOwned.push('Водопад ручей');
  if(!DECOR.some(d=>d.category==='Водопад'&&d.name===state.decorEquipped['Водопад']))state.decorEquipped['Водопад']='Водопад ручей';
  // Миграция прежних заглушек сторожей на новые PNG-персонажи.
  if(state.decorOwned.includes('Моряк-сторож')&&!state.decorOwned.includes('Сторож Бендер')){
    state.decorOwned.push('Сторож Бендер');
  }
  if(state.decorOwned.includes('Пират-сторож')&&!state.decorOwned.includes('Сторож Пират')){
    state.decorOwned.push('Сторож Пират');
  }
  state.decorOwned=state.decorOwned.filter(name=>name!=='Моряк-сторож'&&name!=='Пират-сторож');
  if(state.decorEquipped['Сторож']==='Моряк-сторож')state.decorEquipped['Сторож']='Сторож Бендер';
  if(state.decorEquipped['Сторож']==='Пират-сторож')state.decorEquipped['Сторож']='Сторож Пират';
  let mode='pointer',placing=null,placingCurrency='gold',placingGift=null,placingQty=1,placementCursor=null,pendingItem=null,movingFrom=null,activeTab='Рыбы',detail=null,noticeTimer,lastFocus=null,auctionSession=null,auctionTimer=null,decorPreviewName=null;
  const LILY_EDITOR_KEY='fish-farm-lily-layout-v4';let lilyOffsets={};try{lilyOffsets=JSON.parse(localStorage.getItem(LILY_EDITOR_KEY))||{}}catch{}
  const CELL_EDITOR_KEY='fish-farm-cell-layout-v4';let cellLayouts={};try{cellLayouts=JSON.parse(localStorage.getItem(CELL_EDITOR_KEY))||{}}catch{}
  const FISH_EDITOR_KEY='fish-farm-fish-stage-layout-v4';let fishLayouts={};try{fishLayouts=JSON.parse(localStorage.getItem(FISH_EDITOR_KEY))||{}}catch{}
  const WATER_FX_EDITOR_KEY='fish-farm-water-fx-layout-v4';
  let waterFxLayout={x:0,y:0,width:100,height:100};
  try{waterFxLayout={...waterFxLayout,...(JSON.parse(localStorage.getItem(WATER_FX_EDITOR_KEY))||{})}}catch{}
  const FLOATING_DECOR_EDITOR_KEY='fish-farm-floating-decor-layouts-v1';
  const DEFAULT_FLOATING_DECOR_LAYOUT={x:39,y:25,width:100,height:100,size:100};
  let floatingDecorLayouts={};
  try{floatingDecorLayouts=JSON.parse(localStorage.getItem(FLOATING_DECOR_EDITOR_KEY))||{}}catch{}
  if(floatingDecorLayouts['Лодка']&&!floatingDecorLayouts['Деревянная шлюпка'])floatingDecorLayouts['Деревянная шлюпка']=floatingDecorLayouts['Лодка'];
  if(floatingDecorLayouts['Космолёт']&&!floatingDecorLayouts['Плавающий шаттл'])floatingDecorLayouts['Плавающий шаттл']=floatingDecorLayouts['Космолёт'];
  if(floatingDecorLayouts['Плот']&&!floatingDecorLayouts['Деревянный плот'])floatingDecorLayouts['Деревянный плот']=floatingDecorLayouts['Плот'];
  DECOR.filter(d=>d.category==='Плавучий объект').forEach(({name})=>{
    floatingDecorLayouts[name]={...DEFAULT_FLOATING_DECOR_LAYOUT,...(floatingDecorLayouts[name]||{})};
  });
  const GUARD_DECOR_EDITOR_KEY='fish-farm-guard-decor-layouts-v1';
  const DEFAULT_GUARD_DECOR_LAYOUT={x:18,y:48,width:100,height:100,size:100};
  let guardDecorLayouts={};
  try{guardDecorLayouts=JSON.parse(localStorage.getItem(GUARD_DECOR_EDITOR_KEY))||{}}catch{}
  DECOR.filter(d=>d.category==='Сторож').forEach(d=>{
    guardDecorLayouts[d.name]={...DEFAULT_GUARD_DECOR_LAYOUT,...(guardDecorLayouts[d.name]||{})};
  });
  const HOUSE_DECOR_EDITOR_KEY='fish-farm-house-decor-layouts-v1';
  const DEFAULT_HOUSE_DECOR_LAYOUT={x:76,y:43,width:100,height:100,size:100};
  let houseDecorLayouts={};
  try{houseDecorLayouts=JSON.parse(localStorage.getItem(HOUSE_DECOR_EDITOR_KEY))||{}}catch{}
  if(houseDecorLayouts['Навес']&&!houseDecorLayouts['Легкий дом'])houseDecorLayouts['Легкий дом']=houseDecorLayouts['Навес'];
  DECOR.filter(d=>d.category==='Дом').forEach(d=>{
    houseDecorLayouts[d.name]={...DEFAULT_HOUSE_DECOR_LAYOUT,...(houseDecorLayouts[d.name]||{})};
  });
  const WATERFALL_DECOR_EDITOR_KEY='fish-farm-waterfall-decor-layouts-v1';
  const DEFAULT_WATERFALL_DECOR_LAYOUT={x:11,y:37,width:100,height:100,size:100};
  let waterfallDecorLayouts={};
  try{waterfallDecorLayouts=JSON.parse(localStorage.getItem(WATERFALL_DECOR_EDITOR_KEY))||{}}catch{}
  ['Водопад ручей'].forEach(name=>{
    waterfallDecorLayouts[name]={...DEFAULT_WATERFALL_DECOR_LAYOUT,...(waterfallDecorLayouts[name]||{})};
  });
  const FOUNTAIN_DECOR_EDITOR_KEY='fish-farm-fountain-decor-layouts-v1';
  const DEFAULT_FOUNTAIN_DECOR_LAYOUT={x:50,y:42,width:100,height:100,size:100};
  let fountainDecorLayouts={};
  try{fountainDecorLayouts=JSON.parse(localStorage.getItem(FOUNTAIN_DECOR_EDITOR_KEY))||{}}catch{}
  DECOR.filter(d=>d.category==='Фонтан').forEach(({name})=>{
    fountainDecorLayouts[name]={...DEFAULT_FOUNTAIN_DECOR_LAYOUT,...(fountainDecorLayouts[name]||{})};
  });
  const ADDON_SCENE_EDITOR_KEY='fish-farm-addon-scene-layouts-v1';
  const ADDON_SCENE_DEFAULTS={
    'Пчелиный улей':{x:29,y:40,width:100,height:100,size:100},
    'Дельфин':{x:66,y:54,width:100,height:100,size:100},
    'Жемчугомоллюск':{x:57,y:66,width:100,height:100,size:100},
    'Музыкальная улитка':{x:78,y:65,width:100,height:100,size:100}
  };
  let addonSceneLayouts={};
  try{addonSceneLayouts=JSON.parse(localStorage.getItem(ADDON_SCENE_EDITOR_KEY))||{}}catch{}
  Object.keys(ADDON_SCENE_DEFAULTS).forEach(name=>{
    addonSceneLayouts[name]={...ADDON_SCENE_DEFAULTS[name],...(addonSceneLayouts[name]||{})};
  });
  let playerState=null;
  const accountState=()=>playerState||state;
  const levelGreenReward=levelNumber=>Math.max(1,Math.ceil(levelNumber/20));
  let storageSaveFailed=false;
  const save=()=>{
    const account=accountState(),currentLevel=Math.floor(Math.max(0,Number(account.xp)||0)/200),previousLevel=Math.max(0,Math.floor(Number(account.levelRewardsThrough)||0));
    if(currentLevel>previousLevel){
      let reward=0;
      for(let reached=previousLevel+1;reached<=currentLevel;reached++)reward+=levelGreenReward(reached);
      account.green+=reward;
      account.levelRewardsThrough=currentLevel;
      account.messages.push({text:`Поздравляем с ${currentLevel} уровнем! Награда: ${reward} зелёных монет.`,at:Date.now(),read:false});
    }
    try{
      const snapshot=JSON.stringify(account);
      window.FishFarmerOnline?.scheduleSave(snapshot);
      localStorage.setItem(KEY,snapshot);
      storageSaveFailed=false;
      return true;
    }catch(error){
      storageSaveFailed=true;
      notify('Не удалось записать копию прогресса в браузер. Освободите место в хранилище.');
      console.error('Не удалось сохранить игру в браузере',error);
      return false;
    }
  };
  const levelInfo=()=>{const total=Math.max(0,Math.floor(accountState().xp)),level=Math.floor(total/200),needed=(level+1)*200,segment=total-level*200;return{level,current:total,needed,segment}};
  const level=()=>levelInfo().level;
  const fishBy=id=>FISH.find(f=>f.id===id);
  const isUnlocked=i=>state.unlockedCells.includes(i);
  const cellUpgrade=i=>CELL_UPGRADES[CELL_UNLOCK_ORDER.indexOf(i)-6];
  const sprite=(index,stage=2,direction=null)=>`<img class="fish-sprite fish-image fish-stage-${stage} ${direction==='left'||(!direction&&index%2)?'fish-facing-left':'fish-facing-right'}" src="assets/fish/${encodeURIComponent(FISH[index].assetName)}/${stage}.png" alt="${FISH[index].name}">`;
  const duration=seconds=>{if(seconds>=86400&&seconds%86400===0)return`${seconds/86400} дн.`;if(seconds>=3600){const hours=Math.floor(seconds/3600),minutes=Math.floor(seconds%3600/60);return`${hours} ч.${minutes?` ${minutes} мин.`:''}`}if(seconds>=60)return`${Math.floor(seconds/60)} мин.`;return`${seconds} сек.`};
  const clockDuration=seconds=>`${String(Math.floor(seconds/3600)).padStart(2,'0')}:${String(Math.floor(seconds%3600/60)).padStart(2,'0')}`;
  const remaining=seconds=>{if(seconds>=86400)return `${Math.ceil(seconds/86400)} дн.`;if(seconds>=3600)return `${Math.ceil(seconds/3600)} ч.`;if(seconds>=60)return `${Math.ceil(seconds/60)} мин.`;return `${Math.max(1,Math.ceil(seconds))} сек.`};
  const formatCountdownMs=ms=>{
    ms=Math.max(0,Number(ms)||0);
    const total=Math.ceil(ms/1000),days=Math.floor(total/86400),hours=Math.floor(total%86400/3600),minutes=Math.floor(total%3600/60),seconds=total%60;
    if(days)return `${days} дн. ${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}`;
    return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  };
  const PEARL_SELL_PRICE=4000;
  const MOLLUSK_FEED_DURATION_MS=7*24*3600*1000;
  const MOLLUSK_FEEDS={
    'Моллюскокорм':{yield:50},
    'Моллюскофрешь':{yield:80}
  };
  const HIVE_LIFETIME_MS=30*24*3600*1000;
  const DOLPHIN_LIFETIME_MS=30*24*3600*1000;
  const SNAIL_LIFETIME_MS=30*24*3600*1000;
  const SNAIL_GROWTH_BONUS=.25;
  const HONEY_CYCLE_MS=7*3600*1000;
  const BEE_TYPES={
    'Худые пчёлы':{capacity:23},
    'Толстые пчёлы':{capacity:26}
  };
  const GUARD_MAX_ACTIVITY_MS=30*24*3600*1000;
  const GUARD_FOODS={
    'Пиво':{durationMs:24*3600*1000},
    'Водка':{durationMs:3*24*3600*1000},
    'Пельмени':{durationMs:7*24*3600*1000},
    'Стейк':{durationMs:14*24*3600*1000}
  };
  const FISH_FEEDS={
    'Червяки':{durationMs:5*60*1000,message:'Червяки сократили рост рыбки на 5 минут'},
    'Жмых':{durationMs:3600*1000,message:'Жмых сократил рост рыбки на 1 час'},
    'Комбикорм':{instant:true,message:'Комбикорм мгновенно завершил рост рыбки'}
  };
  const syncMolluskProduction=()=>{
    const mollusk=state.addons?.['Жемчугомоллюск'];if(!mollusk)return;
    const now=Date.now();let changed=false;
    if(mollusk.feedVersion!==2){
      Object.assign(mollusk,{feedVersion:2,feedUntil:0,feedStartedAt:0,pearlLastAt:now,pearlPending:0,pearlProduced:0,pearlTarget:0});
      delete mollusk.pearlReadyAt;delete mollusk.pearlStartedAt;delete mollusk.pearlCycleMs;changed=true;
    }
    const target=Math.max(0,Number(mollusk.pearlTarget)||0),produced=Math.max(0,Number(mollusk.pearlProduced)||0);
    if(target>produced&&mollusk.feedUntil){
      const interval=MOLLUSK_FEED_DURATION_MS/target,last=Math.max(Number(mollusk.feedStartedAt)||0,Number(mollusk.pearlLastAt)||0),cutoff=Math.min(now,Number(mollusk.feedUntil)||0);
      const added=Math.min(target-produced,Math.max(0,Math.floor((cutoff-last)/interval)));
      if(added>0){mollusk.pearlPending=(Number(mollusk.pearlPending)||0)+added;mollusk.pearlProduced=produced+added;mollusk.pearlLastAt=last+added*interval;changed=true}
    }
    if(changed)save();
  };
  const storeResourceAmount=(batches,key,amount,capacity,prefix,at=Date.now())=>{
    const received=Math.max(0,Math.floor(Number(amount)||0));let remaining=received;
    if(!remaining)return 0;
    for(const batch of batches){const current=Math.max(0,Math.floor(Number(batch?.[key])||0));if(current>=capacity)continue;const added=Math.min(capacity-current,remaining);batch[key]=current+added;remaining-=added;if(!remaining)break}
    while(remaining>0){const value=Math.min(capacity,remaining);batches.push({id:`${prefix}-${at}-${Math.random().toString(36).slice(2,8)}`,[key]:value,collectedAt:at});remaining-=value}
    return received;
  };
  const storeHoneyKg=(kg,at=Date.now())=>storeResourceAmount(state.resources.honeyBatches,'kg',kg,HONEY_BATCH_CAPACITY,'honey',at);
  const storePearls=(qty,at=Date.now())=>storeResourceAmount(state.resources.pearlBatches,'qty',qty,PEARL_BATCH_CAPACITY,'pearls',at);
  const syncHiveProduction=()=>{
    const hive=state.addons?.['Пчелиный улей'];if(!hive)return;
    const now=Date.now();let changed=false;
    if(hive.beesVersion!==2){
      const oldStart=Number(hive.honeyStartedAt)||now,oldReady=Number(hive.honeyReadyAt)||oldStart+HONEY_CYCLE_MS,progress=Math.max(0,Math.min(1,(now-oldStart)/Math.max(1,oldReady-oldStart)));
      storeHoneyKg(Math.floor(25*progress),now);
      Object.assign(hive,{beesVersion:2,beesType:null,honeyKg:0,honeyLastAt:now});
      delete hive.honeyStartedAt;delete hive.honeyReadyAt;changed=true;
    }
    const bees=BEE_TYPES[hive.beesType];
    if(bees){
      const cutoff=Math.min(now,Number(hive.expiresAt)||now),last=Math.min(cutoff,Number(hive.honeyLastAt)||cutoff),elapsed=Math.max(0,cutoff-last),current=Math.max(0,Number(hive.honeyKg)||0),next=Math.min(bees.capacity,current+elapsed/HONEY_CYCLE_MS*bees.capacity);
      if(next!==current){hive.honeyKg=next;changed=true}
      hive.honeyLastAt=cutoff;
    }
    // Текущее дробное производство держим в памяти; оно сохраняется общим
    // минутным тиком или при любом действии игрока, а не каждую секунду.
  };
  const startDecorTimer=name=>{
    if(!isTimedDecor(name)||state.decorTimers[name])return;
    const now=Date.now();
    state.decorTimers[name]={startedAt:now,expiresAt:now+DECOR_LIFETIME_MS};
  };
  const syncTimedDecor=()=>{
    const now=Date.now();let changed=false;
    Object.entries(state.decorTimers).forEach(([name,timer])=>{
      if(!isTimedDecor(name)||Number(timer?.expiresAt)>now)return;
      const item=DECOR.find(d=>d.name===name);
      state.decorOwned=state.decorOwned.filter(owned=>owned!==name);
      delete state.decorTimers[name];
      if(item&&state.decorEquipped[item.category]===name){
        const base=DECOR.find(d=>d.category===item.category&&d.base);
        if(base){if(!state.decorOwned.includes(base.name))state.decorOwned.push(base.name);state.decorEquipped[item.category]=base.name}
        else delete state.decorEquipped[item.category];
      }
      if(decorPreviewName===name)decorPreviewName=null;
      state.messages.push({at:now,read:false,text:`Срок декорации «${name}» закончился. Её можно приобрести снова в магазине.`});
      changed=true;
    });
    if(changed)save();
  };
  Object.values(state.decorEquipped).forEach(name=>{if(state.decorOwned.includes(name))startDecorTimer(name)});
  save();
  if(state.items['Корм для рыб']){
    state.items['Червяки']=(state.items['Червяки']||0)+state.items['Корм для рыб'];
    delete state.items['Корм для рыб'];
  }
  if(state.addons?.['Сторож']&&state.guardActivityVersion!==2){
    state.guardFoodUntil=Date.now()+GUARD_MAX_ACTIVITY_MS;
    state.guardActivityVersion=2;
  }
  save();
  function syncTimedAddons(){
    const now=Date.now();let changed=false;
    const hive=state.addons?.['Пчелиный улей'];
    if(hive&&hive.expiresAt&&now>=hive.expiresAt){
      syncHiveProduction();
      storeHoneyKg(hive.honeyKg,now);
      delete state.addons['Пчелиный улей'];
      state.messages.push({at:now,read:false,text:'Срок работы пчелиного улья закончился. Улей можно купить заново в магазине.'});
      changed=true;
    }
    const dolphin=state.addons?.['Дельфин'];
    if(dolphin&&!dolphin.expiresAt){
      dolphin.boughtAt=Number(dolphin.boughtAt)||now;
      dolphin.expiresAt=dolphin.boughtAt+DOLPHIN_LIFETIME_MS;
      changed=true;
    }
    if(dolphin&&dolphin.expiresAt&&now>=dolphin.expiresAt){
      delete state.addons['Дельфин'];
      state.messages.push({at:now,read:false,text:'Срок работы дельфина закончился. Дельфина можно купить заново в магазине.'});
      changed=true;
    }else if(dolphin&&state.predator.length){
      state.predator=[];
      changed=true;
    }
    const snail=state.addons?.['Музыкальная улитка'];
    if(snail&&!snail.expiresAt){
      snail.boughtAt=Number(snail.boughtAt)||now;
      snail.boostStartedAt=Number(snail.boostStartedAt)||snail.boughtAt;
      snail.expiresAt=snail.boughtAt+SNAIL_LIFETIME_MS;
      changed=true;
    }
    if(snail&&snail.expiresAt&&now>=snail.expiresAt){
      const boostStart=Number(snail.boostStartedAt)||Number(snail.boughtAt)||snail.expiresAt-SNAIL_LIFETIME_MS;
      state.fish.forEach(entry=>{
        if(!entry)return;
        const growthEnd=Math.min(snail.expiresAt,Number(entry.pollutedAt)||snail.expiresAt);
        const overlap=Math.max(0,growthEnd-Math.max(Number(entry.at)||growthEnd,boostStart));
        entry.at-=overlap*SNAIL_GROWTH_BONUS;
      });
      delete state.addons['Музыкальная улитка'];
      state.messages.push({at:now,read:false,text:'Срок действия музыкальной улитки закончился. Ускорение роста отключено, накопленный прогресс рыб сохранён.'});
      changed=true;
    }
    if(state.addons?.['Сторож']&&state.guardFoodUntil&&now>=state.guardFoodUntil){
      state.guardFoodUntil=0;
      state.messages.push({at:now,read:false,text:'У сторожа закончилась еда. Он остаётся на ферме, но не сможет ловить воришек, пока вы его не покормите.'});
      changed=true;
    }
    if(changed)save();
  }
  const effectiveGrowthElapsed=(entry,now=Date.now())=>{if(!entry)return 0;now=Math.min(now,Number(entry.pollutedAt)||now);let elapsed=Math.max(0,now-entry.at);const snail=state.addons?.['Музыкальная улитка'];if(snail){const start=Number(snail.boostStartedAt)||Number(snail.boughtAt)||now,end=Math.min(now,Number(snail.expiresAt)||now),overlap=Math.max(0,end-Math.max(Number(entry.at)||end,start));elapsed+=overlap*SNAIL_GROWTH_BONUS}return elapsed};
  const giftGrowthElapsed=(entry,now=Date.now())=>entry?Math.max(0,Math.min(now,Number(entry.pollutedAt)||now)-entry.at):0;
  const giftGrowthPercent=(entry,gift)=>gift?Math.min(100,Math.floor(giftGrowthElapsed(entry)/1000/gift.grow*100)):0;
  const curePollution=(entry,totalMs,fishGrowth)=>{if(!entry?.pollutedAt)return false;const now=Date.now(),elapsed=()=>fishGrowth?effectiveGrowthElapsed(entry,now):giftGrowthElapsed(entry,now),frozenElapsed=elapsed();delete entry.pollutedAt;if(frozenElapsed<totalMs){let oldest=0,newest=now;for(let step=0;step<48;step++){const candidate=(oldest+newest)/2;entry.at=candidate;if(elapsed()>frozenElapsed)oldest=candidate;else newest=candidate}entry.at=newest}return true};
  for(let i=0;i<18;i++){
    const fish=state.fish[i],giftEntry=state.growingGifts[i];
    if(fish?.pollutedAt&&effectiveGrowthElapsed(fish,fish.pollutedAt)>=fishBy(fish.id).grow*1000)delete fish.pollutedAt;
    if(giftEntry?.pollutedAt&&giftGrowthElapsed(giftEntry,giftEntry.pollutedAt)>=giftBy(giftEntry.id).grow*1000)delete giftEntry.pollutedAt;
  }
  applyAbsencePollution(loadedAt);
  state.lastActiveAt=loadedAt;
  const growthRemainingMs=(entry,now=Date.now())=>{const work=Math.max(0,fishBy(entry.id).grow*1000-effectiveGrowthElapsed(entry,now)),snail=state.addons?.['Музыкальная улитка'];if(!snail)return work;const boostedTime=Math.max(0,(Number(snail.expiresAt)||now)-now),boostedCapacity=boostedTime*(1+SNAIL_GROWTH_BONUS);return work<=boostedCapacity?work/(1+SNAIL_GROWTH_BONUS):boostedTime+(work-boostedCapacity)};
  const grown=entry=>entry&&effectiveGrowthElapsed(entry)>=fishBy(entry.id).grow*1000;
  function clearCellState(i){state.trash=state.trash.filter(x=>x!==i);state.predator=state.predator.filter(x=>x!==i);delete state.trashStrength[i];delete state.trashSince[i];delete state.cleanCooldown[i];delete state.cleanUntil[i];state.cellWater[i]=100}
  const growthStage=entry=>{
    if(!entry)return 1;
    const f=fishBy(entry.id),elapsed=effectiveGrowthElapsed(entry),total=f.grow*1000;
    return elapsed>=total?3:elapsed>=total/2?2:1;
  };
  const growthPercent=entry=>Math.min(100,Math.max(0,Math.floor(effectiveGrowthElapsed(entry)/(fishBy(entry.id).grow*1000)*100)));
  const money=n=>n.toLocaleString('ru-RU');
  const wholeQuantity=(value,maximum)=>Math.max(1,Math.min(maximum,Math.floor(Number(value)||1)));
  const localDay=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  function renderFloatingDecor(){
    const layer=$('floating-decor-layer');
    if(!layer)return;

    const editorName=floatingDecorEditor?.active?floatingDecorEditor.selected:null;
    const name=editorName||decorPreviewName||state.decorEquipped['Плавучий объект'];
    const decorItem=DECOR.find(d=>d.category==='Плавучий объект'&&d.name===name&&d.image);

    if(!decorItem){
      layer.innerHTML='';
      layer.dataset.currentDecor='';
      layer.classList.remove('previewing','editing');
      return;
    }

    const layout=floatingDecorLayouts[name]||DEFAULT_FLOATING_DECOR_LAYOUT;
    const finalWidth=16*(layout.width/100)*(layout.size/100);
    const finalHeight=20*(layout.height/100)*(layout.size/100);
    const decorMotionClass=decorItem.name==='Деревянный плот'
      ?'decor-motion-raft'
      :decorItem.name==='Плавающий шаттл'
        ?'decor-motion-spaceship'
        :'decor-motion-boat';

    const isPreview=!!decorPreviewName&&!floatingDecorEditor?.active;
    const timer=state.decorTimers[name],remainingMs=timer?Math.max(0,timer.expiresAt-Date.now()):0,remainingPct=timer?Math.max(0,Math.min(100,remainingMs/DECOR_LIFETIME_MS*100)):100;
    const current=layer.querySelector('.floating-decor-motion');
    const sameDecor=current&&current.dataset.decorTitle===decorItem.name;

    if(!sameDecor){
      layer.innerHTML=`<span class="floating-decor-motion ${decorMotionClass}" aria-label="${decorItem.name}" data-decor-title="${decorItem.name}">
        <img src="${decorItem.image}" alt="${decorItem.name}" class="floating-decor-image" data-floating-decor-name="${decorItem.name}">
        <span class="guard-food-status decor-duration-status"><b></b><span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar guard-food-bar"><em></em></i></span></span>
        ${isPreview?'<button type="button" class="floating-decor-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>':''}
      </span>`;
      layer.dataset.currentDecor=decorItem.name;
    }else{
      const hasClose=!!current.querySelector('[data-cancel-decor-preview]');
      if(isPreview&&!hasClose){
        current.insertAdjacentHTML('beforeend','<button type="button" class="floating-decor-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>');
      }else if(!isPreview&&hasClose){
        current.querySelector('[data-cancel-decor-preview]')?.remove();
      }
    }

    const motion=layer.querySelector('.floating-decor-motion');
    if(motion){
      motion.style.setProperty('--floating-x',`${layout.x}%`);
      motion.style.setProperty('--floating-y',`${layout.y}%`);
      motion.style.setProperty('--floating-final-width',`${finalWidth}%`);
      motion.style.setProperty('--floating-final-height',`${finalHeight}%`);
    }
    const floatingStatus=layer.querySelector('.decor-duration-status');
    if(floatingStatus){floatingStatus.querySelector('b').textContent=timer?`Срок декора: ${formatCountdownMs(remainingMs)}`:name;floatingStatus.querySelector('em').style.width=`${remainingPct}%`}

    layer.classList.toggle('previewing',isPreview);
    layer.classList.toggle('editing',!!floatingDecorEditor?.active);
  }
  function renderSceneAddons(){
    const layer=$('addon-layer');
    if(!layer)return;
    const now=Date.now();
    const purchased=Object.keys(ADDONS).filter(name=>state.addons?.[name]&&ADDONS[name].sceneImage);

    layer.innerHTML=purchased.map(name=>{
      const addon=ADDONS[name],data=state.addons[name]||{};
      const layout=addonSceneLayouts[name]||ADDON_SCENE_DEFAULTS[name]||{x:50,y:50,width:100,height:100,size:100};
      const finalWidth=12*(layout.width/100)*(layout.size/100),finalHeight=18*(layout.height/100)*(layout.size/100);
      let status='';

      if(name==='Пчелиный улей'){
        const expiresAt=Number(data.expiresAt)||now,lifeStart=Number(data.boughtAt)||now;
        const lifePct=Math.max(0,Math.min(100,(expiresAt-now)/Math.max(1,expiresAt-lifeStart)*100));
        const bees=BEE_TYPES[data.beesType],capacity=bees?.capacity||0,honeyKg=Math.max(0,Number(data.honeyKg)||0),collectable=Math.floor(honeyKg),ready=capacity>0&&honeyKg>=capacity-.001;
        const honeyPct=capacity?Math.max(0,Math.min(100,honeyKg/capacity*100)):0;
        status=`<span class="scene-addon-status hive-status">
          <b>Срок улья: ${formatCountdownMs(expiresAt-now)}</b>
          <span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar addon-life-bar"><em style="width:${lifePct}%"></em></i></span>

          <b class="hive-honey-label">${bees?`Мёд: ${collectable} из ${capacity} кг`:'Поместите пчёл в улей'}</b>
          <span class="hive-honey-progress-row">
            <span class="honey-state ${ready?'ready':'waiting'}"><img src="assets/ресурсы/${ready?'мёд готов.png':'мёд пустой.png'}" alt="${ready?'Мёд готов к сбору':'Мёд накапливается'}"></span>
            <i class="status-bar addon-production-bar"><em style="width:${honeyPct}%"></em></i>
          </span>

        </span>`;
      }else if(name==='Дельфин'){
        const expiresAt=Number(data.expiresAt)||now,lifeStart=Number(data.boughtAt)||now;
        const lifePct=Math.max(0,Math.min(100,(expiresAt-now)/Math.max(1,expiresAt-lifeStart)*100));
        status=`<span class="scene-addon-status dolphin-status">
          <b>Срок дельфина: ${formatCountdownMs(expiresAt-now)}</b>
          <span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar addon-life-bar"><em style="width:${lifePct}%"></em></i></span>
          <b>Отгоняет хищников от рыб</b>
        </span>`;
      }else if(name==='Музыкальная улитка'){
        const expiresAt=Number(data.expiresAt)||now,lifeStart=Number(data.boughtAt)||now;
        const lifePct=Math.max(0,Math.min(100,(expiresAt-now)/Math.max(1,expiresAt-lifeStart)*100));
        status=`<span class="scene-addon-status snail-status">
          <b>Срок улитки: ${formatCountdownMs(expiresAt-now)}</b>
          <span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar addon-life-bar"><em style="width:${lifePct}%"></em></i></span>
          <b>Время роста рыб сокращено на 20%</b>
        </span>`;
      }else if(name==='Жемчугомоллюск'){
        const pending=Math.max(0,Number(data.pearlPending)||0),target=Math.max(0,Number(data.pearlTarget)||0),produced=Math.max(0,Number(data.pearlProduced)||0),feedMs=Math.max(0,(Number(data.feedUntil)||0)-now),pct=target?Math.min(100,produced/target*100):0;
        const activeFeed=MOLLUSK_FEEDS[data.activeFeed]?data.activeFeed:target===80?'Моллюскофрешь':target===50?'Моллюскокорм':'';
        const feedIcon=feedMs&&activeFeed?`<img src="assets/хозтовары/${activeFeed.toLowerCase()}.png" alt="${activeFeed}">`:'';
        const productionStatus=feedMs?'Производство жемчуга идёт':'Производство остановлено — нужен корм';
        status=`<span class="scene-addon-status pearl-status"><b>Жемчуг: ${pending} шт.</b><span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar addon-production-bar"><em style="width:${pct}%"></em></i></span><span class="mollusk-feed-line">${feedIcon}<b>Корм действует: ${formatCountdownMs(feedMs)} ${feedMs?'':'😞'}</b></span><b>${productionStatus}</b></span>`;
      }

      const hiveHitbox=name==='Пчелиный улей'
        ? '<span class="hive-hover-zone" data-collect-honey aria-label="Собрать мёд из улья" tabindex="0"></span>'
        : '';
      const pearlReady=name==='Жемчугомоллюск'&&(Number(data.pearlPending)||0)>0;
      const pearlHitbox=pearlReady?'<span class="pearl-collect-zone" data-collect-pearl aria-label="Собрать жемчуг" tabindex="0"></span>':'';
      const hiveReadyClass=name==='Пчелиный улей'&&Math.floor(Number(data.honeyKg)||0)>0?' hive-ready':'';
      const pearlReadyClass=pearlReady?' pearl-ready':'';
      const dolphinClass=name==='Дельфин'?' scene-addon-dolphin':'';
      const pearlGlowDelay=pearlReady?`--pearl-glow-delay:-${(now%4000)/1000}s;`:'';
      const hiveGlowDelay=hiveReadyClass?`--hive-glow-delay:-${(now%4400)/1000}s;`:'';
      const sceneImage=name==='Жемчугомоллюск'
        ?`assets/дополнения/жемчугомолюск/${pearlReady?'2':'1'}.png`
        :addon.sceneImage;
      return `<span class="scene-addon-object ${name==='Пчелиный улей'?'scene-addon-hive':''}${hiveReadyClass}${pearlReadyClass}${dolphinClass}" data-scene-addon="${name}" style="--addon-x:${layout.x}%;--addon-y:${layout.y}%;--addon-width:${finalWidth}%;--addon-height:${finalHeight}%;${pearlGlowDelay}${hiveGlowDelay}" ${name==='Дельфин'?'tabindex="0"':''}>
        <img src="${sceneImage}" alt="${name}" class="scene-addon-image">
        ${hiveHitbox}
        ${pearlHitbox}
        ${status}
      </span>`;
    }).join('');
    layer.classList.toggle('editing',!!addonSceneEditor?.active);
  }

  function renderWaterfallDecor(){
    const layer=$('waterfall-decor-layer');
    if(!layer)return;

    const preview=decorPreviewName&&DECOR.find(d=>d.name===decorPreviewName&&d.category==='Водопад'&&d.image);
    const name=preview?.name||state.decorEquipped['Водопад']||'Водопад ручей';
    const item=DECOR.find(d=>d.category==='Водопад'&&d.name===name&&d.image);

    if(!item){
      layer.innerHTML='';
      layer.dataset.currentWaterfall='';
      return;
    }

    const layout=waterfallDecorLayouts[name]||DEFAULT_WATERFALL_DECOR_LAYOUT;
    const finalWidth=20*(layout.width/100)*(layout.size/100);
    const finalHeight=38*(layout.height/100)*(layout.size/100);

    const isPreview=!!preview;
    const current=layer.querySelector('.waterfall-decor-object');
    const same=current&&current.dataset.waterfallName===name;

    if(!same){
      layer.innerHTML=`<span class="waterfall-decor-object" data-waterfall-name="${name}">
        <img src="${encodeURI(item.image)}" alt="${name}" class="waterfall-decor-image">
        ${isPreview?'<button type="button" class="waterfall-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>':''}
      </span>`;
      layer.dataset.currentWaterfall=name;
    }else{
      const hasClose=!!current.querySelector('[data-cancel-decor-preview]');
      if(isPreview&&!hasClose)current.insertAdjacentHTML('beforeend','<button type="button" class="waterfall-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>');
      if(!isPreview&&hasClose)current.querySelector('[data-cancel-decor-preview]')?.remove();
    }

    const object=layer.querySelector('.waterfall-decor-object');
    if(object){
      object.style.setProperty('--waterfall-x',`${layout.x}%`);
      object.style.setProperty('--waterfall-y',`${layout.y}%`);
      object.style.setProperty('--waterfall-width',`${finalWidth}%`);
      object.style.setProperty('--waterfall-height',`${finalHeight}%`);
    }
    layer.classList.toggle('previewing',isPreview);
  }

  function renderFountainDecor(){
    const layer=$('fountain-decor-layer');
    if(!layer)return;
    const preview=decorPreviewName&&DECOR.find(d=>d.name===decorPreviewName&&d.category==='Фонтан'&&d.image);
    const name=preview?.name||state.decorEquipped['Фонтан'];
    const item=DECOR.find(d=>d.category==='Фонтан'&&d.name===name&&d.image);
    if(!item){layer.innerHTML='';layer.dataset.currentFountain='';return}
    const layout=fountainDecorLayouts[name]||DEFAULT_FOUNTAIN_DECOR_LAYOUT;
    const finalWidth=18*(layout.width/100)*(layout.size/100),finalHeight=25*(layout.height/100)*(layout.size/100);
    const isPreview=!!preview,current=layer.querySelector('.fountain-decor-object'),same=current&&current.dataset.fountainName===name;
    if(!same){
      layer.innerHTML=`<span class="fountain-decor-object" data-fountain-name="${name}" aria-label="${name}"><img src="${encodeURI(item.image)}" alt="${name}" class="fountain-decor-image">${isPreview?'<button type="button" class="fountain-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>':''}</span>`;
      layer.dataset.currentFountain=name;
    }else{
      const hasClose=!!current.querySelector('[data-cancel-decor-preview]');
      if(isPreview&&!hasClose)current.insertAdjacentHTML('beforeend','<button type="button" class="fountain-preview-close" data-cancel-decor-preview aria-label="Отменить примерку">×</button>');
      if(!isPreview&&hasClose)current.querySelector('[data-cancel-decor-preview]')?.remove();
    }
    const object=layer.querySelector('.fountain-decor-object');
    if(object){object.style.setProperty('--fountain-x',`${layout.x}%`);object.style.setProperty('--fountain-y',`${layout.y}%`);object.style.setProperty('--fountain-width',`${finalWidth}%`);object.style.setProperty('--fountain-height',`${finalHeight}%`)}
    layer.classList.toggle('previewing',isPreview);
    layer.classList.toggle('editing',!!fountainDecorEditor?.active);
  }

  function renderHouseDecor(){
    const layer=$('house-decor-layer');
    if(!layer)return;

    const previewHouse=decorPreviewName&&DECOR.find(d=>d.name===decorPreviewName&&d.category==='Дом');
    const name=previewHouse?.name||state.decorEquipped['Дом'];
    const item=DECOR.find(d=>d.category==='Дом'&&d.name===name&&d.image);

    if(!item){
      layer.innerHTML='';
      layer.dataset.currentHouse='';
      return;
    }

    const layout=houseDecorLayouts[name]||DEFAULT_HOUSE_DECOR_LAYOUT;
    const finalWidth=24*(layout.width/100)*(layout.size/100);
    const finalHeight=28*(layout.height/100)*(layout.size/100);

    const current=layer.querySelector('.house-decor-object');
    const same=current&&current.dataset.houseName===name;

    if(!same){
      layer.innerHTML=`<span class="house-decor-object" data-house-name="${name}" aria-label="${name}">
        <img src="${item.image}" alt="${name}" class="house-decor-image">
        <span class="guard-food-status decor-duration-status"><b></b><span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar guard-food-bar"><em></em></i></span></span>
      </span>`;
      layer.dataset.currentHouse=name;
    }

    const object=layer.querySelector('.house-decor-object');
    if(object){
      object.style.setProperty('--house-x',`${layout.x}%`);
      object.style.setProperty('--house-y',`${layout.y}%`);
      object.style.setProperty('--house-width',`${finalWidth}%`);
      object.style.setProperty('--house-height',`${finalHeight}%`);
      const timer=state.decorTimers[name],remainingMs=timer?Math.max(0,timer.expiresAt-Date.now()):0,remainingPct=timer?Math.max(0,Math.min(100,remainingMs/DECOR_LIFETIME_MS*100)):100,status=object.querySelector('.decor-duration-status');
      if(status){status.querySelector('b').textContent=timer?`Срок декора: ${formatCountdownMs(remainingMs)}`:name;status.querySelector('em').style.width=`${remainingPct}%`}
    }
  }

  function guardImageCandidates(file){
    const names=[file];
    if(file==='сторож бендер.png')names.push('Сторож Бендер.png','сторож Бендер.png','бендер.png');
    if(file==='сторож пират.png')names.push('Сторож Пират.png','сторож Пират.png','пират.png');
    if(file==='сторож обычный.png')names.push('Сторож обычный.png','сторож.png');
    return names.map(name=>encodeURI(`assets/декорации/сторож/${name}`));
  }

  function applyGuardImageFallback(img,file){
    if(!img)return;
    const candidates=guardImageCandidates(file);
    let index=0;
    const tryNext=()=>{
      if(index>=candidates.length){
        img.onerror=null;
        return;
      }
      img.src=candidates[index++];
    };
    img.onerror=tryNext;
    tryNext();
  }

  function renderGuardDecor(){
    const layer=$('guard-decor-layer');if(!layer)return;
    if(!state.addons?.['Сторож']){layer.innerHTML='';layer.dataset.currentGuard='';return;}
    const name=state.decorEquipped['Сторож']||'Сторож';
    const item=DECOR.find(d=>d.category==='Сторож'&&d.name===name&&d.image)||DECOR.find(d=>d.name==='Сторож');
    if(!item){layer.innerHTML='';return;}
    const layout=guardDecorLayouts[name]||guardDecorLayouts['Сторож']||DEFAULT_GUARD_DECOR_LAYOUT;
    const finalWidth=11*(layout.width/100)*(layout.size/100),finalHeight=22*(layout.height/100)*(layout.size/100);
    const foodMs=Math.max(0,state.guardFoodUntil-Date.now()),foodPct=Math.max(0,Math.min(100,foodMs/GUARD_MAX_ACTIVITY_MS*100)),hungry=foodMs<=0;
    layer.innerHTML=`<span class="guard-decor-object" data-guard-name="${name}" style="--guard-x:${layout.x}%;--guard-y:${layout.y}%;--guard-width:${finalWidth}%;--guard-height:${finalHeight}%">
      <img src="" alt="" class="guard-decor-image" data-guard-file="${item.image.split('/').pop()}">
      <span class="guard-food-status">
        <b>${hungry?'Сторож хочет есть':'Еды хватит на: '+formatCountdownMs(foodMs)}</b>
        <span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar guard-food-bar"><em style="width:${foodPct}%"></em></i></span>
        <b>${hungry?'Выберите еду на складе':'Сторож охраняет ферму'}</b>
      </span>
    </span>`;
    const guardImg=layer.querySelector('.guard-decor-image');
    applyGuardImageFallback(guardImg,item.image.split('/').pop());
  }

  function cancelDecorPreview(){
    if(!decorPreviewName)return false;
    decorPreviewName=null;
    renderFloatingDecor();
    renderWaterfallDecor();
    renderFountainDecor();
    renderHouseDecor();
    applyBackgroundDecor();
    return true;
  }

  let avatarRequest=0;
  async function setAvatar(...sources){
    const request=++avatarRequest,image=$('avatar-image'),placeholder=$('avatar-placeholder');
    image.removeAttribute('src');
    image.classList.remove('visible');
    placeholder.classList.remove('hidden');
    for(const src of new Set(sources.filter(Boolean))){
      image.src=src;
      try{
        await image.decode();
        if(request!==avatarRequest)return;
        image.classList.add('visible');
        placeholder.classList.add('hidden');
        return;
      }catch{
        if(request!==avatarRequest)return;
      }
    }
    image.removeAttribute('src');
  }
  function showFriendAvatar(friend){const button=$('avatar-button'),placeholder=$('avatar-placeholder');setAvatar(friend.avatarUrl||null);placeholder.textContent=friend.avatar||'👤';button.setAttribute('aria-label',`Фотография игрока ${friend.name}`);button.title=`Фотография игрока ${friend.name}`;button.setAttribute('aria-disabled','true')}
  function restorePlayerProfile(){
    const button=$('avatar-button'),placeholder=$('avatar-placeholder'),farmName=$('farm-name'),telegramUser=window.FishFarmerOnline?.telegramUser,onlineProfile=window.FishFarmerOnline?.profile||{};
    placeholder.textContent='👩🏻‍🌾';button.removeAttribute('aria-label');button.removeAttribute('aria-disabled');
    if(telegramUser){const display=telegramUser.username?`@${telegramUser.username}`:[telegramUser.first_name,telegramUser.last_name].filter(Boolean).join(' ')||onlineProfile.display_name||'Моя ферма';farmName.textContent=display;farmName.contentEditable='false';button.title='Фотография Telegram';button.setAttribute('aria-disabled','true');setAvatar(telegramUser.photo_url,onlineProfile.photo_url);return}
    try{farmName.textContent=localStorage.getItem(FARM_NAME_KEY)||'Моя ферма'}catch{farmName.textContent='Моя ферма'}
    farmName.contentEditable='true';button.title='Выбрать фотографию';let source=null;try{source=localStorage.getItem(AVATAR_KEY)}catch{}setAvatar(source)
  }
  const DAY_NIGHT_ENABLED=false;
  function updateDayNightCycle(){const hour=new Date().getHours(),isNight=DAY_NIGHT_ENABLED&&(hour>=18||hour<6);$('world').classList.toggle('night-time',isNight)}
  updateDayNightCycle();
  setInterval(updateDayNightCycle,30000);
  restorePlayerProfile();
  function notify(msg){const itemDetail=document.querySelector('.item-detail');if(itemDetail&&msg.startsWith('Для покупки нужно')){const currency=msg.includes('зелёных')?'green':'gold',required=Number(msg.replace(/\D/g,'')),balance=currency==='green'?state.green:state.coins,name=itemDetail.querySelector('h2')?.textContent||'Товар',visual=itemDetail.querySelector('.item-detail-visual>span')?.outerHTML||'<span class="warning-item-icon">📦</span>';fundsWarning(name,visual,required,balance,currency);return}const shown=storageSaveFailed?`⚠ Прогресс не сохранён. ${msg}`:msg;$('float-text').textContent=shown;$('float-text').classList.add('show');$('notice').textContent=shown;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('float-text').classList.remove('show'),storageSaveFailed?7000:3000)}
  const TOOL_CURSORS=['pointer','feed','watercare','clean','heal','guard','resource','harvest','friend-steal','friend-predator','friend-trash'];
  function setToolCursor(tool){const world=$('world');TOOL_CURSORS.forEach(name=>world.classList.remove(`cursor-${name}`));world.classList.remove('cursor-placement');if(placing&&placementCursor){world.style.setProperty('--placement-cursor',`url("${placementCursor}") 32 32, auto`);world.classList.add('cursor-placement')}else world.classList.add(`cursor-${TOOL_CURSORS.includes(tool)?tool:'pointer'}`)}
  function prepareFishCursor(f){
    placementCursor=null;
    const visual=$('move-cursor-fish');
    visual.innerHTML=sprite(f.sprite,1,'left');
    visual.classList.add('visible');
    $('world').classList.add('item-in-hand');
    setToolCursor(mode);
  }
  function prepareMoveFishCursor(entry){const f=fishBy(entry.id),stage=growthStage(entry),visual=$('move-cursor-fish'),stageVisual=sprite(f.sprite,stage,'left');visual.innerHTML=stage===1?`<span class="move-cursor-bubble"><img class="move-cursor-bubble-image" src="assets/fish/bubble.png" alt="Пузырь"><span class="move-cursor-bubble-content">${stageVisual}</span></span>`:stageVisual;visual.classList.add('visible');$('world').classList.add('item-in-hand')}
  function prepareMoveGiftCursor(entry){const gift=giftBy(entry.id),progress=giftGrowthPercent(entry,gift),stage=progress>=100?3:progress>=50?2:1,visual=$('move-cursor-fish'),stageVisual=gift?giftStageIcon(gift,stage):'';visual.innerHTML=stage===1?`<span class="move-cursor-bubble"><img class="move-cursor-bubble-image" src="assets/fish/bubble.png" alt="Пузырь"><span class="move-cursor-bubble-content">${stageVisual}</span></span>`:stageVisual;visual.classList.add('visible');$('world').classList.add('item-in-hand')}
  function hideMoveFishCursor(){const visual=$('move-cursor-fish');visual.classList.remove('visible');visual.innerHTML='';if(!$('held-item-cursor').classList.contains('visible'))$('world').classList.remove('item-in-hand')}
  function fishMoodIcon(index,mood='happy'){
    const maskId=`fish-mood-mask-${index}`;
    const eyes='<circle cx="35" cy="39" r="7" fill="#000"/><circle cx="65" cy="39" r="7" fill="#000"/>';
    const mouth=mood==='sad'
      ?'<path d="M27 76 Q50 43 73 76" fill="none" stroke="#000" stroke-width="10" stroke-linecap="round"/>'
      :mood==='neutral'
        ?'<path d="M29 71 Q50 49 71 71" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/>'
        :'<path d="M31 67 Q50 55 69 67" fill="none" stroke="#000" stroke-width="8" stroke-linecap="round"/>';
    return `<svg class="cell-mood ${mood}" viewBox="0 0 100 100" aria-hidden="true"><defs><mask id="${maskId}"><rect width="100" height="100" fill="#fff"/>${eyes}${mouth}</mask></defs><circle cx="50" cy="50" r="43" fill="#fff" mask="url(#${maskId})"/></svg>`;
  }
  function illnessNetLines(topStart,topEnd,bottomStart,bottomEnd){
    const point=(start,end,t)=>[start[0]+(end[0]-start[0])*t,start[1]+(end[1]-start[1])*t];
    const pieces=[];
    const sections=9;
    for(let n=0;n<sections;n++){
      const from=n/sections,to=(n+1)/sections;
      const topFrom=point(topStart,topEnd,from),topTo=point(topStart,topEnd,to);
      const bottomFrom=point(bottomStart,bottomEnd,from),bottomTo=point(bottomStart,bottomEnd,to);
      pieces.push(`M${topFrom[0].toFixed(2)} ${topFrom[1].toFixed(2)}L${bottomTo[0].toFixed(2)} ${bottomTo[1].toFixed(2)}`);
      pieces.push(`M${bottomFrom[0].toFixed(2)} ${bottomFrom[1].toFixed(2)}L${topTo[0].toFixed(2)} ${topTo[1].toFixed(2)}`);
    }
    return pieces.join('');
  }
  function illnessCellOverlay(cellIndex){
    const leftNet=illnessNetLines([1,50],[50,99],[1,65],[50,114]);
    const rightNet=illnessNetLines([50,99],[99,50],[50,114],[99,65]);
    return `<svg class="cell-illness-tint" viewBox="0 0 100 116" preserveAspectRatio="none" aria-hidden="true">
      <defs><radialGradient id="illness-vignette-${cellIndex}" cx="50%" cy="50%" r="70%"><stop class="illness-gradient-center" offset="0"/><stop class="illness-gradient-middle" offset="55%"/><stop class="illness-gradient-edge" offset="100%"/></radialGradient></defs>
      <polygon class="illness-water-face" style="fill:url(#illness-vignette-${cellIndex})" points="50,1 99,50 50,99 1,50"/>
      <polygon class="illness-net-side illness-net-left" points="1,50 50,99 50,114 1,65"/>
      <polygon class="illness-net-side illness-net-right" points="50,99 99,50 99,65 50,114"/>
      <path class="illness-net-mesh" d="${leftNet}${rightNet}"/>
      <path class="illness-side-edge" d="M99 50L99 65L50 114L1 65L1 50 M50 99V114"/>
      <path class="illness-top-edge" d="M50 1L99 50L50 99L1 50Z"/>
    </svg>`;
  }
  function showHeldItemCursor(name){const visual=$('held-item-cursor'),info=ITEM_INFO[name];if(!info)return;hideMoveFishCursor();visual.innerHTML=info[0];visual.classList.add('visible');$('world').classList.add('item-in-hand')}
  function hideHeldItemCursor(){const visual=$('held-item-cursor');visual.classList.remove('visible');visual.innerHTML='';if(!$('move-cursor-fish').classList.contains('visible'))$('world').classList.remove('item-in-hand')}
  function levelWarning(f){document.querySelector('.level-warning')?.remove();$('window-body').insertAdjacentHTML('beforeend',`<div class="detail level-warning"><h2>Недостаточный уровень</h2><div class="level-warning-content"><div class="level-warning-fish">${sprite(f.sprite)}</div><p>Вы пока не можете купить «<b>${f.name}</b>».</p><p>Ваш уровень: <strong>${level()}</strong></p><p>Необходимый уровень: <strong>${f.level}</strong></p></div><div class="detail-actions"><button data-level-ok>ОК</button></div></div>`)}
  function fundsWarning(name,visual,required,balance,currency){document.querySelector('.funds-warning')?.remove();const green=currency==='green',currencyName=green?'зелёных монет':'золотых монет',coinIcon=green?'22':'21';$('window-body').insertAdjacentHTML('beforeend',`<div class="detail level-warning funds-warning"><h2>Недостаточно монет</h2><div class="level-warning-content"><div class="level-warning-fish">${visual}</div><p>Не хватает ${currencyName} для покупки «<b>${name}</b>».</p><p class="warning-currency-row">У вас: <img class="warning-coin" src="assets/главный экран иконки/${coinIcon}.png" alt=""><strong>${money(balance)}</strong></p><p class="warning-currency-row">Необходимо: <img class="warning-coin" src="assets/главный экран иконки/${coinIcon}.png" alt=""><strong>${money(required)}</strong></p></div><div class="detail-actions"><button data-funds-ok>ОК</button></div></div>`)}
  function combinedFundsWarning(name,visual,gold,green){document.querySelector('.funds-warning')?.remove();const rows=[];if(state.coins<gold)rows.push(`<p class="warning-currency-row">Золотые: <img class="warning-coin" src="assets/главный экран иконки/21.png" alt=""><strong>${money(state.coins)} / ${money(gold)}</strong></p>`);if(state.green<green)rows.push(`<p class="warning-currency-row">Зелёные: <img class="warning-coin" src="assets/главный экран иконки/22.png" alt=""><strong>${money(state.green)} / ${money(green)}</strong></p>`);$('window-body').insertAdjacentHTML('beforeend',`<div class="detail level-warning funds-warning" role="alertdialog" aria-modal="true"><h2>Недостаточно монет</h2><div class="level-warning-content"><div class="level-warning-fish">${visual}</div><p>Не хватает валюты для покупки «<b>${name}</b>».</p>${rows.join('')}</div><div class="detail-actions"><button data-funds-ok>ОК</button></div></div>`)}
  function saveGiftDecorLayouts(){try{localStorage.setItem(GIFT_DECOR_EDITOR_KEY,JSON.stringify(giftDecorLayouts))}catch{}}
  function renderGiftDecor(){const layer=$('gift-decor-layer');if(!layer)return;layer.innerHTML=GIFTS.filter(g=>state.placedGiftDecor[g.id]||giftDecorEditorActive&&g.id===giftDecorEditorSelected).map(g=>{const l=giftDecorLayouts[g.id];return `<span class="placed-gift-decor ${giftDecorEditorActive&&g.id===giftDecorEditorSelected?'editing':''}" data-placed-gift="${g.id}" style="--gift-x:${l.x}%;--gift-y:${l.y}%;--gift-size:${l.size/100}">${g.icon}</span>`}).join('')}
  function updateGiftDecorEditor(){const select=$('gift-decor-editor-select'),layout=giftDecorLayouts[giftDecorEditorSelected];if(!select||!layout)return;select.innerHTML=GIFTS.map(g=>`<option value="${g.id}" ${g.id===giftDecorEditorSelected?'selected':''}>${g.name}</option>`).join('');$('gift-decor-size-value').textContent=`${layout.size}%`;$('gift-decor-position-value').textContent=`X ${Math.round(layout.x)} · Y ${Math.round(layout.y)}`;renderGiftDecor()}
  function render(){
    syncTimedDecor();
    applyBackgroundDecor();
    syncHiveProduction();
    syncTimedAddons();
    syncMolluskProduction();
    state.unlocked=Math.max(6,Math.min(18,state.unlocked||6));
    while(state.unlockedCells.length<state.unlocked){const next=CELL_UNLOCK_ORDER.find(i=>!state.unlockedCells.includes(i));if(next===undefined)break;state.unlockedCells.push(next)}
    const account=accountState(),profileAccount=visitingFriendId?state:account,profileTotal=Math.max(0,Math.floor(Number(profileAccount.xp)||0)),profileLevel=Math.floor(profileTotal/200),profileNeeded=(profileLevel+1)*200,profileSegment=profileTotal-profileLevel*200,unread=account.messages.filter(m=>!m.read).length;$('coins').textContent=money(profileAccount.coins);$('green').textContent=money(profileAccount.green);$('level').textContent=profileLevel;$('xp-fill').style.width=Math.min(100,profileSegment/200*100)+'%';$('xp-value').textContent=`${money(profileTotal)}/${money(profileNeeded)}`;$('mail-count').textContent=unread;$('mail-count').classList.toggle('hidden',!unread);$('messages').setAttribute('aria-label',unread?`Почта: ${unread} новых`:'Почта: новых писем нет');
    const tilesHtml=state.fish.map((entry,i)=>{
      const baseLayout=defaultCellLayout(i),x=baseLayout.x,y=baseLayout.y,cellWidth=baseLayout.width,cellHeight=baseLayout.height;
      const giftEntry=state.growingGifts[i],gift=giftEntry?giftBy(giftEntry.id):null,giftElapsed=giftEntry?giftGrowthElapsed(giftEntry)/1000:0,giftProgress=giftGrowthPercent(giftEntry,gift),giftDone=giftProgress>=100;
      let content='';
      const locked=!isUnlocked(i);
      if(locked){const upgrade=cellUpgrade(i),next=CELL_UNLOCK_ORDER.find(cell=>!isUnlocked(cell)),canBuy=i===next&&upgrade&&level()>=upgrade.level,title=upgrade?`Клетка ${i+1}: ${money(upgrade.gold)} золотых + ${upgrade.green} зелёных, уровень ${upgrade.level}`:'Закрытая клетка',offset=lilyOffsets[i]||{x:0,y:0,size:100},selected=lilyEditor.active&&String(lilyEditor.selected)===String(i),lilyAttrs=`data-lily-index="${i}" style="--lily-x:${offset.x||0}px;--lily-y:${offset.y||0}px;--lily-scale:${(offset.size||100)/100}"`;content=`<span class="lock-mark grid-lock ${canBuy?'grid-buy':''} ${selected?'lily-selected':''}" ${lilyAttrs} title="${title}"><img src="assets/${canBuy?'buy':'unavailable'}.png" alt="${canBuy?'Купить клетку':'Клетка недоступна'}"></span>`}
      else if(gift){const left=Math.max(0,gift.grow-giftElapsed),health=Math.max(0,Math.round(Number.isFinite(giftEntry.health)?giftEntry.health:100)),healthHue=Math.round(health*1.2),giftStage=giftDone?3:giftProgress>=50?2:1,giftVisual=giftStage===1?`<span class="gift-bubble"><img class="gift-bubble-image" src="assets/fish/bubble.png" alt="Пузырь">${giftStageIcon(gift,1)}</span>`:giftStageIcon(gift,giftStage);content=`${giftEntry.pollutedAt?illnessCellOverlay(i):''}<span class="growing-gift gift-growth-stage-${giftStage} ${giftDone?'ready':''}">${giftVisual}</span>${giftEntry.pollutedAt?fishMoodIcon(i,'sad'):''}<span class="fish-status gift-status"><b>Здоровье ${health}%</b><span class="status-bar-with-icon"><img src="assets/hp.png" alt=""><i class="status-bar health-bar" style="--health-hue:${healthHue}"><em style="width:${health}%"></em></i></span><b>Прогресс [${giftEntry.pollutedAt?'остановлен':giftDone?'готово':remaining(left)}] ${giftProgress}%</b><span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar growth-bar"><em style="width:${giftProgress}%"></em></i></span></span>`}
      else if(entry){const f=fishBy(entry.id),stage=growthStage(entry),fishImage=sprite(f.sprite,stage,'left'),waterHalf=stage===1?'':`<span class="fish-water-half" aria-hidden="true">${fishImage}</span>`,growth=growthPercent(entry),left=growthRemainingMs(entry),health=Math.max(0,Math.round(entry.health)),healthHue=Math.round(health*1.2),feedName=FISH_FEEDS[pendingItem]?pendingItem:'Червяки',missingItem=mode==='feed'&&!(state.items[feedName]>0)?`У вас нет: ${feedName}`:'';content=`${entry.pollutedAt?illnessCellOverlay(i):''}<span class="animal growth-stage-${stage} ${stage===3?'ready':''}">${stage===1?`<span class="fish-bubble"><img src="assets/fish/bubble.png" alt="Пузырь">${fishImage}</span>`:fishImage}${waterHalf}</span>${entry.pollutedAt?fishMoodIcon(i,'sad'):''}<span class="fish-status"><b>Здоровье ${health}%</b><span class="status-bar-with-icon"><img src="assets/hp.png" alt=""><i class="status-bar health-bar" style="--health-hue:${healthHue}"><em style="width:${health}%"></em></i></span><b>Прогресс [${entry.pollutedAt?'остановлен':stage===3?'готово':remaining(left/1000)}] ${growth}%</b><span class="status-bar-with-icon"><img src="assets/progres.png" alt=""><i class="status-bar growth-bar"><em style="width:${growth}%"></em></i></span></span>${state.cleanUntil[i]>Date.now()?`<img class="water-purifier-status-icon" src="assets/water purifier.png" alt="Вода очищена">`:``}${missingItem?`<span class="missing-tool-item"><strong>✕</strong><small>${missingItem}</small></span>`:''}`}
      else content='';
      if(state.trash.includes(i)){const dirtyFor=Math.max(0,Date.now()-(state.trashSince[i]||Date.now())),warning=dirtyFor>=30*60000?'Рыбка может заболеть':'Безопасный период: '+remaining((30*60000-dirtyFor)/1000);content+=`<span class="hazard trash-hazard" title="${warning}"><img src="assets/garbage.png" alt=""></span>`}
      if(state.predator.includes(i))content+='<span class="hazard predator-hazard"><img src="assets/predatory fish.png" alt="Хищная рыба"></span>';
      const healthTarget=entry||giftEntry;
      const illnessClass=healthTarget?.pollutedAt?'illness-green':'';
      const waterEffect='';
      return `<button class="tile ${locked?'locked':''} ${illnessClass} ${state.cleanUntil[i]>Date.now()?'purified':''} ${cellEditor.active&&String(cellEditor.selected)===String(i)?'cell-selected':''}" data-cell="${i}" style="--x:${x}%;--y:${y}%;--cell-width:${cellWidth}%;--cell-height:${cellHeight}%"><span class="cell-stack">${waterEffect}${content}</span><span class="cell-editor-number">${i+1}</span><span class="cell-hit-area" aria-hidden="true"></span></button>`;
    }).join('');
    const cellCenter=cellIndex=>{const row=Math.floor(cellIndex/6),col=cellIndex%6;return[621+(col-row)*191.5,150+(col+row)*86,cellIndex]};
    const allCellCenters=Array.from({length:18},(_,cellIndex)=>cellCenter(cellIndex));
    const occupiedCenters=allCellCenters.filter(([, ,cellIndex])=>state.fish[cellIndex]);
    const conditionCenters=allCellCenters.filter(([, ,cellIndex])=>(state.fish[cellIndex]||state.growingGifts[cellIndex])?.pollutedAt);
    const healthConditionColor=()=> '#34AD4B';
    const previewHealthLevels=conditionCenters.map(()=>100);
    const conditionDefs=previewHealthLevels.map((health,index)=>{
      const color=healthConditionColor();
      const cellY=conditionCenters[index][1],sideTopY=cellY-108,sideBottomY=cellY+86;
      return `<linearGradient id="condition-cell-${index}" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#15b813"/><stop offset="50%" stop-color="#22c083" stop-opacity=".4"/><stop offset="100%" stop-color="#27d5df"/></linearGradient><linearGradient id="condition-side-${index}" gradientUnits="userSpaceOnUse" x1="0" y1="${sideTopY}" x2="0" y2="${sideBottomY}"><stop offset="0%" stop-color="#15b813"/><stop offset="100%" stop-color="#27d5df"/></linearGradient>`;
    }).join('');
    const conditionCellKeys=new Set(conditionCenters.map(([x,y])=>`${x}:${y}`));
    const conditionSurfaces=conditionCenters.map(([cellX,cellY],index)=>{
      const leftX=cellX-191.5,rightX=cellX+191.5,topY=cellY-86,bottomY=cellY+86;
      return `<polygon data-condition-health="${previewHealthLevels[index]}" fill="url(#condition-cell-${index})" points="${cellX},${topY} ${rightX},${cellY} ${cellX},${bottomY} ${leftX},${cellY}"/>`;
    }).join('');
    const conditionFaceParts=conditionCenters.map(([cellX,cellY],index)=>{
      const color=healthConditionColor(),leftX=cellX-191.5,rightX=cellX+191.5,topY=cellY-86,bottomY=cellY+86,upperY=cellY-22,upperBottomY=bottomY-22;
      const hasLowerLeft=conditionCellKeys.has(`${cellX-191.5}:${cellY+86}`);
      const hasLowerRight=conditionCellKeys.has(`${cellX+191.5}:${cellY+86}`);
      const lowerLeftFace=hasLowerLeft?'':`<polygon fill="url(#condition-side-${index})" fill-opacity=".85" points="${leftX},${upperY} ${cellX},${upperBottomY} ${cellX},${bottomY} ${leftX},${cellY}"/>`;
      const lowerRightFace=hasLowerRight?'':`<polygon fill="url(#condition-side-${index})" fill-opacity=".85" points="${cellX},${upperBottomY} ${rightX},${upperY} ${rightX},${cellY} ${cellX},${bottomY}"/>`;
      const lowerLeftLine=hasLowerLeft?'':`<path d="M${leftX},${upperY}L${cellX},${upperBottomY}L${cellX},${bottomY}L${leftX},${cellY}Z"/>`;
      const lowerRightLine=hasLowerRight?'':`<path d="M${cellX},${upperBottomY}L${rightX},${upperY}L${rightX},${cellY}L${cellX},${bottomY}Z"/>`;
      return {
        fills:`<g data-condition-health="${previewHealthLevels[index]}"><polygon fill="url(#condition-side-${index})" fill-opacity=".85" points="${cellX},${topY-22} ${leftX},${upperY} ${leftX},${cellY} ${cellX},${topY}"/><polygon fill="url(#condition-side-${index})" fill-opacity=".85" points="${cellX},${topY-22} ${rightX},${upperY} ${rightX},${cellY} ${cellX},${topY}"/>${lowerLeftFace}${lowerRightFace}</g>`,
        lines:`<g fill="none" stroke="#fff" stroke-opacity="1" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M${cellX},${topY-22}L${leftX},${upperY}L${leftX},${cellY}L${cellX},${topY}Z"/><path d="M${cellX},${topY-22}L${rightX},${upperY}L${rightX},${cellY}L${cellX},${topY}Z"/>${lowerLeftLine}${lowerRightLine}</g>`
      };
    });
    const conditionFaces=conditionFaceParts.map(part=>part.fills).join('');
    const conditionFrameLines=conditionFaceParts.map(part=>part.lines).join('');
    const conditionOverlay=`<svg class="pond-condition-preview" viewBox="0 0 1774 1050" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${conditionDefs}</defs>${conditionSurfaces}</svg>`;
    const conditionFacesOverlay=`<svg class="pond-condition-faces-preview" viewBox="0 0 1774 1050" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs>${conditionDefs}</defs>${conditionFaces}<g class="pond-condition-frame-lines">${conditionFrameLines}</g></svg>`;
    const previewFishHtml=occupiedCenters.map(([fishX,fishY,cellIndex])=>{
      const entry=state.fish[cellIndex],fish=fishBy(entry.id),previewStage=growthStage(entry);
      const fishSrc=`assets/fish/${encodeURIComponent(fish.assetName)}/${previewStage}.png`;
      const fishVisual=previewStage===1
        ? `<span class="pond-preview-bubble"><img class="pond-preview-bubble-image" src="assets/fish/bubble.png" alt=""><img class="pond-preview-baby" src="${fishSrc}" alt=""></span>`
        : `<img class="pond-preview-grown" src="${fishSrc}" alt="">`;
      return `<span class="pond-preview-fish pond-preview-stage-${previewStage}" data-preview-fish="${cellIndex+1}" style="--fish-left:${fishX/17.74}%;--fish-top:${fishY/10.5}%">${fishVisual}</span>`;
    }).join('');
    const giftCenters=allCellCenters.filter(([, ,cellIndex])=>state.growingGifts[cellIndex]);
    const previewGiftHtml=giftCenters.map(([giftX,giftY,cellIndex])=>{
      const entry=state.growingGifts[cellIndex],gift=giftBy(entry.id);
      if(!gift)return '';
      const progress=giftGrowthPercent(entry,gift);
      const stage=progress>=100?3:progress>=50?2:1;
      const src=encodeURI(`assets/подарки/${gift.name}/${stage}.png`);
      const visual=stage===1
        ? `<span class="pond-preview-bubble"><img class="pond-preview-bubble-image" src="assets/fish/bubble.png" alt=""><img class="pond-preview-baby" src="${src}" alt="${gift.name}"></span>`
        : `<img class="pond-preview-grown" src="${src}" alt="${gift.name}">`;
      return `<span class="pond-preview-fish pond-preview-gift pond-preview-stage-${stage}" data-preview-gift="${cellIndex+1}" style="--fish-left:${giftX/17.74}%;--fish-top:${giftY/10.5}%">${visual}</span>`;
    }).join('');
    const waterEffectCenters=allCellCenters.filter(([, ,cellIndex])=>state.fish[cellIndex]||state.growingGifts[cellIndex]);
    const previewWaterHtml=waterEffectCenters.map(([waterX,waterY,cellIndex])=>{
      const fishEntry=state.fish[cellIndex],giftEntry=state.growingGifts[cellIndex],gift=giftEntry?giftBy(giftEntry.id):null;
      const giftProgress=giftGrowthPercent(giftEntry,gift);
      const waterStage=fishEntry?growthStage(fishEntry):giftProgress>=100?3:giftProgress>=50?2:1;
      return `<span class="pond-preview-water-anchor pond-preview-stage-${waterStage}" style="--fish-left:${waterX/17.74}%;--fish-top:${waterY/10.5}%"><span class="pond-preview-water"></span></span>`;
    }).join('');
    /* Сохранённый шаблон покупаемого очистителя: 380×380, центр клетки, Y −3.2%. */
    const savedWaterImprovementLayout={width:380,height:380,yOffsetPercent:-3.2};
    /* Зафиксированный шаблон опасностей: эти координаты используются при их появлении в любой клетке. */
    const SAVED_HAZARD_LAYOUT={
      predator:{x:94,y:-10.5,width:138,height:93},
      trash:{x:-22,y:34.2,width:123.2,height:96.8}
    };
    const predatorPreviewHtml=state.predator.map(cellIndex=>cellCenter(cellIndex)).map(([hazardX,hazardY,hazardIndex])=>{
      const originalY=hazardY-22,rightX=hazardX+191.5,bottomY=originalY+86,depth=22,clipId=`predator-own-fence-${hazardIndex}`;
      const ownFace=`<polygon points="${hazardX},${bottomY} ${rightX},${originalY} ${rightX},${originalY+depth} ${hazardX},${bottomY+depth}"/>`;
      return `<span class="pond-predator-cell" style="z-index:${Math.round(hazardY)}"><span class="pond-preview-predator" data-preview-predator="${hazardIndex+1}" style="--hazard-left:${(hazardX+SAVED_HAZARD_LAYOUT.predator.x)/17.74}%;--hazard-top:${(hazardY+SAVED_HAZARD_LAYOUT.predator.y)/10.5}%"><img src="assets/predatory fish.png" alt=""></span><svg class="pond-predator-own-fence" viewBox="0 0 1774 1050" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="${clipId}">${ownFace}</clipPath></defs><image href="assets/cel2-blue-grid.svg?v=predator-own-fence" width="1774" height="1050" clip-path="url(#${clipId})"/><path d="M${hazardX},${bottomY}L${rightX},${originalY}"/></svg></span>`;
    }).join('');
    /* Итоговый порядок: сетка -> хищник -> рыба -> вода -> мусор -> сетка только по силуэту мусора. */
    const trashPreviewHtml=state.trash.map(cellIndex=>cellCenter(cellIndex)).map(([trashX,trashY,trashIndex])=>{
      const cellY=trashY-22,leftX=trashX-191.5,rightX=trashX+191.5,bottomY=cellY+86,depth=22;
      const trashCenterX=trashX+SAVED_HAZARD_LAYOUT.trash.x,trashCenterY=trashY+SAVED_HAZARD_LAYOUT.trash.y;
      const trashX0=trashCenterX-SAVED_HAZARD_LAYOUT.trash.width/2,trashY0=trashCenterY-SAVED_HAZARD_LAYOUT.trash.height/2;
      const faceClipId=`trash-final-face-${trashIndex}`,maskId=`trash-final-mask-${trashIndex}`;
      const faces=`<polygon points="${leftX},${cellY} ${trashX},${bottomY} ${trashX},${bottomY+depth} ${leftX},${cellY+depth}"/><polygon points="${trashX},${bottomY} ${rightX},${cellY} ${rightX},${cellY+depth} ${trashX},${bottomY+depth}"/>`;
      return `<span class="pond-trash-cell"><span class="pond-preview-trash" data-preview-trash="${trashIndex+1}" style="--trash-left:${trashCenterX/17.74}%;--trash-top:${trashCenterY/10.5}%"><img src="assets/garbage.png" alt=""></span><svg class="pond-trash-final-grid" viewBox="0 0 1774 1050" preserveAspectRatio="xMidYMid meet"><defs><clipPath id="${faceClipId}">${faces}</clipPath><mask id="${maskId}" maskUnits="userSpaceOnUse" x="${trashX0}" y="${trashY0}" width="${SAVED_HAZARD_LAYOUT.trash.width}" height="${SAVED_HAZARD_LAYOUT.trash.height}" style="mask-type:alpha"><image href="assets/garbage.png" x="${trashX0}" y="${trashY0}" width="${SAVED_HAZARD_LAYOUT.trash.width}" height="${SAVED_HAZARD_LAYOUT.trash.height}" preserveAspectRatio="none"/></mask></defs><g clip-path="url(#${faceClipId})" mask="url(#${maskId})"><image href="assets/cel2-blue-grid.svg?v=trash-final-grid" width="1774" height="1050" opacity=".42"/><g>${conditionFaces}</g><g class="pond-condition-frame-lines">${conditionFrameLines}</g></g></svg></span>`;
    }).join('');
    const lowerFenceFaces=allCellCenters.map(([cellX,lowerCenterY])=>{
      const cellY=lowerCenterY-22,leftX=cellX-191.5,rightX=cellX+191.5,topY=cellY-86,bottomY=cellY+86,depth=22;
      return `<polygon points="${leftX},${cellY} ${cellX},${bottomY} ${cellX},${bottomY+depth} ${leftX},${cellY+depth}"/><polygon points="${cellX},${bottomY} ${rightX},${cellY} ${rightX},${cellY+depth} ${cellX},${bottomY+depth}"/>`;
    }).join('');
    const lowerFenceEdges=allCellCenters.map(([cellX,lowerCenterY])=>{
      const cellY=lowerCenterY-22,leftX=cellX-191.5,rightX=cellX+191.5,bottomY=cellY+86,depth=22;
      return `<path d="M${leftX},${cellY}L${cellX},${bottomY}L${rightX},${cellY}"/><path d="M${leftX},${cellY+depth}L${cellX},${bottomY+depth}L${rightX},${cellY+depth}"/>`;
    }).join('');
    const lowerFenceOverlay=`<svg class="pond-lower-fence-overlay" viewBox="0 0 1774 1050" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><defs><clipPath id="pond-lower-fence-clip">${lowerFenceFaces}</clipPath></defs><image class="pond-lower-fence-mesh" href="assets/cel2-blue-grid.svg?v=lower-fence-source" width="1774" height="1050" clip-path="url(#pond-lower-fence-clip)"/><g class="pond-lower-fence-edges">${lowerFenceEdges}</g></svg>`;
    const nextLockedCell=CELL_UNLOCK_ORDER.find(cellIndex=>!isUnlocked(cellIndex));
    const lockedLilyMarkup=([lilyX,lilyY,cellIndex],isBuy)=>{const offset=lilyOffsets[cellIndex]||{x:0,y:0},image=isBuy?'buy.png':'unavailable.png';return `<span class="pond-lily ${isBuy?'pond-buy-marker':''}" data-lily-index="${cellIndex}" style="--lily-left:${lilyX/17.74}%;--lily-top:${lilyY/10.5}%;--lily-x:${offset.x||0}px;--lily-y:${offset.y||0}px;--lily-scale:1"><img src="assets/${image}" alt=""></span>`};
    const lockedCells=allCellCenters.filter(([, ,cellIndex])=>!isUnlocked(cellIndex));
    const liliesHtml=lockedCells.filter(([, ,cellIndex])=>cellIndex!==nextLockedCell).map(cell=>lockedLilyMarkup(cell,false)).join('');
    const buyHtml=lockedCells.filter(([, ,cellIndex])=>cellIndex===nextLockedCell).map(cell=>lockedLilyMarkup(cell,true)).join('');
    const waterImprovementCenters=allCellCenters.filter(([, ,cellIndex])=>{const fish=state.fish[cellIndex],giftEntry=state.growingGifts[cellIndex],gift=giftEntry?giftBy(giftEntry.id):null;return fish?grown(fish):gift&&giftGrowthElapsed(giftEntry)>=gift.grow*1000});
    const waterImprovementsHtml=waterImprovementCenters.map(([effectX,effectY])=>`<span class="pond-water-improvement" style="--effect-left:${effectX/17.74}%;--effect-top:${effectY/10.5}%"><img src="assets/water improvement.png" alt=""></span>`).join('');
    $('pond').innerHTML=`<img class="pond-grid-base" src="assets/cel2-blue-grid.svg?v=visible-white-lines-1-6" alt="" aria-hidden="true">${conditionOverlay}<span class="pond-lilies" aria-hidden="true">${liliesHtml}</span><span class="pond-water-improvements" aria-hidden="true">${waterImprovementsHtml}</span><span class="pond-predator-preview" aria-hidden="true">${predatorPreviewHtml}</span><span class="pond-fish-preview" aria-hidden="true">${previewFishHtml}${previewGiftHtml}</span><span class="pond-trash-preview" aria-hidden="true">${trashPreviewHtml}</span>${lowerFenceOverlay}${conditionFacesOverlay}<span class="pond-water-preview" aria-hidden="true">${previewWaterHtml}</span><span class="pond-buy-layer" aria-hidden="true">${buyHtml}</span>${tilesHtml}`;

    applyHazardEditorLayouts();
    applyFishLayouts();
    applyWaterFxLayout();
    if(fishEditor.active)updateFishSelection();
    document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('active',b.dataset.tool===mode));
    setToolCursor(mode);
    renderFloatingDecor();
    renderSceneAddons();
    renderGiftDecor();
    renderWaterfallDecor();
    renderFountainDecor();
    renderHouseDecor();
    renderGuardDecor();
    if(!$('underwater-world').classList.contains('hidden'))renderUnderwaterCreatures();
  }
  const nestedDialogSelector='.detail,.auction-confirm,.auction-result,.lottery-result';
  function topDetail(){
    return [...$('window-body').querySelectorAll(nestedDialogSelector)].at(-1);
  }
  function preventBackgroundDialogAction(event){
    const top=topDetail();
    if(top&&!top.contains(event.target)){
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
  $('window-body').addEventListener('pointerdown',preventBackgroundDialogAction,true);
  $('window-body').addEventListener('click',preventBackgroundDialogAction,true);
  function close(){
    $('shade').classList.add('hidden');
    $('window').classList.remove('compact-window','lottery-window','auction-window');
    detail=null;
    if(pendingItem)showHeldItemCursor(pendingItem);else hideHeldItemCursor();
    if(lastFocus?.isConnected)lastFocus.focus();
    lastFocus=null;
  }
  function open(title,body){
    if($('shade').classList.contains('hidden'))lastFocus=document.activeElement;
    hideHeldItemCursor();
    $('window').classList.remove('compact-window','lottery-window','auction-window');
    $('window-title').textContent=title;
    $('window-body').innerHTML=body;
    $('shade').classList.remove('hidden');
    requestAnimationFrame(()=>{
      if(!$('shade').classList.contains('hidden')&&!topDetail())$('window').focus();
    });
  }
  function dismissTopDetail(){
    const top=topDetail();
    if(!top)return false;
    if(top.matches('.auction-result')){
      auctionSession=null;
      auctionLobby();
      return true;
    }
    let returnFocus=top._returnFocus;
    if(top.matches('.lottery-result')){
      const retry=top.closest('.lottery-panel')?.querySelector('[data-lottery-retry]');
      if(retry){retry.disabled=false;returnFocus=retry}
    }
    top.remove();
    requestAnimationFrame(()=>{
      if($('shade').classList.contains('hidden'))return;
      const previous=topDetail();
      if(returnFocus?.isConnected&&!returnFocus.disabled&&(previous||$('window')).contains(returnFocus)){
        returnFocus.focus();
      }else{
        (previous||$('window')).focus();
      }
    });
    return true;
  }
  let dialogTitleSequence=0;
  const detailObserver=new MutationObserver(records=>{
    for(const node of records.flatMap(record=>[...record.addedNodes])){
      if(!(node instanceof HTMLElement)||!node.isConnected)continue;
      const panels=node.matches(nestedDialogSelector)?[node]:node.querySelectorAll(nestedDialogSelector);
      for(const panel of panels){
        panel._returnFocus=document.activeElement;
        if(!panel.hasAttribute('role'))panel.setAttribute('role','dialog');
        panel.setAttribute('aria-modal','true');
        const title=panel.querySelector('h2');
        if(title){
          if(!title.id)title.id=`dialog-title-${++dialogTitleSequence}`;
          panel.setAttribute('aria-labelledby',title.id);
        }
        panel.tabIndex=-1;
        requestAnimationFrame(()=>{
          if(!$('shade').classList.contains('hidden')&&panel===topDetail())panel.focus();
        });
      }
    }
  });
  detailObserver.observe($('window-body'),{childList:true,subtree:true});
  function initCatalogScroll(){requestAnimationFrame(()=>{
    const catalog=document.querySelector('.catalog'),track=document.querySelector('.catalog-scrollbar'),thumb=document.querySelector('.catalog-scroll-thumb');
    if(!catalog||!track||!thumb)return;
    const update=()=>{const max=catalog.scrollHeight-catalog.clientHeight,trackRoom=track.clientHeight;const requestedHeight=Math.max(48,Math.round(trackRoom*catalog.clientHeight/catalog.scrollHeight)),thumbHeight=Math.min(trackRoom,requestedHeight);thumb.style.height=thumbHeight+'px';thumb.style.top=(max?catalog.scrollTop/max*Math.max(0,trackRoom-thumbHeight):0)+'px'};
    catalog.addEventListener('scroll',update);window.addEventListener('resize',update,{once:true});
    track.addEventListener('pointerdown',e=>{if(e.target===thumb)return;const r=track.getBoundingClientRect();catalog.scrollTop=((e.clientY-r.top)/r.height)*catalog.scrollHeight-catalog.clientHeight/2});
    track.addEventListener('keydown',e=>{const step=Math.max(60,catalog.clientHeight*.2);if(e.key==='ArrowDown')catalog.scrollTop+=step;else if(e.key==='ArrowUp')catalog.scrollTop-=step;else if(e.key==='PageDown')catalog.scrollTop+=catalog.clientHeight;else if(e.key==='PageUp')catalog.scrollTop-=catalog.clientHeight;else if(e.key==='Home')catalog.scrollTop=0;else if(e.key==='End')catalog.scrollTop=catalog.scrollHeight;else return;e.preventDefault();update()});
    thumb.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      const room=track.getBoundingClientRect().height-thumb.getBoundingClientRect().height;
      const max=catalog.scrollHeight-catalog.clientHeight;
      if(room<=0||max<=0)return;
      e.preventDefault();
      thumb.setPointerCapture(e.pointerId);
      const startY=e.clientY,startTop=catalog.scrollTop;
      const move=ev=>{
        if(ev.pointerId===e.pointerId)catalog.scrollTop=startTop+(ev.clientY-startY)*max/room;
      };
      thumb.addEventListener('pointermove',move);
      thumb.addEventListener('lostpointercapture',()=>thumb.removeEventListener('pointermove',move),{once:true});
    });
    update();
  })}
  function shop(tab=activeTab){syncTimedAddons();syncTimedDecor();activeTab=tab;detail=null;const tabs=`<div class="tabs">${CATS.map(t=>`<button data-tab="${t}" class="${t===tab?'active':''}">${t}</button>`).join('')}</div>`;
    let items=[];
    if(tab==='Рыбы')items=FISH.map(f=>({name:f.name,icon:f.icon,sprite:f.sprite,price:f.cost,growth:f.grow,green:f.greenCost,kind:'fish',id:f.id,level:f.level}));
    if(tab==='Декорации')items=DECOR.filter(d=>!state.decorOwned.includes(d.name)&&!(d.category==='Сторож'&&d.base)).map(d=>({name:d.name,icon:d.icon,price:d.price,green:d.green||0,kind:'decor',id:d.name,category:d.category}));
    if(tab==='Хозтовары')items=['Червяки','Жмых','Комбикорм','Моллюскокорм','Моллюскофрешь','Худые пчёлы','Толстые пчёлы','Пиво','Водка','Пельмени','Стейк','Очиститель воды','Защита от хищников'].map(name=>({name,icon:ITEM_INFO[name][0],price:ITEM_INFO[name][1],green:ITEM_INFO[name][4]||0,kind:'supply',id:name}));
    if(tab==='Дополнения')items=Object.entries(ADDONS).map(([name,a])=>({name,icon:a.icon,price:a.gold||0,green:a.green||0,kind:'addon',id:name}));
    if(tab==='Подарки')items=GIFTS.slice().sort((a,b)=>{
      const aGreen=!!a.green,bGreen=!!b.green;
      if(aGreen!==bGreen)return aGreen?1:-1;
      return (aGreen?a.green:a.gold)-(bGreen?b.green:b.gold);
    }).map(g=>({name:g.name,icon:g.icon,price:g.gold||0,green:g.green||0,kind:'gift',id:g.id}));
    if(tab==='За друзей')items=GIFTS.filter(g=>(state.giftReady[g.id]||0)>0).map(g=>({name:g.name,icon:g.icon,kind:'friendgift',id:g.id,category:`Готово: ${state.giftReady[g.id]} шт.`}));
    const cards=items.map(p=>{
      const visual=Number.isInteger(p.sprite)?sprite(p.sprite):p.icon;
      if(p.kind==='fish')return `<button class="product" data-product="${p.kind}:${p.id}"><span class="product-icon">${visual}</span><b>${p.name}</b>${p.price?`<span class="price product-currency"><img src="assets/главный экран иконки/21.png" alt=""> ${money(p.price)}</span>`:''}${p.green?`<span class="price product-currency green"><img src="assets/главный экран иконки/22.png" alt=""> ${money(p.green)}</span>`:''}${p.level>level()?`<small>Уровень ${p.level}</small>`:''}</button>`;
      const prices=`${p.price?`<span class="price product-currency"><img src="assets/главный экран иконки/21.png" alt=""> ${money(p.price)}</span>`:''}${p.green?`<span class="price product-currency green"><img src="assets/главный экран иконки/22.png" alt=""> ${money(p.green)}</span>`:''}`;
      return `<button class="product unified-product ${p.kind==='addon'?'addon-product':''} ${p.kind==='supply'?'supply-product':''}" data-product="${p.kind}:${p.id}"><span class="product-icon">${visual}</span><b>${p.name}</b><small class="product-meta-slot">${p.category||'&nbsp;'}</small><span class="product-price-slot">${prices}</span><small class="product-level-slot">${p.level>level()?`Уровень ${p.level}`:'&nbsp;'}</small></button>`;
    }).join('');
    const empty=tab==='За друзей'&&!cards?'<div class="storage-empty">Готовых подарков пока нет.</div>':cards;
    open('Магазин',tabs+`<div class="catalog-shell"><div class="catalog">${empty}</div><div class="catalog-scrollbar" role="scrollbar" tabindex="0" aria-label="Прокрутка каталога" aria-controls="window-body" aria-orientation="vertical"><div class="catalog-scroll-thumb"></div></div></div>`);initCatalogScroll();
  }
  function giftFriendChooser(gift){
    document.querySelector('.detail')?.remove();
    $('window-body').insertAdjacentHTML('beforeend',`<div class="detail gift-friend-dialog"><button class="detail-close" data-dismiss>×</button><h2>Подарить: ${gift.name}</h2><div class="gift-friend-list">${FRIENDS.map(friend=>`<button class="gift-friend-card" data-select-gift-friend="${friend.id}" data-gift-id="${gift.id}"><span>${friend.avatar}</span><b>${friend.name}</b><small>${friend.level} уровень</small></button>`).join('')}</div><p class="gift-friend-note">За успешную отправку вы получите <b>+5 опыта</b>.</p><div class="detail-actions"><button data-dismiss>Отмена</button></div></div>`);
  }
  function giftSendConfirmation(gift,friend){
    document.querySelector('.detail')?.remove();
    $('window-body').insertAdjacentHTML('beforeend',`<div class="detail gift-send-confirm"><h2>Подтвердите отправку</h2><div class="gift-send-summary"><span class="gift-send-visual">${gift.icon}</span><p>Подарить «<b>${gift.name}</b>» игроку <b>${friend.name}</b>?</p><p>После отправки подарок будет списан со склада.</p></div><div class="detail-actions"><button data-confirm-gift-send="${gift.id}" data-friend-id="${friend.id}">Подарить</button><button data-back-to-friends="${gift.id}">Отказаться</button></div></div>`);
  }
  function product(kind,id){
    document.querySelector('.detail')?.remove();
    syncTimedAddons();
    if(kind==='gift'||kind==='friendgift'){
      const gift=giftBy(id);if(!gift)return;
      if(kind==='friendgift'){
        $('window-body').insertAdjacentHTML('beforeend',`<div class="detail item-detail"><button class="detail-close" data-dismiss>×</button><h2>${gift.name}</h2><div class="item-detail-content"><div class="item-detail-visual"><span>${gift.icon}</span><p>Готово: <b>${state.giftReady[gift.id]||0} шт.</b></p></div><div class="item-description"><h3>Что сделать с подарком?</h3><p>Отправьте подарок другу или оставьте себе — тогда он сразу появится на главном экране.</p></div></div><div class="detail-actions"><button data-gift-friend="${gift.id}">Отправить другу</button><button data-gift-self="${gift.id}">Оставить себе</button><button data-dismiss>Отказаться</button></div></div>`);return;
      }
      const priceIcon=gift.green?'22':'21',price=gift.green||gift.gold;
      $('window-body').insertAdjacentHTML('beforeend',`<div class="detail item-detail gift-item-detail"><button class="detail-close" data-dismiss>×</button><h2>${gift.name}</h2><div class="item-detail-content"><div class="item-detail-visual"><span>${gift.icon}</span><div class="item-prices"><div><img src="assets/главный экран иконки/${priceIcon}.png" alt=""><b>${money(price)}</b></div></div></div><div class="item-description"><h3>Описание</h3><p>${gift.description}</p><p>${gift.direct?'Можно сразу подарить или оставить себе.':`Время роста: <b>${duration(gift.grow)}</b>. Опыт при сборе: <b>+${gift.xp}</b>.`}</p></div></div><div class="detail-actions"><button data-buy-gift="${gift.id}"><img src="assets/главный экран иконки/${priceIcon}.png" alt=""> Купить</button><button data-dismiss>Отказаться</button></div></div>`);return;
    }
    if(kind==='fish'){
      const f=fishBy(id);detail=f;
      const growth=clockDuration(f.grow),dual=f.cost&&f.greenCost,primaryGreen=!f.cost&&f.greenCost;
      const buyButtons=dual?`<button data-buy-fish="${f.id}" data-currency="gold"><img src="assets/главный экран иконки/21.png" alt=""> Купить</button><button data-buy-fish="${f.id}" data-currency="green"><img src="assets/главный экран иконки/22.png" alt=""> Купить</button>`:`${f.cost?`<button data-buy-fish="${f.id}" data-currency="gold"><img src="assets/главный экран иконки/21.png" alt=""> Купить</button>`:''}${f.greenCost?`<button data-buy-fish="${f.id}" data-currency="green"><img src="assets/главный экран иконки/22.png" alt=""> Купить</button>`:''}`;
      const detailPrice=`${f.cost?`<span><img src="assets/главный экран иконки/21.png" alt=""><strong data-detail-gold>${money(f.cost)}</strong></span>`:''}${f.greenCost?`<span><img src="assets/главный экран иконки/22.png" alt=""><strong data-detail-green>${money(f.greenCost)}</strong></span>`:''}`;
      const xpRows=dual?`<p class="fish-xp-row"><span>При покупке за</span><img src="assets/главный экран иконки/22.png" alt="зелёную монету"><span>— опыт за улов:</span><b>+${f.greenXp}</b></p><p class="fish-xp-row"><span>При покупке за</span><img src="assets/главный экран иконки/21.png" alt="золотую монету"><span>— опыт за улов:</span><b>+${f.xp}</b></p>`:`<p>Опыт за улов: <b>+${f.greenCost?f.greenXp:f.xp}</b></p>`;
      const panel=`<div class="detail"><button class="detail-close" data-dismiss>×</button><h2>${f.name}</h2><div class="detail-content"><div class="detail-visual"><div class="detail-icon">${sprite(f.sprite)}</div><div class="detail-price ${dual?'dual-price':''}">${detailPrice}</div><input class="fish-quantity" data-fish-quantity type="number" min="1" max="20" value="1" aria-label="Количество рыб"><small>укажите кол-во</small></div><div class="detail-stats">${SCIENTIFIC[f.id]?`<p class="scientific"><i>${SCIENTIFIC[f.id]}</i></p>`:''}<p>Время роста: <b>${growth}</b></p><p>Улов: <b>${f.yieldKg} кг</b></p><p>Цена за кг.: <b>${money(f.priceKg)} монет</b></p><p class="fish-catch-price">Цена за улов: <img src="assets/главный экран иконки/21.png" alt="золотые монеты"><b>${money(f.sell)}</b></p>${xpRows}<p>Нужный уровень: <b>${f.level}</b></p></div></div><div class="detail-actions">${buyButtons}<button data-dismiss>Отказаться</button></div></div>`;
      $('window-body').insertAdjacentHTML('beforeend',panel);return;
    }
    let info=ITEM_INFO[id],price=info?.[1]||0,greenPrice=kind==='supply'?(info?.[4]||0):0,icon=info?.[0]||'📦',description=info?.[2]||'',effect=info?.[3]||'';
    if(kind==='decor'){const d=DECOR.find(x=>x.name===id);if(!d)return;if(d.category==='Сторож'&&!state.addons['Сторож']){plain('Сторож не нанят','<p>Сначала наймите сторожа за 8 зелёных монет в разделе магазина «Дополнения». После этого его костюмы станут доступны.</p><button class="action-button" data-open-shop="Дополнения">Перейти в дополнения</button>');return}icon=d.icon;price=d.price;greenPrice=d.green||0;description=`Категория: ${d.category}. Украшение для изменения внешнего вида вашей фермы.`;const xp=DECOR_XP[id];effect=isTimedDecor(id)?`Декорация действует 30 дней с момента первой установки.${xp?` Покупка за золотые монеты даёт ${xp.gold} опыта${xp.green?`, за зелёные — ${xp.green} опыта`:''}.`:''}`:'После покупки декорация добавится в коллекцию и будет установлена.'}
    if(kind==='addon'){const addon=ADDONS[id];if(!addon)return;icon=addon.icon;price=addon.gold||0;greenPrice=addon.green||0;description=addon.description;effect=addon.effect}
    if(!info&&kind!=='decor'&&kind!=='addon'){notify('Описание товара пока недоступно');return}
    const separatePrices=kind==='addon'||kind==='decor'||(kind==='supply'&&greenPrice>0);
    const buttons=kind==='friend'?'<button data-unavailable>Продолжить</button>':price&&greenPrice&&!separatePrices?`<button data-buy-item="${kind}:${id}" data-currency="both" data-price="${greenPrice}"><img src="assets/главный экран иконки/21.png" alt=""><img src="assets/главный экран иконки/22.png" alt=""> Купить</button>`:`${price?`<button data-buy-item="${kind}:${id}" data-currency="gold"><img src="assets/главный экран иконки/21.png" alt=""> Купить</button>`:''}${greenPrice?`<button data-buy-item="${kind}:${id}" data-currency="green" data-price="${greenPrice}"><img src="assets/главный экран иконки/22.png" alt=""> Купить</button>`:''}`;
    const priceRows=`${price?`<div><img src="assets/главный экран иконки/21.png" alt=""><b ${kind==='supply'?'data-item-gold':''}>${money(price)}</b></div>`:''}${greenPrice?`<div><img src="assets/главный экран иконки/22.png" alt=""><b ${kind==='supply'?'data-item-green':''}>${money(greenPrice)}</b></div>`:''}`;
    const previewItem=kind==='decor'?DECOR.find(d=>d.name===id):null;const previewButton=previewItem&&['Дом','Плавучий объект','Водопад','Фонтан'].includes(previewItem.category)?`<button class="addon-preview-button" data-preview-decor="${id}">Примерить</button>`:'';
    const quantityControl=kind==='supply'&&!BEE_TYPES[id]?`<input class="fish-quantity" data-item-quantity data-item-unit="${price}" data-item-green-unit="${greenPrice}" type="number" min="1" max="99" value="1" aria-label="Количество товара"><small>укажите кол-во</small>`:kind==='supply'&&BEE_TYPES[id]?'<small class="single-pack-note">Продаётся по 1 шт.</small>':'';
    $('window-body').insertAdjacentHTML('beforeend',`<div class="detail item-detail"><button class="detail-close" data-dismiss>×</button><h2>${id}</h2><div class="item-detail-content"><div class="item-detail-visual"><span>${icon}</span><div class="item-prices">${priceRows||'<b>Бесплатно</b>'}</div>${quantityControl}</div><div class="item-description"><h3>Что это за товар?</h3><p>${description}</p><h3>Что он даёт?</h3><p>${effect}</p>${previewButton}</div></div><div class="detail-actions">${buttons}<button data-dismiss>Отказаться</button></div></div>`);
    if(kind==='decor'&&DECOR.find(d=>d.name===id)?.category==='Сторож')requestAnimationFrame(()=>repairGuardProductImages($('window-body')));
  }
  function purchaseSuccess(f,qty,total,currency){document.querySelector('.detail')?.remove();const label=qty>1?`${f.name} × ${qty}`:f.name,cost=currency==='both'?`<img src="assets/главный экран иконки/21.png" alt=""><strong>${money(f.cost*qty)}</strong><img src="assets/главный экран иконки/22.png" alt=""><strong>${money(f.greenCost*qty)}</strong>`:`<img src="assets/главный экран иконки/${currency==='green'?'22':'21'}.png" alt=""><strong>${money(total)}</strong>`;$('window-body').insertAdjacentHTML('beforeend',`<div class="detail purchase-success fish-purchase-success"><h2>${label}</h2><div class="purchase-success-body"><div class="purchase-success-visual purchase-fish">${sprite(f.sprite)}</div><div class="purchase-message"><div class="purchase-copy"><p>Вы совершили успешную покупку!</p><p>Рыба добавлена на склад.</p></div><p class="purchase-cost-label">Стоимость покупки:</p><div class="purchase-total">${cost}</div></div></div><div class="detail-actions"><button data-purchase-ok>ОК</button></div></div>`)}
  function itemPurchaseSuccess(name,icon,total,currency,xp=0){document.querySelector('.detail')?.remove();const cost=currency==='both'?`<img src="assets/главный экран иконки/21.png" alt=""><strong>${money(total.gold)}</strong><img src="assets/главный экран иконки/22.png" alt=""><strong>${money(total.green)}</strong>`:`<img src="assets/главный экран иконки/${currency==='green'?'22':'21'}.png" alt=""><strong>${money(total)}</strong>`,baseName=name.replace(/ × \d+$/,''),isInventoryItem=!!(FISH_FEEDS[baseName]||MOLLUSK_FEEDS[baseName]||GUARD_FOODS[baseName]||BEE_TYPES[baseName]),destination=isInventoryItem?'Товар доступен через кнопку «Инвентарь инструментов» в нижнем меню.':'Товар добавлен в ваши покупки.';$('window-body').insertAdjacentHTML('beforeend',`<div class="detail purchase-success"><h2>${name}</h2><div class="purchase-success-body"><div class="purchase-success-visual purchase-item-icon">${icon}</div><div class="purchase-message"><div class="purchase-copy"><p>Вы совершили успешную покупку!</p><p>${destination}</p></div><p class="purchase-cost-label">Стоимость покупки:</p><div class="purchase-total">${cost}</div>${xp?`<p class="purchase-xp">Получено опыта: <strong>+${xp}</strong></p>`:''}</div></div><div class="detail-actions"><button data-purchase-ok>ОК</button></div></div>`)}
  function consumePendingItem(){if(!pendingItem||!state.items[pendingItem])return false;state.items[pendingItem]--;if(state.items[pendingItem]<=0)delete state.items[pendingItem];return true}
  function finishPendingItem(message){const name=pendingItem,remainingCount=name?(state.items[name]||0):0;if(remainingCount>0){showHeldItemCursor(name);notify(`${message}. Осталось: ${remainingCount}`)}else{pendingItem=null;mode='pointer';hideHeldItemCursor();notify(message)}}
  function purchaseLockedCell(i){const upgrade=cellUpgrade(i),next=CELL_UNLOCK_ORDER.find(cell=>!isUnlocked(cell));if(!upgrade)return;if(i!==next){notify('Сначала откройте предыдущую клетку');return}if(level()<upgrade.level){open('Клетка недоступна',`<div class="cooldown-message"><h2>Для клетки ${upgrade.number} нужен ${upgrade.level} уровень</h2><p>Ваш текущий уровень: <b>${level()}</b></p><button class="action-button" data-close-window>ОК</button></div>`);$('window').classList.add('compact-window');return}if(state.coins<upgrade.gold||state.green<upgrade.green){open('Недостаточно монет',`<div class="cooldown-message"><h2>Клетка ${upgrade.number}</h2><p>Нужно: <b>${money(upgrade.gold)}</b> золотых и <b>${money(upgrade.green)}</b> зелёных монет.</p><p>У вас: <b>${money(state.coins)}</b> золотых и <b>${money(state.green)}</b> зелёных.</p><button class="action-button" data-close-window>ОК</button></div>`);$('window').classList.add('compact-window');return}open('Открыть новую клетку?',`<div class="cooldown-message"><h2>Клетка ${upgrade.number}</h2><p>Будет списано <b>${money(upgrade.gold)}</b> золотых и <b>${money(upgrade.green)}</b> зелёных монет.</p><div class="detail-actions"><button data-confirm-cell-purchase="${i}">Купить</button><button data-close-window>Отказаться</button></div></div>`);$('window').classList.add('compact-window')}
  const FRIEND_ACTION_LIMIT=2;
  function friendActionRecord(type){
    const account=accountState(),day=new Date().toLocaleDateString('en-CA'),key=`${day}:${visitingFriendId}`;
    account.friendActionLimits=account.friendActionLimits||{};account.friendActionLimits[key]=account.friendActionLimits[key]||{};
    const used=Math.max(0,Number(account.friendActionLimits[key][type])||0);
    return{used,remaining:Math.max(0,FRIEND_ACTION_LIMIT-used),spend(){if(used>=FRIEND_ACTION_LIMIT)return false;account.friendActionLimits[key][type]=used+1;return true}}
  }
  function spendFriendAction(type,label){const record=friendActionRecord(type);if(!record.spend()){notify(`Лимит «${label}» для этого друга на сегодня исчерпан: ${FRIEND_ACTION_LIMIT} действия`);return null}return FRIEND_ACTION_LIMIT-record.used-1}
  function friendCellClick(i){
    const target=state.fish[i]||state.growingGifts[i],account=accountState();
    const reward=(amount,message)=>{account.xp+=amount;save();render();notify(`${message}: +${amount} опыта`)};
    if(mode==='pointer'){notify(target?'Выберите действие в нижнем меню':'Эта клетка пуста');return}
    if(mode==='watercare'){
      if(!target){notify('Здесь нет рыбки или подарка');return}if(!target.pollutedAt){notify('Эта клетка не загрязнена');return}
      const actionsLeft=spendFriendAction('watercare','Оздоровление воды');if(actionsLeft===null)return;const fish=state.fish[i],gift=state.growingGifts[i],totalMs=fish?fishBy(fish.id).grow*1000:giftBy(gift.id).grow*1000;curePollution(target,totalMs,!!fish);reward(5,`Вода друга оздоровлена. Осталось: ${actionsLeft}`);return
    }
    if(mode==='clean'){if(!state.trash.includes(i)){notify('В этой клетке нет мусора');return}const actionsLeft=spendFriendAction('clean','Уборка мусора');if(actionsLeft===null)return;state.trash=state.trash.filter(cell=>cell!==i);delete state.trashStrength[i];delete state.trashSince[i];state.cellWater[i]=100;reward(5,`Мусор убран. Осталось: ${actionsLeft}`);return}
    if(mode==='heal'){if(!target){notify('Здесь нет рыбки');return}if(!target.sick&&(target.health??100)>=100){notify('Рыбка здорова');return}const actionsLeft=spendFriendAction('heal','Лечение рыбы');if(actionsLeft===null)return;target.health=100;target.sick=false;delete target.sickAt;reward(7,`Рыбка друга вылечена. Осталось: ${actionsLeft}`);return}
    if(mode==='guard'){if(!state.predator.includes(i)){notify('В этой клетке нет хищника');return}const actionsLeft=spendFriendAction('remove-predator','Удаление хищника');if(actionsLeft===null)return;state.predator=state.predator.filter(cell=>cell!==i);reward(10,`Хищник прогнан. Осталось: ${actionsLeft}`);return}
    if(mode==='friend-steal'){
      const entry=state.fish[i];if(!entry){notify('В этой клетке нет рыбки');return}if(!grown(entry)){notify('Можно украсть только полностью выросшую рыбку');return}if(state.trash.includes(i)||state.predator.includes(i)){notify('Сначала уберите опасность из клетки');return}
      const actionsLeft=spendFriendAction('steal','Кража рыбы');if(actionsLeft===null)return;const fish=fishBy(entry.id),guardActive=!!state.addons?.['Сторож']&&(Number(state.guardFoodUntil)||0)>Date.now();if(guardActive&&Math.random()<.5){const fine=Math.min(account.coins,Math.max(1,Math.round(fish.sell*.5)));account.coins-=fine;save();render();notify(`Сторож поймал вас! Рыбка осталась у друга, штраф: ${money(fine)} монет. Попыток осталось: ${actionsLeft}`);return}if(!Array.isArray(account.catches[fish.id]))account.catches[fish.id]=[];account.catches[fish.id].push({value:fish.sell,xp:0,currency:entry.purchaseCurrency||'gold',stolen:true});state.fish[i]=null;clearCellState(i);state.messages.push({at:Date.now(),read:false,text:`С вашей фермы украли рыбку «${fish.name}».`});save();render();notify(`${fish.name} украдена и добавлена на склад. Попыток осталось: ${actionsLeft}`);return
    }
    if(mode==='friend-predator'){if(!target){notify('Хищника можно подкинуть только в занятую клетку');return}if(state.predator.includes(i)){notify('В этой клетке уже есть хищник');return}if(state.trash.includes(i)){notify('В клетке уже есть мусор');return}const actionsLeft=spendFriendAction('predator','Подкинуть хищника');if(actionsLeft===null)return;state.predator.push(i);save();render();notify(`Хищник подкинут другу. Осталось: ${actionsLeft}`);return}
    if(mode==='friend-trash'){if(!target){notify('Мусор можно подкинуть только в занятую клетку');return}if(state.trash.includes(i)){notify('В этой клетке уже есть мусор');return}if(state.predator.includes(i)){notify('В клетке уже есть хищник');return}const actionsLeft=spendFriendAction('trash','Подкинуть мусор');if(actionsLeft===null)return;state.trash.push(i);state.trashStrength[i]=6;state.trashSince[i]=Date.now();save();render();notify(`Мусор подкинут другу. Осталось: ${actionsLeft}`);return}
  }
  function cellClick(i){if(visitingFriendId){friendCellClick(i);return}if(!isUnlocked(i)){purchaseLockedCell(i);return}
    const growingGift=state.growingGifts[i];
    if(mode==='harvest'&&growingGift){const gift=giftBy(growingGift.id),done=gift&&giftGrowthElapsed(growingGift)>=gift.grow*1000;if(!done){notify(growingGift.pollutedAt?'Рост подарка остановлен — сначала используйте «Оздоровление воды»':'Подарок ещё растёт');return}if((Number.isFinite(growingGift.health)?growingGift.health:100)<=50){notify('Подарок в плохом состоянии — сначала используйте бесплатное «Лечение»');return}if(state.trash.includes(i)){notify('Сначала уберите мусор из клетки с подарком');return}if(state.predator.includes(i)){notify('Сначала прогоните хищника');return}state.giftReady[gift.id]=(state.giftReady[gift.id]||0)+1;state.growingGifts[i]=null;state.xp+=gift.xp;save();render();notify(`${gift.name} выращен: +${gift.xp} опыта`);return}
    if(mode==='resource'&&growingGift){notify('Подарки собираются белой рукой — выберите «Вылов и сбор»');return}
    if(placingGift){const gift=giftBy(placingGift);if(!gift||!state.giftSeeds[gift.id]){placingGift=null;hideHeldItemCursor();render();notify('Этого подарка больше нет на складе');return}if(state.fish[i]||state.growingGifts[i]){notify('Эта клетка уже занята');return}state.growingGifts[i]={id:gift.id,at:Date.now(),health:100,sick:false};state.giftSeeds[gift.id]--;if(state.giftSeeds[gift.id]<=0)delete state.giftSeeds[gift.id];placingGift=null;hideHeldItemCursor();save();render();notify(`${gift.name} помещён в клетку`);return}
    if(placing){
      if(state.fish[i]||state.growingGifts[i]){notify('Эта клетка уже занята — выберите свободную клетку');return}
      const f=fishBy(placing);
      if(!f||!state.inventory[placing]){placing=null;placementCursor=null;hideMoveFishCursor();render();notify('Этой рыбы больше нет на складе');return}
      const premium=placingCurrency==='green';
      const premiumAvailable=state.inventoryGreen[placing]||0,goldAvailable=(state.inventory[placing]||0)-premiumAvailable;
      if(premium&&!premiumAvailable||!premium&&!goldAvailable){placing=null;hideMoveFishCursor();render();notify('Выбранная партия рыб закончилась');return}
      if(premium){state.inventoryGreen[placing]--;if(state.inventoryGreen[placing]<=0)delete state.inventoryGreen[placing]}
      state.fish[i]={id:f.id,at:Date.now(),health:100,sick:false,purchaseCurrency:premium?'green':'gold'};
      state.inventory[placing]--;if(state.inventory[placing]<=0)delete state.inventory[placing];
      const premiumRemaining=state.inventoryGreen[placing]||0;
      const batchRemaining=premium?premiumRemaining:Math.max(0,(state.inventory[placing]||0)-premiumRemaining);
      save();
      if(batchRemaining>0){
        placingQty=batchRemaining;
        render();
        prepareFishCursor(f);
        notify(`${f.name} размещена. Осталось для посадки: ${batchRemaining}`);
      }else{
        placing=null;placementCursor=null;placingQty=0;hideMoveFishCursor();render();notify(f.name+' размещена в пруду!');
      }
      return;
    }
    if(mode==='watercare'){
      const target=state.fish[i]||state.growingGifts[i];
      if(!target){notify('Здесь нет рыбки или подарка');return}
      if(!target.pollutedAt){notify('Эта клетка не загрязнена');return}
      const fish=state.fish[i],gift=state.growingGifts[i],totalMs=fish?fishBy(fish.id).grow*1000:giftBy(gift.id).grow*1000;
      curePollution(target,totalMs,!!fish);save();render();notify('Вода оздоровлена — рост продолжился');return;
    }
    if(growingGift&&(mode==='pointer'||FISH_FEEDS[pendingItem])){if(FISH_FEEDS[pendingItem]){notify('Подарки кормом не растут — оставьте угощение рыбкам!');return}const gift=giftBy(growingGift.id),done=gift&&giftGrowthElapsed(growingGift)>=gift.grow*1000;notify(growingGift.pollutedAt?'Рост подарка остановлен — используйте «Оздоровление воды»':done?'Выберите нижний инструмент «Вылов и сбор»':'Подарок ещё растёт');return}
    if(FISH_FEEDS[pendingItem]){const fish=state.fish[i],giftEntry=state.growingGifts[i],feed=FISH_FEEDS[pendingItem];if(!fish&&!giftEntry){notify('Выберите клетку с рыбкой');return}if(giftEntry){notify('Подарки кормом не растут — оставьте угощение рыбкам!');return}if(fish.pollutedAt){notify('Рост остановлен из-за загрязнения — сначала используйте «Оздоровление воды»');return}if(grown(fish)){notify('Рыбка уже полностью выросла — корм не израсходован');return}consumePendingItem();if(feed.instant)fish.at=Date.now()-fishBy(fish.id).grow*1000;else fish.at-=feed.durationMs;save();finishPendingItem(feed.message);render();return}
    if(GUARD_FOODS[pendingItem]){notify('Перенесите выбранную еду на сторожа');return}
    if(MOLLUSK_FEEDS[pendingItem]){notify('Перенесите выбранный корм на жемчугомоллюска');return}
    if(BEE_TYPES[pendingItem]){notify('Перенесите выбранных пчёл на пчелиный улей');return}
    if(pendingItem==='Очиститель воды'){if(!state.fish[i]&&!state.growingGifts[i]){notify('Выберите клетку с рыбкой или подарком');return}consumePendingItem();state.trash=state.trash.filter(x=>x!==i);delete state.trashStrength[i];delete state.trashSince[i];state.cleanUntil[i]=Date.now()+12*3600*1000;state.cellWater[i]=100;save();finishPendingItem('Клетка защищена от мусора на 12 часов');render();return}
    if(mode==='clean'){if(!state.trash.includes(i)){notify('В этой клетке нет мусора');return}state.trash=state.trash.filter(x=>x!==i);delete state.trashStrength[i];delete state.trashSince[i];delete state.cleanCooldown[i];state.cellWater[i]=100;save();render();notify(state.fish[i]?.sick?'Мусор убран, но рыбку ещё нужно вылечить':'Мусор полностью убран');return}
    if(mode==='guard'){if(!state.predator.includes(i)){notify('Здесь нет хищника');return}state.predator=state.predator.filter(x=>x!==i);save();render();notify('Хищник прогнан!');return}
    if(mode==='heal'){const target=state.fish[i]||state.growingGifts[i];if(!target){notify('Здесь нет рыбки или подарка');return}if(!target.sick&&(Number.isFinite(target.health)?target.health:100)>=100){notify('Объект в клетке здоров');return}target.health=100;target.sick=false;delete target.sickAt;save();render();notify('Здоровье полностью восстановлено бесплатно');return}
    const entry=state.fish[i];
    if(mode==='harvest'){if(!entry){notify('Здесь нет рыбки');return}if(!grown(entry)){notify('Рыбка ещё растёт');return}if(state.trash.includes(i)){notify('Нельзя собрать рыбку, пока в клетке есть мусор');return}if(state.predator.includes(i)){notify('Сначала прогоните хищника');return}if(entry.sick&&entry.health<=50){notify('Рыбка болеет — сначала используйте бесплатное «Лечение»');return}const f=fishBy(entry.id),value=Math.round(f.sell*(state.cellWater[i]<40?.75:1)),catchXp=entry.purchaseCurrency==='green'?f.greenXp:f.xp;if(!Array.isArray(state.catches[f.id]))state.catches[f.id]=[];state.catches[f.id].push({value,xp:catchXp,currency:entry.purchaseCurrency||'gold'});state.fish[i]=null;clearCellState(i);save();render();notify(`${f.name}: улов перемещён на склад`);return}
    if(entry){notify(entry.pollutedAt?'Рост рыбки остановлен — используйте «Оздоровление воды»':grown(entry)?'Выберите инструмент «Вылов и сбор»':'Рыбка ещё растёт');return}
    notify('Выберите рыбку на складе');
  }
  function plain(title,content){open(title,`<div class="plain-panel">${content}</div>`)}
  function wallet(){const packs=[3,5,10,25,50,99];open('Зелёные монеты',`<div class="wallet-panel"><div class="wallet-heading"><img src="assets/главный экран иконки/23.png" alt=""><div><h2>Пополнить кошелёк</h2><p>Выберите количество зелёных монет</p></div></div><div class="coin-packs">${packs.map(amount=>`<div class="coin-pack"><img src="assets/главный экран иконки/22.png" alt=""><strong>${money(amount)}</strong><span>зелёных монет</span><button data-buy-green="${amount}">Купить</button></div>`).join('')}</div><p class="payment-note">Выбор способа оплаты будет добавлен позже.</p></div>`)}
  function quickInventory(){const names=['Червяки','Жмых','Комбикорм','Моллюскокорм','Моллюскофрешь','Худые пчёлы','Толстые пчёлы','Пиво','Водка','Пельмени','Стейк'],cards=names.filter(name=>(state.items[name]||0)>0).map(name=>{const info=ITEM_INFO[name];return`<div class="quick-tool-card"><span>${info[0]}</span><b>${name}</b><strong>× ${state.items[name]}</strong><small>${info[3]}</small><button data-use-stored="Хозтовары:${name}">Взять</button></div>`}).join('');open('Инвентарь инструментов',`<div class="quick-tools feed-picker tool-inventory-picker">${cards||'<div class="storage-empty">Хозтоваров пока нет. Купите их в магазине.</div>'}</div>`)}
  function feedPicker(){
    const feedNames=[...Object.keys(FISH_FEEDS),...Object.keys(MOLLUSK_FEEDS),...Object.keys(GUARD_FOODS)];
    const names=feedNames.filter(name=>(state.items[name]||0)>0);
    if(!names.length){notify('У вас нет корма');return}
    const cards=names.map(name=>{const info=ITEM_INFO[name];return `<div class="quick-tool-card"><span>${info[0]}</span><b>${name}</b><strong>× ${state.items[name]}</strong><small>${info[3]}</small><button data-use-stored="Хозтовары:${name}">Выбрать</button></div>`}).join('');
    open('Выберите корм',`<div class="quick-tools feed-picker">${cards}</div>`);
  }
  function renderUnderwaterCreatures(){
    const fishLayer=$('underwater-fish-layer');
    const next=Array.from({length:18},(_,cellIndex)=>{
      const fishEntry=state.fish[cellIndex],giftEntry=state.growingGifts[cellIndex];
      if(!fishEntry&&!giftEntry)return'';
      let stage=1,visual='',kind='fish',swimDirection='right';
      if(fishEntry){
        const fish=fishBy(fishEntry.id);stage=growthStage(fishEntry);swimDirection=fish.sprite%2?'left':'right';visual=sprite(fish.sprite,stage);
      }else{
        const gift=giftBy(giftEntry.id);if(!gift)return'';kind='gift';
        const progress=giftGrowthPercent(giftEntry,gift);stage=progress>=100?3:progress>=50?2:1;
        visual=`<img class="underwater-gift-image" src="${encodeURI(`assets/подарки/${gift.name}/${stage}.png`)}" alt="${gift.name}">`;
      }
      if(stage===1)visual=`<span class="underwater-stage-bubble"><img class="underwater-stage-bubble-image" src="assets/fish/bubble.png" alt="Пузырь"><span class="underwater-stage-bubble-content">${visual}</span></span>`;
      const top=10+(cellIndex*37)%72,depth=.58+((cellIndex*29)%60)/100,duration=34+(cellIndex*9)%19,delay=-((cellIndex*11)%duration);
      return `<span class="underwater-fish underwater-${kind} underwater-stage-${stage} underwater-swim-${swimDirection}" style="--swim-top:${top}%;--swim-depth:${depth};--swim-time:${duration}s;--swim-delay:${delay}s;--swim-wave:${10+(cellIndex%4)*5}px"><span class="underwater-fish-facing">${visual}</span></span>`;
    }).join('');
    if(fishLayer.dataset.contents!==next){fishLayer.innerHTML=next;fishLayer.dataset.contents=next}
  }
  function underwater(){
    const bubbles=$('underwater-bubbles');
    if(!bubbles.innerHTML)bubbles.innerHTML=Array.from({length:28},(_,i)=>`<i style="--bubble-x:${3+(i*17)%18}%;--bubble-size:${18+(i*23)%58}px;--bubble-time:${7+(i%8)*1.15}s;--bubble-delay:${-(i*.83)%9}s;--bubble-drift:${-24+(i*19)%49}px"></i>`).join('');
    renderUnderwaterCreatures();
    $('underwater-world').classList.toggle('friend-view',!!visitingFriendId);
    $('underwater-world').classList.remove('hidden');
    document.body.classList.add('underwater-open');
  }
  function leaveUnderwater(){$('underwater-world').classList.add('hidden');$('underwater-world').classList.remove('friend-view');document.body.classList.remove('underwater-open');$('underwater-fish-layer').innerHTML='';$('underwater-fish-layer').dataset.contents='';$('underwater-bubbles').innerHTML=''}
  function storage(tab='Рыбы',fishTab='Купленные'){
    const tabs=['Рыбы','Хозтовары','Дополнения','Ресурсы','Подарки'];
    let cards='',subnav='';

    if(tab==='Рыбы'){
      const fishTabs=['Купленные','Выловленные'];
      if(!fishTabs.includes(fishTab))fishTab='Купленные';

      subnav=`<div class="storage-tabs storage-fish-tabs">
        ${fishTabs.map(t=>`<button data-storage-fish-tab="${t}" class="${t===fishTab?'active':''}">${t}</button>`).join('')}
      </div>`;

      if(fishTab==='Купленные'){
        cards=FISH.map(f=>{
          const fry=state.inventory[f.id]||0;
          if(!fry)return'';
          const premium=Math.min(fry,state.inventoryGreen[f.id]||0),regular=Math.max(0,fry-premium);
          return `<div class="storage-card">
            <div class="storage-fish">${sprite(f.sprite)}</div>
            <b>${f.name}</b>
            <p>Для посадки: <strong>${fry} шт.</strong></p>
            <small class="storage-meta-slot" aria-hidden="true">&nbsp;</small>
            <div class="storage-card-footer storage-card-actions">
              ${regular?`<button data-place-fish="${f.id}" data-place-currency="gold" aria-label="Разместить рыбу, купленную за золотые монеты">Разместить</button>`:''}
              ${premium?`<button data-place-fish="${f.id}" data-place-currency="green" aria-label="Разместить рыбу, купленную за зелёные монеты">Разместить</button>`:''}
            </div>
          </div>`;
        }).join('');
      }else{
        cards=FISH.map(f=>{
          const catchValues=Array.isArray(state.catches[f.id])?state.catches[f.id]:[];
          const caught=catchValues.length;
          if(!caught)return'';
          const total=catchValues.reduce((sum,item)=>sum+(typeof item==='object'?Number(item.value)||0:Number(item)||0),0);
          return `<div class="storage-card">
            <div class="storage-fish">${sprite(f.sprite)}</div>
            <b>${f.name}</b>
            <div class="stored-catch storage-card-footer">
              <p>Выловлено: <strong>${caught} шт.</strong></p>
              <small>Стоимость: ${money(total)} монет</small>
              <label>Продать <input data-catch-quantity="${f.id}" type="number" min="1" max="${caught}" value="1"></label>
              <button data-sell-catch="${f.id}">Продать выбранное</button>
              <button data-sell-all-catch="${f.id}">Продать всё</button>
            </div>
          </div>`;
        }).join('');
      }
    }else if(tab==='Ресурсы'){
      const honeyBatches=Array.isArray(state.resources.honeyBatches)?state.resources.honeyBatches:[];
      const pearlBatches=Array.isArray(state.resources.pearlBatches)?state.resources.pearlBatches:[];
      const resourceCards=[];
      honeyBatches.forEach((batch,index)=>{
        const kg=Math.max(0,Number(batch.kg)||0),value=kg*150;
        resourceCards.push(`<div class="storage-card resource-card"><div class="storage-item-icon"><img src="assets/ресурсы/мёд склад.png" alt="Мёд"></div><b>Мёд</b><p>Партия: <strong>${kg} кг</strong></p><small class="storage-meta-slot">Стоимость: ${money(value)} монет</small><div class="resource-quantity-placeholder">Вся партия</div><div class="storage-card-footer resource-card-actions"><button data-sell-honey-batch="${index}">Продать партию</button></div></div>`);
      });
      pearlBatches.forEach((batch,index)=>{
        const qty=Math.max(0,Number(batch.qty)||0),value=qty*PEARL_SELL_PRICE;
        resourceCards.push(`<div class="storage-card resource-card pearl-resource-card"><div class="storage-item-icon"><img src="assets/ресурсы/жемчуг.png" alt="Жемчуг"></div><b>Жемчуг</b><p>Сбор: <strong>${qty} шт.</strong></p><small class="storage-meta-slot">Стоимость: ${money(value)} монет</small><div class="resource-quantity-placeholder">Весь сбор</div><div class="storage-card-footer resource-card-actions"><button data-sell-pearl-batch="${index}">Продать сбор</button></div></div>`);
      });
      cards=resourceCards.join('');
    }else if(tab==='Подарки'){
      cards=GIFTS.map(g=>{
        const seeds=state.giftSeeds[g.id]||0;
        if(!seeds)return'';
        return `<div class="storage-card gift-storage-card"><div class="gift-storage-content"><div class="storage-item-icon">${g.icon}</div><b>${g.name}</b><p>Для выращивания: <strong>${seeds} шт.</strong></p></div><div class="storage-card-footer storage-card-actions">${g.direct?`<button data-direct-gift="${g.id}">Выбрать получателя</button>`:`<button data-place-gift="${g.id}">Посадить в клетку</button>`}</div></div>`;
      }).join('');
    }else{
      const groups={
        Хозтовары:['Червяки','Жмых','Комбикорм','Моллюскокорм','Моллюскофрешь','Худые пчёлы','Толстые пчёлы','Пиво','Водка','Пельмени','Стейк'],
        Дополнения:['Очиститель воды','Защита от хищников'],
        Подарки:[]
      };
      const names=groups[tab]||[];
      cards=names.filter(name=>(state.items[name]||0)>0).map(name=>{
        const info=ITEM_INFO[name],icon=info?.[0]||'📦',qty=state.items[name];
        return `<div class="storage-card">
          <div class="storage-item-icon">${icon}</div>
          <b>${name}</b>
          <p>На складе: <strong>${qty} шт.</strong></p>
          <small class="storage-meta-slot">${info?.[3]||'Купленный предмет'}</small>
          <div class="storage-card-footer storage-card-actions"><button data-use-stored="${tab}:${name}">Взять</button></div>
        </div>`;
      }).join('');
    }

    const nav=`<div class="storage-tabs">${tabs.map(t=>`<button data-storage-tab="${t}" class="${t===tab?'active':''}">${t}</button>`).join('')}</div>`;
    const emptyText=tab==='Рыбы'
      ? (fishTab==='Купленные'?'Нет купленных рыб для посадки.':'Нет выловленных рыб для продажи.')
      : `В категории «${tab}» пока нет покупок.`;

    const compactStorageTabs=['Рыбы','Хозтовары','Дополнения','Ресурсы','Подарки'];
    open('Склад',nav+subnav+`<div class="storage-panel ${compactStorageTabs.includes(tab)?'storage-panel-compact':''} ${tab==='Ресурсы'?'storage-panel-resources':''}">${cards||`<div class="storage-empty">${emptyText}</div>`}</div>`);
  }

  function repairGuardProductImages(root=document){
    root.querySelectorAll?.('.guard-product-image').forEach(img=>{
      const name=(img.closest('.decor-item,.product,.item-detail')?.querySelector('b,h2')?.textContent||'').trim();
      let file='сторож обычный.png';
      if(name.includes('Бендер'))file='сторож бендер.png';
      else if(name.includes('Пират'))file='сторож пират.png';
      applyGuardImageFallback(img,file);
    });
  }

  function decor(){
    const categories=[{key:'Фон',label:'Задний план'},{key:'Дом',label:'Дом'},{key:'Плавучий объект',label:'Лодка'},{key:'Водопад',label:'Водопад'},{key:'Сторож',label:'Сторож'}];

    const columns=categories.map(({key:category,label})=>{
      const categoryItems=DECOR.filter(d=>d.category===category);
      const base=categoryItems.find(d=>d.base)||categoryItems[0];
      const equippedName=state.decorEquipped[category];
      const equipped=categoryItems.find(d=>d.name===equippedName);
      const primary=equipped||base;
      if(!primary)return'';

      const guardLocked=category==='Сторож'&&!state.addons?.['Сторож'];
      const makeCard=(item,extraClass='')=>{
        const owned=state.decorOwned.includes(item.name);
        const installed=equippedName===item.name&&owned;
        const timer=state.decorTimers[item.name],timeText=timer?`Осталось: ${formatCountdownMs(Math.max(0,timer.expiresAt-Date.now()))}`:owned&&isTimedDecor(item.name)?'Срок начнётся после установки':'';
        const caption=item.base?'Стандартный':'';
        const actionAttrs=guardLocked?'aria-disabled="true"':owned?`data-decor="${item.name}"`:`data-shop-decor-category="${category}"`;
        return `<button type="button" class="decor-item ${extraClass} ${installed?'decor-selected':''}" ${actionAttrs}>
          <span class="decor-card-icon">${item.icon}</span>
          <b>${item.name}</b>
          ${caption?`<small>${caption}</small>`:''}
          ${timeText?`<small>${timeText}</small>`:''}
          ${!owned&&!guardLocked?'<small>Купить в магазине</small>':''}
        </button>`;
      };

      const ownedAlternatives=categoryItems
        .filter(d=>d.name!==primary.name&&state.decorOwned.includes(d.name))
        .map(d=>makeCard(d,'decor-owned'))
        .join('');

      return `<div class="decor-category-column ${guardLocked?'decor-guard-locked':''}" data-decor-category="${category}">
        ${makeCard(primary,'decor-primary')}
        ${ownedAlternatives}
      </div>`;
    }).join('');

    const headings=categories.map(({label})=>`<h3>${label}</h3>`).join('');
    open('Декор',`<div class="decor-category-headings">${headings}</div><div class="plain-panel decor-plain-panel"><div class="decor-category-grid">${columns}</div></div>`);
    requestAnimationFrame(()=>repairGuardProductImages($('window-body')));
  }
  function help(){plain('Помощь','<h2>Как играть</h2><p>Купите рыбку в магазине — она попадёт на склад. Откройте склад, нажмите «Разместить» у нужной рыбки, затем выберите свободную клетку пруда.</p><p>Созревшую рыбу или подарок заберите инструментом «Вылов и сбор». Рыба попадёт на склад, где каждый сорт можно продавать отдельно и в нужном количестве. Мёд и жемчуг собираются инструментом «Сбор ресурсов».</p><p>Инструменты внизу помогают кормить рыбок, чистить воду и прогонять хищников. Новые уровни открывают новые виды рыб.</p>')}
  function entertainment(){open('Развлечения',`<div class="entertainment-grid"><article class="entertainment-card"><img src="assets/лотерея/скандинавская рыбалка/ChatGPT Image 22 сент. 2026 г., 09_37_17.png" alt="Скандинавская рыбалка"><h2>Скандинавская рыбалка</h2><p>Аукцион на зеленые монеты. Чтобы выиграть в одном из двух типов аукционов, необходимо быть последним, кто сделает ставку до окончания времени на счетчике аукциона.</p><button data-open-auction>${auctionSession?'Вернуться к аукциону':'Аукцион'}</button></article><article class="entertainment-card"><img src="assets/лотерея/волшебная лужайка/ChatGPT Image 22 сент. 2026 г., 09_40_09.png" alt="Волшебная лужайка"><h2>Волшебная лужайка</h2><p>Лотерея где можно выиграть 3, 5, 10 или 25 зеленых монет. Поощрительный приз - рыбка старшего уровня будет у вас всегда, за каждую сделанную вами попытку в лотерее.</p><button data-open-lottery>Лотерея</button></article></div>`)}
  const AUCTIONS={small:{name:'Малый улов',prize:3,bid:100,duration:45,level:0,bots:3},large:{name:'Большой улов',prize:10,bid:500,duration:90,level:5,bots:3}};
  function auctionLobby(){if(auctionSession){auctionScreen();return}open('Скандинавская рыбалка',`<div class="auction-lobby"><img class="auction-logo" src="assets/лотерея/скандинавская рыбалка/ChatGPT Image 22 сент. 2026 г., 09_37_17.png" alt="Скандинавская рыбалка"><div class="auction-modes">${Object.entries(AUCTIONS).map(([id,a])=>`<article class="auction-mode ${level()<a.level?'locked':''}"><h2>${a.name}</h2><div class="auction-prize"><img src="assets/главный экран иконки/22.png" alt=""><b>${money(a.prize)}</b></div><p>Одна ставка: <strong>${money(a.bid)}</strong> золотых монет</p><p>Время: <strong>${a.duration} сек.</strong></p>${level()<a.level?`<button disabled>Нужен ${a.level} уровень</button>`:`<button data-start-auction="${id}">Начать</button>`}</article>`).join('')}</div><p class="auction-rules">Каждая ставка списывается сразу и не возвращается. Последняя ставка выигрывает лот.</p></div>`)}
  function startAuction(id){const config=AUCTIONS[id];if(!config||level()<config.level)return;const names=['Иван','Михаил','Алексей','Сергей','Андрей','Николай','Дмитрий','Александр','Максим','Владимир','Евгений','Павел','Роман','Виктор','Антон','Константин','Олег','Игорь','Артём','Денис','Мария','Анна','Елена','Ольга','Наталья','Ирина','Татьяна','Светлана','Юлия','Екатерина'],shuffled=names.sort(()=>Math.random()-.5).slice(0,config.bots);auctionSession={id,config,end:null,started:false,leader:null,playerBid:false,finished:false,bots:shuffled.map((name,index)=>({name,bids:2+Math.floor(Math.random()*5)+(index%2)}))};clearInterval(auctionTimer);auctionTimer=setInterval(auctionTick,1000);auctionScreen()}
  function auctionScreen(){const a=auctionSession;if(!a){auctionLobby();return}const initial=a.started?Math.max(0,Math.ceil((a.end-Date.now())/1000)):a.config.duration,participants=[...a.bots.map(bot=>bot.name),'Вы'];open('Скандинавская рыбалка',`<div class="auction-panel"><div class="auction-water"><div class="auction-floats">${participants.slice(0,4).map((name,index)=>`<span class="fishing-spot ${a.leader===name?'active':''}" data-auction-participant="${name}" title="${name}"><img class="auction-rod" src="assets/лотерея/скандинавская рыбалка/fishing rods/${index+1}.png" alt="Удочка"><i class="auction-line"></i><span class="float-water"><i></i><img class="auction-float" src="assets/лотерея/скандинавская рыбалка/float/${index+1}.png" alt="Поплавок"></span><small>${name}</small></span>`).join('')}</div><div class="auction-countdown" data-auction-time>${String(Math.floor(initial/60)).padStart(2,'0')}:${String(initial%60).padStart(2,'0')}</div><div class="auction-waiting ${a.started?'hidden':''}" data-auction-waiting>Ожидание вашей первой ставки</div></div><div class="auction-status"><div><small>Лот</small><b>${a.config.name}</b></div><div><small>Награда</small><b class="auction-green"><img src="assets/главный экран иконки/22.png" alt=""> ${money(a.config.prize)}</b></div><div><small>Лидер</small><b data-auction-leader>${a.leader||'Ставок пока нет'}</b></div></div><div class="auction-players">${a.bots.map(bot=>`<span>${bot.name}</span>`).join('')}<span class="you">Вы</span></div><button class="auction-bid" data-auction-bid ${a.finished||a.leader==='Вы'?'disabled':''}>${a.leader==='Вы'?'Ваша ставка лидирует':a.started?`Сделать ставку — ${money(a.config.bid)}`:`Вступить в аукцион — ${money(a.config.bid)}`}</button><p class="auction-note">До первой ставки таймер остановлен. После вступления ставка списывается сразу, а состязание начинается с полного времени.</p></div>`);$('window').classList.add('auction-window');if(a.finished)showAuctionResult()}
  function renderAuctionStatus(){const a=auctionSession,time=document.querySelector('[data-auction-time]'),leader=document.querySelector('[data-auction-leader]'),button=document.querySelector('[data-auction-bid]');if(!a||a.finished)return;if(time){const seconds=a.started?Math.max(0,Math.ceil((a.end-Date.now())/1000)):a.config.duration;time.textContent=`${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`}if(leader)leader.textContent=a.leader||'Ставок пока нет';document.querySelectorAll('[data-auction-participant]').forEach(spot=>spot.classList.toggle('active',spot.dataset.auctionParticipant===a.leader));if(button){button.disabled=a.leader==='Вы';button.textContent=a.leader==='Вы'?'Ваша ставка лидирует':a.started?`Сделать ставку — ${money(a.config.bid)}`:`Вступить в аукцион — ${money(a.config.bid)}`}}
  function makeAuctionBid(actor){const a=auctionSession;if(!a||a.finished||a.leader===actor)return;if(a.started&&a.end-Date.now()<=10000)a.end+=10000;a.leader=actor;renderAuctionStatus()}
  function playerAuctionBid(confirmed=false){const a=auctionSession;if(!a||a.finished||a.leader==='Вы')return;if(!a.playerBid&&!confirmed){const panel=document.querySelector('.auction-panel');if(!panel||panel.querySelector('.auction-confirm'))return;panel.insertAdjacentHTML('beforeend',`<div class="auction-confirm"><h2>Подтвердите участие</h2><p>Будет списано <b>${money(a.config.bid)}</b> золотых монет.</p><p>После подтверждения начнётся полный раунд на ${a.config.duration} секунд.</p><button data-confirm-auction-bid>Начать состязание</button><button data-cancel-auction-bid>Отмена</button></div>`);return}if(state.coins<a.config.bid){fundsWarning('Ставка в аукционе','<span class="auction-warning">🎣</span>',a.config.bid,state.coins,'gold');return}state.coins-=a.config.bid;if(!a.started){a.started=true;a.end=Date.now()+a.config.duration*1000;document.querySelector('[data-auction-waiting]')?.classList.add('hidden');notify('Состязание началось!')}a.playerBid=true;makeAuctionBid('Вы');save();render()}
  function auctionTick(){const a=auctionSession;if(!a||a.finished){clearInterval(auctionTimer);return}if(!a.started){renderAuctionStatus();return}const now=Date.now();if(now>=a.end){finishAuction();return}const seconds=(a.end-now)/1000,chance=seconds<=10?.48:seconds<=25?.22:.09;if(Math.random()<chance){const available=a.bots.filter(bot=>bot.bids>0&&bot.name!==a.leader);if(available.length){const bot=available[Math.floor(Math.random()*available.length)];bot.bids--;makeAuctionBid(bot.name)}}renderAuctionStatus()}
  function finishAuction(){const a=auctionSession;if(!a||a.finished)return;a.finished=true;clearInterval(auctionTimer);document.querySelector('.auction-confirm')?.remove();const account=accountState(),won=a.leader==='Вы';if(won)account.green+=a.config.prize;account.messages.push({at:Date.now(),read:false,text:won?`Вы победили в аукционе «${a.config.name}» и получили ${money(a.config.prize)} зелёных монет.`:`Аукцион «${a.config.name}» завершён. Победитель: ${a.leader||'нет победителя'}.`});save();render();notify(won?`Вы выиграли ${money(a.config.prize)} зелёных монет!`:'Аукцион завершён. Пришла телеграмма.');showAuctionResult()}
  function showAuctionResult(){const a=auctionSession,panel=document.querySelector('.auction-panel');if(!a?.finished||!panel||panel.querySelector('.auction-result'))return;const won=a.leader==='Вы';panel.insertAdjacentHTML('beforeend',`<div class="auction-result"><h2>${won?'Победа!':'Аукцион завершён'}</h2>${won?`<p>Вы получили</p><div><img src="assets/главный экран иконки/22.png" alt=""><b>${money(a.config.prize)}</b></div>`:`<p>Победитель: <b>${a.leader||'ставок не было'}</b></p>`}<button data-close-auction-result>ОК</button></div>`)}
  function lottery(){open('Лотерея',`<div class="lottery-panel"><div class="lottery-heading"><span>Попытка: <img src="assets/главный экран иконки/22.png" alt=""> <b>${money(3)}</b></span></div><div class="lottery-meadow">${Array.from({length:9},(_,i)=>`<button class="lottery-clover" data-lottery-pick="${i}" aria-label="Выбрать клевер ${i+1}"><span><img class="lottery-clover-image" src="assets/лотерея/волшебная лужайка/clover.png" alt="Клевер"></span></button>`).join('')}</div><div class="lottery-footer"><button class="lottery-retry" data-lottery-retry disabled>Попробовать ещё раз</button></div></div>`);$('window').classList.add('lottery-window')}
  function playLottery(button){
    const panel=button.closest('.lottery-panel');
    if(!panel||panel.querySelector('.lottery-result')||button.disabled)return;
    if(state.green<3){fundsWarning('Попытка в лотерее','<span class="lottery-warning-clover"><img src="assets/лотерея/волшебная лужайка/clover.png" alt="Клевер"></span>',3,state.green,'green');return}
    state.green-=3;
    panel.querySelectorAll('.lottery-clover').forEach(clover=>clover.disabled=true);
    const roll=Math.random()*100;
    let prize=0;
    if(roll>=60&&roll<85)prize=3;
    else if(roll>=85&&roll<95)prize=5;
    else if(roll>=95&&roll<99.9)prize=10;
    else if(roll>=99.9)prize=25;
    state.green+=prize;
    save();render();
    button.classList.add('opening');
    const face=button.querySelector('span');
    setTimeout(()=>{if(face?.isConnected)face.innerHTML=prize?'<img class="lottery-reveal-coin" src="assets/главный экран иконки/22.png" alt="Зелёная монета">':'🍃'},320);
    setTimeout(()=>{
      if(!panel.isConnected||$('shade').classList.contains('hidden'))return;
      button.classList.remove('opening');
      button.classList.add('opened');
      const result=prize?`<p>Ваш выигрыш составил</p><div class="lottery-prize-amount"><img src="assets/главный экран иконки/22.png" alt="Зелёная монета"><strong>${money(prize)}</strong></div><p>зелёных монет</p>`:'<div class="lottery-empty">🍃</div><p>Этот клевер оказался пустым.</p><b>Попробуйте ещё раз!</b>';
      panel.insertAdjacentHTML('beforeend',`<div class="lottery-result" role="alertdialog" aria-modal="true"><button class="lottery-result-x" data-lottery-result-close aria-label="Закрыть">×</button><h2>${prize?'Поздравляем!':'В этот раз не повезло'}</h2>${result}<button class="lottery-result-button" data-lottery-result-close>Закрыть</button></div>`)
    },700)
  }
  function menu(which){
    if(which==='farm'){leaveUnderwater();leaveFriendFarm();close();return}
    if(which==='shop'||which==='storage'||which==='mini')leaveFriendFarm(false);
    if(which==='shop')shop('Рыбы');
    else if(which==='decor'&&!visitingFriendId)decor();
    else if(which==='help')help();
    else if(which==='storage')storage();
    else if(which==='mini')entertainment();
    else if(which==='support')plain('Поддержка','<p>Это локальная версия игры. Если что-то не работает, сообщите, что именно произошло.</p>');
    else close();
  }
  document.querySelector('.top-menu').addEventListener('click',e=>{const b=e.target.closest('[data-menu]');if(!b)return;cancelDecorPreview();menu(b.dataset.menu)});
  $('friends-drawer-toggle').addEventListener('click',()=>setFriendsDrawer(!$('friends-drawer').classList.contains('open')));
  $('friends-drawer-close').addEventListener('click',()=>setFriendsDrawer(false));
  $('friends-search').addEventListener('input',e=>renderFriendsDrawer(e.target.value));
  $('friends-list').addEventListener('click',e=>{const card=e.target.closest('[data-visit-friend]');if(card)visitFriendFarm(card.dataset.visitFriend)});
  initFriendsScroll();renderFriendsDrawer();

  ['messages','gift','wallet','settings'].forEach(id=>{
    const el=$(id);
    if(!el)return;
    el.addEventListener('click',()=>cancelDecorPreview(),true);
  });

  $('pond').addEventListener('click',e=>{
    const direct=e.target.closest('[data-cell]');if(direct){cellClick(Number(direct.dataset.cell));return}
    // Рыба визуально выходит за точный ромб, поэтому клик по ней привязываем к ближайшей занятой клетке.
    if(!visitingFriendId)return;
    let nearest=null,best=Infinity;
    document.querySelectorAll('#pond [data-cell]').forEach(tile=>{
      const index=Number(tile.dataset.cell);if(!state.fish[index]&&!state.growingGifts[index])return;
      const rect=tile.getBoundingClientRect(),cx=rect.left+rect.width/2,cy=rect.top+rect.height/2;
      const distance=Math.hypot((e.clientX-cx)/Math.max(1,rect.width*.72),(e.clientY-cy)/Math.max(1,rect.height*1.15));
      if(distance<best){best=distance;nearest=index}
    });
    if(nearest!==null&&best<=1.15)cellClick(nearest);
  });
  $('gift-decor-editor-toggle').addEventListener('click',()=>{const next=!giftDecorEditorActive;if(next)closeOtherEditors('giftdecor');giftDecorEditorActive=next;$('gift-decor-editor-panel').classList.toggle('hidden',!giftDecorEditorActive);updateGiftDecorEditor()});
  $('gift-decor-editor-select').addEventListener('change',e=>{giftDecorEditorSelected=e.target.value;updateGiftDecorEditor()});
  $('gift-decor-editor-panel').addEventListener('click',e=>{const move=e.target.closest('[data-gift-decor-move]'),size=e.target.closest('[data-gift-decor-size]'),layout=giftDecorLayouts[giftDecorEditorSelected];if(move){const[dx,dy]=move.dataset.giftDecorMove.split(',').map(Number);layout.x=Math.max(0,Math.min(100,layout.x+dx));layout.y=Math.max(0,Math.min(100,layout.y+dy))}else if(size)layout.size=Math.max(20,Math.min(250,layout.size+Number(size.dataset.giftDecorSize)));else if(e.target.closest('[data-gift-decor-reset]'))giftDecorLayouts[giftDecorEditorSelected]={...GIFT_DECOR_DEFAULTS[giftDecorEditorSelected]};else if(e.target.closest('[data-gift-decor-editor-done]')){giftDecorEditorActive=false;$('gift-decor-editor-panel').classList.add('hidden')}else return;saveGiftDecorLayouts();updateGiftDecorEditor()});
  const panScene=$('pan-scene'),world=$('world'),scenePan={x:0,y:0,pointer:null,startX:0,startY:0,originX:0,originY:0,moved:false,suppressClick:false};
  const BACKGROUND_SCENE_FILES={leftIsland:'левый остров с фонтаном.png',centerIsland:'отдаленный остров по середине.png',rightIsland:'отдаленный остров с права.png',pier:'причал.png'};
  function animateModernDrone(drone){
    if(!drone?.isConnected||drone.parentElement?.dataset.type!=='modern'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const fromLeft=Math.random()<.5,startX=fromLeft?-12:112,endX=fromLeft?112:-12;
    const startY=8+Math.random()*48,endY=8+Math.random()*52;
    const turns=3+Math.floor(Math.random()*3),keyframes=[{transform:`translate3d(${startX}vw,${startY}vh,0) rotate(0deg) scale(.82)`,opacity:0}];
    for(let i=1;i<=turns;i++){
      const progress=i/(turns+1),baseX=startX+(endX-startX)*progress,jitterX=(Math.random()-.5)*32;
      const y=5+Math.random()*58;
      keyframes.push({transform:`translate3d(${baseX+jitterX}vw,${y}vh,0) rotate(0deg) scale(${.86+Math.random()*.22})`,opacity:.78,offset:.1+progress*.78});
      if(Math.random()<.45)keyframes.push({transform:`translate3d(${baseX+jitterX+(Math.random()-.5)*8}vw,${y+(Math.random()-.5)*8}vh,0) rotate(0deg) scale(1)`,opacity:.82,offset:Math.min(.9,.14+progress*.78)});
    }
    keyframes.push({transform:`translate3d(${endX}vw,${endY}vh,0) rotate(0deg) scale(.86)`,opacity:0});
    keyframes[0].offset=0;keyframes[keyframes.length-1].offset=1;
    const animation=drone.animate(keyframes,{duration:8000+Math.random()*6500,delay:1200+Math.random()*3500,easing:'ease-in-out',fill:'both'});
    animation.onfinish=()=>{if(drone.isConnected&&drone.parentElement?.dataset.type==='modern')setTimeout(()=>animateModernDrone(drone),700+Math.random()*2600)};
  }
  function applyBackgroundAtmosphere(name){
    const layer=$('background-atmosphere');if(!layer)return;
    const type={'Болотный фон':'swamp','Романтичный фон':'sakura','Зимний фон':'snow','Каменный фон':'leaves','Современный фон':'modern'}[name]||'';
    if(layer.dataset.type===type)return;
    layer.dataset.type=type;
    layer.className=`background-atmosphere${type?` atmosphere-${type}`:''}`;
    layer.replaceChildren();
    if(!type||type==='swamp')return;
    const count=type==='snow'?72:type==='sakura'?26:type==='modern'?28:22;
    for(let i=0;i<count;i++){
      const particle=document.createElement('i');
      if(type==='modern'&&i%6===0)particle.className='modern-ring';
      particle.style.setProperty('--particle-x',`${(i*37+11)%101}%`);
      particle.style.setProperty('--particle-y',`${(i*53+17)%91}%`);
      particle.style.setProperty('--particle-delay',`${-((i*31)%(type==='snow'?180:type==='modern'?160:100))/10}s`);
      particle.style.setProperty('--particle-duration',`${type==='snow'?12+(i%7):type==='modern'?10+(i%9):9+(i%7)}s`);
      particle.style.setProperty('--particle-drift',`${-70+(i*29)%141}px`);
      particle.style.setProperty('--particle-size',`${type==='snow'?5+(i%7):type==='modern'?5+(i%8):9+(i%8)}px`);
      particle.style.setProperty('--particle-spin',`${180+(i%5)*90}deg`);
      layer.appendChild(particle);
    }
    if(type==='modern'){
      const drone=document.createElement('span');drone.className='modern-drone';drone.innerHTML='<b></b>';layer.appendChild(drone);animateModernDrone(drone);
      for(let i=0;i<3;i++){
        const pulse=document.createElement('em');pulse.className='modern-energy';
        pulse.style.setProperty('--energy-x',`${18+i*27}%`);pulse.style.setProperty('--energy-y',`${34+(i%2)*29}%`);
        pulse.style.setProperty('--energy-angle',`${-18+i*17}deg`);pulse.style.setProperty('--energy-delay',`${-i*7}s`);
        layer.appendChild(pulse);
      }
    }
  }
  function applyBackgroundDecor(){
    if(!panScene)return;
    const preview=decorPreviewName&&DECOR.find(item=>item.name===decorPreviewName&&item.category==='Фон');
    const equipped=DECOR.find(item=>item.name===state.decorEquipped['Фон']&&item.category==='Фон');
    const item=preview||equipped||DECOR.find(item=>item.category==='Фон'&&item.base);
    applyBackgroundAtmosphere(item?.name||'Стандартный фон');
    const folder=item?.folder||'Стандартный фон',root=`assets/декорации/${folder}`;
    const waterImage=`url("${encodeURI(`${root}/вода.png`)}")`;
    document.body.style.backgroundImage='';
    panScene.style.backgroundImage=waterImage;
    Object.entries(BACKGROUND_SCENE_FILES).forEach(([key,file])=>{
      const image=document.querySelector(`[data-main-scene-object="${key}"] img`);
      if(image)image.src=encodeURI(`${root}/${file}`);
    });
  }
  function sceneScale(){return document.body.classList.contains('telegram-mini-app')?1:1.35}
  function clampScenePan(){const scale=sceneScale(),maxX=world.clientWidth*(scale-1)/2,maxY=world.clientHeight*(scale-1)/2;scenePan.x=Math.max(-maxX,Math.min(maxX,scenePan.x));scenePan.y=Math.max(-maxY,Math.min(maxY,scenePan.y));panScene.style.setProperty('--scene-scale',scale.toFixed(4));panScene.style.setProperty('--pan-x',`${scenePan.x}px`);panScene.style.setProperty('--pan-y',`${scenePan.y}px`)}
  function sceneEditorActive(){return [...panScene.classList].some(name=>name.endsWith('-editing'))}
  panScene.addEventListener('pointerdown',e=>{if(document.body.classList.contains('telegram-mini-app')||e.button!==0||sceneEditorActive())return;scenePan.pointer=e.pointerId;scenePan.startX=e.clientX;scenePan.startY=e.clientY;scenePan.originX=scenePan.x;scenePan.originY=scenePan.y;scenePan.moved=false});
  document.addEventListener('pointermove',e=>{if(scenePan.pointer!==e.pointerId)return;const dx=e.clientX-scenePan.startX,dy=e.clientY-scenePan.startY;if(!scenePan.moved&&Math.hypot(dx,dy)<6)return;scenePan.moved=true;panScene.classList.add('dragging');scenePan.x=scenePan.originX+dx;scenePan.y=scenePan.originY+dy;clampScenePan();e.preventDefault()});
  function stopScenePan(e){if(scenePan.pointer!==e.pointerId)return;if(scenePan.moved&&e.type==='pointerup'){scenePan.suppressClick=true;setTimeout(()=>{scenePan.suppressClick=false},0)}scenePan.pointer=null;scenePan.moved=false;panScene.classList.remove('dragging')}
  document.addEventListener('pointerup',stopScenePan);document.addEventListener('pointercancel',stopScenePan);window.addEventListener('resize',clampScenePan);clampScenePan();
  panScene.addEventListener('click',e=>{if(!scenePan.suppressClick)return;scenePan.suppressClick=false;e.preventDefault();e.stopImmediatePropagation()},true);
  const MAIN_SCENE_EDITOR_KEY='fish-farm-main-scene-layouts-v1';
  const MAIN_SCENE_DEFAULTS={
    water:{x:50,y:50,width:100,height:100,size:100},
    leftIsland:{x:8,y:43,width:43,height:116,size:100},
    centerIsland:{x:48,y:22,width:22,height:58,size:100},
    rightIsland:{x:72,y:28,width:38,height:48,size:100},
    pier:{x:91,y:58,width:52,height:66,size:100}
  };
  let mainSceneLayouts={};
  try{mainSceneLayouts=JSON.parse(localStorage.getItem(MAIN_SCENE_EDITOR_KEY))||{}}catch{}
  Object.keys(MAIN_SCENE_DEFAULTS).forEach(key=>{mainSceneLayouts[key]={...MAIN_SCENE_DEFAULTS[key],...(mainSceneLayouts[key]||{})}});
  const mainSceneEditor={active:false,selected:'water',dragging:false,startX:0,startY:0,originX:0,originY:0};
  function normalizedMainSceneLayout(key){
    const defaults=MAIN_SCENE_DEFAULTS[key],layout=mainSceneLayouts[key]||(mainSceneLayouts[key]={...defaults});
    layout.x=Math.max(-100,Math.min(200,Number(layout.x)||0));layout.y=Math.max(-100,Math.min(200,Number(layout.y)||0));
    layout.width=Math.max(10,Math.min(300,Number(layout.width)||defaults.width));layout.height=Math.max(10,Math.min(300,Number(layout.height)||defaults.height));
    layout.size=Math.max(20,Math.min(300,Number(layout.size)||100));return layout;
  }
  function applyMainSceneLayouts(){
    const water=normalizedMainSceneLayout('water'),waterWidth=water.width*water.size/100,waterHeight=water.height*water.size/100;
    panScene.style.backgroundPosition=`${water.x}% ${water.y}%`;panScene.style.backgroundSize=`${waterWidth}% ${waterHeight}%`;
    document.querySelectorAll('[data-main-scene-object]').forEach(object=>{const layout=normalizedMainSceneLayout(object.dataset.mainSceneObject);object.style.left=`${layout.x}%`;object.style.top=`${layout.y}%`;object.style.width=`${layout.width*layout.size/100}%`;object.style.height=`${layout.height*layout.size/100}%`;object.classList.toggle('main-scene-selected',mainSceneEditor.active&&object.dataset.mainSceneObject===mainSceneEditor.selected)});
  }
  function saveMainSceneLayouts(){try{localStorage.setItem(MAIN_SCENE_EDITOR_KEY,JSON.stringify(mainSceneLayouts))}catch{}}
  function updateMainSceneEditorUI(){
    const layout=normalizedMainSceneLayout(mainSceneEditor.selected);$('main-scene-editor-select').value=mainSceneEditor.selected;
    $('main-scene-size-value').textContent=`${Math.round(layout.size)}%`;$('main-scene-width-value').textContent=`${Math.round(layout.width)}%`;$('main-scene-height-value').textContent=`${Math.round(layout.height)}%`;
    $('main-scene-position-value').textContent=`X ${Math.round(layout.x)} · Y ${Math.round(layout.y)}`;applyMainSceneLayouts();
  }
  function setMainSceneEditor(active){
    if(active)closeOtherEditors('mainscene');mainSceneEditor.active=active;mainSceneEditor.dragging=false;panScene.classList.toggle('main-scene-editing',active);
    $('main-scene-editor-toggle').classList.toggle('active',active);$('main-scene-editor-panel').classList.toggle('hidden',!active);$('main-scene-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор главного экрана';updateMainSceneEditorUI();
  }
  applyMainSceneLayouts();
  $('main-scene-editor-toggle').addEventListener('click',()=>setMainSceneEditor(!mainSceneEditor.active));
  $('main-scene-editor-select').addEventListener('change',e=>{mainSceneEditor.selected=e.target.value;updateMainSceneEditorUI()});
  $('main-scene-editor-panel').addEventListener('click',e=>{
    const layout=normalizedMainSceneLayout(mainSceneEditor.selected),size=e.target.closest('[data-main-scene-size]'),width=e.target.closest('[data-main-scene-width]'),height=e.target.closest('[data-main-scene-height]'),move=e.target.closest('[data-main-scene-move]');
    if(size)layout.size+=Number(size.dataset.mainSceneSize);else if(width)layout.width+=Number(width.dataset.mainSceneWidth);else if(height)layout.height+=Number(height.dataset.mainSceneHeight);else if(move){const [dx,dy]=move.dataset.mainSceneMove.split(',').map(Number);layout.x+=dx;layout.y+=dy}else if(e.target.closest('[data-main-scene-reset]'))mainSceneLayouts[mainSceneEditor.selected]={...MAIN_SCENE_DEFAULTS[mainSceneEditor.selected]};else if(e.target.closest('[data-main-scene-editor-done]')){saveMainSceneLayouts();setMainSceneEditor(false);return}else return;
    normalizedMainSceneLayout(mainSceneEditor.selected);saveMainSceneLayouts();updateMainSceneEditorUI();
  });
  $('main-scene-layer').addEventListener('pointerdown',e=>{
    if(!mainSceneEditor.active||e.button!==0)return;const object=e.target.closest('[data-main-scene-object]');
    if(object)mainSceneEditor.selected=object.dataset.mainSceneObject;else if(mainSceneEditor.selected!=='water')return;
    const layout=normalizedMainSceneLayout(mainSceneEditor.selected);mainSceneEditor.dragging=true;mainSceneEditor.startX=e.clientX;mainSceneEditor.startY=e.clientY;mainSceneEditor.originX=layout.x;mainSceneEditor.originY=layout.y;e.preventDefault();e.stopPropagation();updateMainSceneEditorUI();
  });
  document.addEventListener('pointermove',e=>{if(!mainSceneEditor.dragging)return;const rect=panScene.getBoundingClientRect(),layout=normalizedMainSceneLayout(mainSceneEditor.selected);layout.x=mainSceneEditor.originX+(e.clientX-mainSceneEditor.startX)/Math.max(1,rect.width)*100;layout.y=mainSceneEditor.originY+(e.clientY-mainSceneEditor.startY)/Math.max(1,rect.height)*100;updateMainSceneEditorUI();e.preventDefault()});
  document.addEventListener('pointerup',()=>{if(!mainSceneEditor.dragging)return;mainSceneEditor.dragging=false;saveMainSceneLayouts()});
  const POND_EDITOR_KEY='fish-farm-field-layout-v1',pondEditor={active:false,pointer:null,startX:0,startY:0,originX:0,originY:0,x:0,y:0,size:100};
  try{Object.assign(pondEditor,JSON.parse(localStorage.getItem(POND_EDITOR_KEY))||{})}catch{}
  function applyPondEditor(){const pond=$('pond'),fieldScale=pondEditor.size/100;pond.style.setProperty('--field-x',`${pondEditor.x}px`);pond.style.setProperty('--field-y',`${pondEditor.y}px`);pond.style.setProperty('--field-scale',fieldScale);panScene.style.setProperty('--status-reference-scale',fieldScale);$('pond-editor-size').textContent=`${Math.round(pondEditor.size)}%`}
  function savePondEditor(){try{localStorage.setItem(POND_EDITOR_KEY,JSON.stringify({x:pondEditor.x,y:pondEditor.y,size:pondEditor.size}))}catch{}}
  function setPondEditor(active){if(active)closeOtherEditors('pond');pondEditor.active=active;panScene.classList.toggle('pond-editing',active);$('pond-editor-toggle').classList.toggle('active',active);$('pond-editor-panel').classList.toggle('hidden',!active);$('pond-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор поля'}
  applyPondEditor();
  $('pond-editor-toggle').addEventListener('click',()=>{if(!pondEditor.active&&lilyEditor.active)setLilyEditor(false);if(!pondEditor.active&&cellEditor.active)setCellEditor(false);setPondEditor(!pondEditor.active)});
  $('pond-editor-panel').addEventListener('click',e=>{const size=e.target.closest('[data-pond-size]');if(size){pondEditor.size=Math.max(40,Math.min(250,pondEditor.size+Number(size.dataset.pondSize)));applyPondEditor();savePondEditor();return}if(e.target.closest('[data-pond-reset]')){Object.assign(pondEditor,{x:0,y:0,size:100});applyPondEditor();savePondEditor();return}if(e.target.closest('[data-pond-editor-done]'))setPondEditor(false)});
  $('pond').addEventListener('pointerdown',e=>{if(!pondEditor.active||e.button!==0)return;e.preventDefault();e.stopImmediatePropagation();pondEditor.pointer=e.pointerId;pondEditor.startX=e.clientX;pondEditor.startY=e.clientY;pondEditor.originX=pondEditor.x;pondEditor.originY=pondEditor.y;$('pond').setPointerCapture(e.pointerId)} ,true);
  $('pond').addEventListener('pointermove',e=>{if(pondEditor.pointer!==e.pointerId)return;const sceneScale=panScene.getBoundingClientRect().width/panScene.offsetWidth||1;pondEditor.x=pondEditor.originX+(e.clientX-pondEditor.startX)/sceneScale;pondEditor.y=pondEditor.originY+(e.clientY-pondEditor.startY)/sceneScale;applyPondEditor()});
  function stopPondEditorDrag(e){if(pondEditor.pointer!==e.pointerId)return;pondEditor.pointer=null;savePondEditor()}
  $('pond').addEventListener('pointerup',stopPondEditorDrag);$('pond').addEventListener('pointercancel',stopPondEditorDrag);
  $('pond').addEventListener('wheel',e=>{if(!pondEditor.active)return;e.preventDefault();pondEditor.size=Math.max(40,Math.min(250,pondEditor.size+(e.deltaY<0?2:-2)));applyPondEditor();savePondEditor()},{passive:false});
  const lilyEditor={active:false,index:null,selected:null,startX:0,startY:0,originX:0,originY:0};
  function saveLilyEditor(){try{localStorage.setItem(LILY_EDITOR_KEY,JSON.stringify(lilyOffsets))}catch{}}
  function updateLilySelection(){document.querySelectorAll('[data-lily-index]').forEach(item=>item.classList.toggle('lily-selected',item.dataset.lilyIndex===String(lilyEditor.selected)));const offset=lilyEditor.selected===null?null:lilyOffsets[lilyEditor.selected];$('lily-editor-size').textContent=`${offset?.size||100}%`}
  function setLilyEditor(active){if(active)closeOtherEditors('lily');lilyEditor.active=active;lilyEditor.index=null;if(!active)lilyEditor.selected=null;panScene.classList.toggle('lily-editing',active);$('lily-editor-toggle').classList.toggle('active',active);$('lily-editor-panel').classList.toggle('hidden',!active);$('lily-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор кувшинок';updateLilySelection()}
  $('lily-editor-toggle').addEventListener('click',()=>setLilyEditor(!lilyEditor.active));
  $('lily-editor-panel').addEventListener('click',e=>{const size=e.target.closest('[data-lily-size]');if(size){if(lilyEditor.selected===null){notify('Сначала выберите кувшинку');return}const index=lilyEditor.selected,offset=lilyOffsets[index]||{x:0,y:0,size:100};offset.size=Math.max(30,Math.min(250,(offset.size||100)+Number(size.dataset.lilySize)));lilyOffsets[index]=offset;saveLilyEditor();render();updateLilySelection();return}if(e.target.closest('[data-lily-reset]')){lilyOffsets={};saveLilyEditor();render();updateLilySelection();return}if(e.target.closest('[data-lily-editor-done]'))setLilyEditor(false)});
  $('pond').addEventListener('pointerdown',e=>{if(!lilyEditor.active||e.button!==0)return;const lily=e.target.closest('[data-lily-index]');e.preventDefault();e.stopImmediatePropagation();if(!lily)return;const index=lily.dataset.lilyIndex,offset=lilyOffsets[index]||{x:0,y:0,size:100};lilyEditor.index=index;lilyEditor.selected=index;lilyEditor.startX=e.clientX;lilyEditor.startY=e.clientY;lilyEditor.originX=offset.x||0;lilyEditor.originY=offset.y||0;lilyOffsets[index]=offset;updateLilySelection()},true);
  document.addEventListener('pointermove',e=>{if(lilyEditor.index===null)return;const pond=$('pond'),zoom=pond.getBoundingClientRect().width/pond.offsetWidth||1,index=lilyEditor.index,current=lilyOffsets[index]||{size:100};lilyOffsets[index]={x:lilyEditor.originX+(e.clientX-lilyEditor.startX)/zoom,y:lilyEditor.originY+(e.clientY-lilyEditor.startY)/zoom,size:current.size||100};const lily=document.querySelector(`[data-lily-index="${index}"]`);if(lily){lily.style.setProperty('--lily-x',`${lilyOffsets[index].x}px`);lily.style.setProperty('--lily-y',`${lilyOffsets[index].y}px`)}});
  document.addEventListener('pointerup',()=>{if(lilyEditor.index===null)return;lilyEditor.index=null;saveLilyEditor()});
  $('pond').addEventListener('click',e=>{if(!lilyEditor.active)return;e.preventDefault();e.stopImmediatePropagation()},true);
  const cellEditor={active:false,index:null,selected:null,startX:0,startY:0,originX:0,originY:0};
  function defaultCellLayout(index){
    // Игровые индексы хранятся построчно (3 × 6). CELL_UNLOCK_ORDER
    // уже задаёт диагональный порядок открытия, повторяющий порядок SVG.
    const row=Math.floor(index/6),col=index%6;
    return{
      x:(429.5+(col-row)*191.5)/1774*100,
      y:(42+(col+row)*86)/1050*100,
      width:383/1774*100,
      height:172/1050*100
    };
  }
  function getCellLayout(index){return cellLayouts[index]||defaultCellLayout(Number(index))}
  function saveCellEditor(){try{localStorage.setItem(CELL_EDITOR_KEY,JSON.stringify(cellLayouts))}catch{}}
  function updateCellSelection(){document.querySelectorAll('[data-cell]').forEach(item=>item.classList.toggle('cell-selected',item.dataset.cell===String(cellEditor.selected)));if(cellEditor.selected===null){$('cell-editor-title').textContent='Выберите клетку';$('cell-editor-size').textContent='—';return}const layout=getCellLayout(cellEditor.selected);$('cell-editor-title').textContent=`Клетка ${Number(cellEditor.selected)+1}`;$('cell-editor-size').textContent=`${Math.round(layout.width)}% × ${Math.round(layout.height)}%`}
  function setCellEditor(active){if(active)closeOtherEditors('cell');cellEditor.active=active;cellEditor.index=null;if(!active)cellEditor.selected=null;panScene.classList.toggle('cell-editing',active);$('cell-editor-toggle').classList.toggle('active',active);$('cell-editor-panel').classList.toggle('hidden',!active);$('cell-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор клеток';render();updateCellSelection()}
  $('cell-editor-toggle').addEventListener('click',()=>setCellEditor(!cellEditor.active));
  $('cell-editor-panel').addEventListener('click',e=>{const resize=e.target.closest('[data-cell-resize]');if(resize){if(cellEditor.selected===null){notify('Сначала выберите клетку');return}const [dw,dh]=resize.dataset.cellResize.split(',').map(Number),index=cellEditor.selected,layout={...getCellLayout(index)};layout.width=Math.max(5,Math.min(50,layout.width+dw));layout.height=Math.max(5,Math.min(50,layout.height+dh));cellLayouts[index]=layout;saveCellEditor();render();updateCellSelection();return}if(e.target.closest('[data-cell-reset]')){cellLayouts={};saveCellEditor();render();updateCellSelection();return}if(e.target.closest('[data-cell-editor-done]'))setCellEditor(false)});
  $('pond').addEventListener('pointerdown',e=>{if(!cellEditor.active||e.button!==0)return;const tile=e.target.closest('[data-cell]');e.preventDefault();e.stopImmediatePropagation();if(!tile)return;const index=tile.dataset.cell,layout={...getCellLayout(index)};cellEditor.index=index;cellEditor.selected=index;cellEditor.startX=e.clientX;cellEditor.startY=e.clientY;cellEditor.originX=layout.x;cellEditor.originY=layout.y;cellLayouts[index]=layout;updateCellSelection()},true);
  document.addEventListener('pointermove',e=>{if(cellEditor.index===null)return;const pond=$('pond'),rect=pond.getBoundingClientRect(),index=cellEditor.index,layout={...getCellLayout(index)};layout.x=cellEditor.originX+(e.clientX-cellEditor.startX)/rect.width*100;layout.y=cellEditor.originY+(e.clientY-cellEditor.startY)/rect.height*100;cellLayouts[index]=layout;const tile=document.querySelector(`[data-cell="${index}"]`);if(tile){tile.style.setProperty('--x',`${layout.x}%`);tile.style.setProperty('--y',`${layout.y}%`)}});
  document.addEventListener('pointerup',()=>{if(cellEditor.index===null)return;cellEditor.index=null;saveCellEditor()});

  const fishEditor={active:false,index:null,selected:null,selectedStage:null,startX:0,startY:0,originX:0,originY:0,all:false,allOrigins:null};
  function defaultFishLayout(){return{x:0,y:0,size:100}}
  const FISH_STAGE_NAMES={1:'Маленькие',2:'Средние',3:'Большие'};
  function getFishStage(index){
    const entry=state.fish[Number(index)];
    return entry?growthStage(entry):null;
  }
  function existingFishIndices(stage=null){
    return state.fish.map((entry,index)=>{
      if(!entry)return null;
      if(stage!==null&&growthStage(entry)!==Number(stage))return null;
      return index;
    }).filter(index=>index!==null)
  }
  function getFishLayout(stage){
    const key=String(stage);
    const saved=fishLayouts[key];
    return saved?{x:Number(saved.x)||0,y:Number(saved.y)||0,size:Number(saved.size)||100}:defaultFishLayout();
  }
  function saveFishEditor(){try{localStorage.setItem(FISH_EDITOR_KEY,JSON.stringify(fishLayouts))}catch{}}
  function applyFishLayoutToTile(index){
    const tile=document.querySelector(`[data-cell="${index}"]`);
    if(!tile)return;
    const animal=tile.querySelector('.animal');
    if(!animal)return;
    const stage=getFishStage(index);
    if(!stage)return;
    const layout=getFishLayout(stage);
    animal.style.setProperty('--fish-edit-x',`${layout.x}px`);
    animal.style.setProperty('--fish-edit-y',`${layout.y}px`);
    animal.style.setProperty('--fish-edit-scale',String((layout.size||100)/100));
  }
  function applyFishLayouts(){document.querySelectorAll('#pond [data-cell]').forEach(tile=>applyFishLayoutToTile(tile.dataset.cell))}
  function updateFishSelection(){
    document.querySelectorAll('#pond [data-cell]').forEach(tile=>{
      const index=Number(tile.dataset.cell),stage=getFishStage(index);
      tile.classList.toggle('fish-selected',!fishEditor.all&&fishEditor.selectedStage!==null&&stage===Number(fishEditor.selectedStage));
      tile.classList.toggle('fish-selected-all',fishEditor.all&&!!state.fish[index]);
    });
    const allButton=document.querySelector('[data-fish-edit-all]');
    if(allButton){
      allButton.classList.toggle('active',fishEditor.all);
      allButton.textContent=fishEditor.all?'Все стадии: вкл':'Все стадии: выкл';
    }
    if(fishEditor.all){
      $('fish-editor-title').textContent='Все стадии рыб';
      $('fish-editor-size').textContent='вместе';
      $('fish-editor-position').textContent='вместе';
      return;
    }
    if(fishEditor.selectedStage===null){
      $('fish-editor-title').textContent='Выберите рыбку';
      $('fish-editor-size').textContent='100%';
      $('fish-editor-position').textContent='X 0 · Y 0';
      return;
    }
    const stage=Number(fishEditor.selectedStage),layout=getFishLayout(stage),count=existingFishIndices(stage).length;
    $('fish-editor-title').textContent=`${FISH_STAGE_NAMES[stage]} · ${count} шт.`;
    $('fish-editor-size').textContent=`${Math.round(layout.size||100)}%`;
    $('fish-editor-position').textContent=`X ${Math.round(layout.x||0)} · Y ${Math.round(layout.y||0)}`;
  }
  function setFishEditor(active){
    if(active)closeOtherEditors('fish');
    fishEditor.active=active;
    fishEditor.index=null;
    if(!active){fishEditor.selected=null;fishEditor.selectedStage=null;fishEditor.all=false;fishEditor.allOrigins=null}
    panScene.classList.toggle('fish-editing',active);
    $('fish-editor-toggle').classList.toggle('active',active);
    $('fish-editor-panel').classList.toggle('hidden',!active);
    $('fish-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор рыб';
    render();
    updateFishSelection();
  }
  $('fish-editor-toggle').addEventListener('click',()=>setFishEditor(!fishEditor.active));
  $('fish-editor-panel').addEventListener('click',e=>{
    if(e.target.closest('[data-fish-edit-all]')){
      fishEditor.all=!fishEditor.all;
      fishEditor.selected=null;fishEditor.selectedStage=null;fishEditor.index=null;fishEditor.allOrigins=null;
      updateFishSelection();
      return
    }
    const size=e.target.closest('[data-fish-size]');
    if(size){
      const delta=Number(size.dataset.fishSize);
      if(fishEditor.all){
        [1,2,3].forEach(stage=>{
          const layout=getFishLayout(stage);
          layout.size=Math.max(25,Math.min(250,(layout.size||100)+delta));
          fishLayouts[String(stage)]=layout;
        });
        saveFishEditor();applyFishLayouts();updateFishSelection();return
      }
      if(fishEditor.selectedStage===null){notify('Сначала выберите рыбку нужного размера');return}
      const stage=Number(fishEditor.selectedStage),layout=getFishLayout(stage);
      layout.size=Math.max(25,Math.min(250,(layout.size||100)+delta));
      fishLayouts[String(stage)]=layout;saveFishEditor();applyFishLayouts();updateFishSelection();return
    }
    const move=e.target.closest('[data-fish-move]');
    if(move){
      const [dx,dy]=move.dataset.fishMove.split(',').map(Number);
      if(fishEditor.all){
        [1,2,3].forEach(stage=>{
          const layout=getFishLayout(stage);
          layout.x=Math.max(-150,Math.min(150,(layout.x||0)+dx));
          layout.y=Math.max(-150,Math.min(150,(layout.y||0)+dy));
          fishLayouts[String(stage)]=layout;
        });
        saveFishEditor();applyFishLayouts();updateFishSelection();return
      }
      if(fishEditor.selectedStage===null){notify('Сначала выберите рыбку нужного размера');return}
      const stage=Number(fishEditor.selectedStage),layout=getFishLayout(stage);
      layout.x=Math.max(-150,Math.min(150,(layout.x||0)+dx));
      layout.y=Math.max(-150,Math.min(150,(layout.y||0)+dy));
      fishLayouts[String(stage)]=layout;saveFishEditor();applyFishLayouts();updateFishSelection();return
    }
    if(e.target.closest('[data-fish-reset]')){
      if(fishEditor.all){
        fishLayouts={};saveFishEditor();applyFishLayouts();updateFishSelection();notify('Настройки всех стадий сброшены');return
      }
      if(fishEditor.selectedStage===null){notify('Сначала выберите рыбку нужного размера');return}
      delete fishLayouts[String(fishEditor.selectedStage)];
      saveFishEditor();applyFishLayouts();updateFishSelection();return
    }
    if(e.target.closest('[data-fish-reset-all]')){
      fishLayouts={};saveFishEditor();applyFishLayouts();updateFishSelection();notify('Настройки всех стадий сброшены');return
    }
    if(e.target.closest('[data-fish-editor-done]'))setFishEditor(false)
  });
  $('pond').addEventListener('pointerdown',e=>{
    if(!fishEditor.active||e.button!==0)return;
    const tile=e.target.closest('[data-cell]');
    e.preventDefault();e.stopImmediatePropagation();
    if(!tile)return;
    const index=Number(tile.dataset.cell),stage=getFishStage(index);
    if(!stage){notify('В этой клетке нет рыбки');return}
    fishEditor.startX=e.clientX;fishEditor.startY=e.clientY;
    if(fishEditor.all){
      fishEditor.index='all';
      fishEditor.allOrigins={};
      [1,2,3].forEach(s=>{
        const layout=getFishLayout(s);
        fishEditor.allOrigins[s]={x:layout.x||0,y:layout.y||0};
      });
      updateFishSelection();return
    }
    const layout=getFishLayout(stage);
    fishEditor.index=index;fishEditor.selected=index;fishEditor.selectedStage=stage;
    fishEditor.originX=layout.x||0;fishEditor.originY=layout.y||0;
    fishLayouts[String(stage)]=layout;updateFishSelection()
  },true);
  document.addEventListener('pointermove',e=>{
    if(fishEditor.index===null)return;
    const pond=$('pond'),zoom=pond.getBoundingClientRect().width/pond.offsetWidth||1;
    const dx=(e.clientX-fishEditor.startX)/zoom,dy=(e.clientY-fishEditor.startY)/zoom;
    if(fishEditor.index==='all'){
      [1,2,3].forEach(stage=>{
        const origin=fishEditor.allOrigins?.[stage]||{x:0,y:0},layout=getFishLayout(stage);
        layout.x=Math.max(-150,Math.min(150,origin.x+dx));
        layout.y=Math.max(-150,Math.min(150,origin.y+dy));
        fishLayouts[String(stage)]=layout;
      });
      applyFishLayouts();updateFishSelection();return
    }
    const stage=Number(fishEditor.selectedStage),layout=getFishLayout(stage);
    layout.x=Math.max(-150,Math.min(150,fishEditor.originX+dx));
    layout.y=Math.max(-150,Math.min(150,fishEditor.originY+dy));
    fishLayouts[String(stage)]=layout;applyFishLayouts();updateFishSelection()
  });
  document.addEventListener('pointerup',()=>{
    if(fishEditor.index===null)return;
    fishEditor.index=null;fishEditor.allOrigins=null;saveFishEditor()
  });
  $('pond').addEventListener('click',e=>{if(!fishEditor.active)return;e.preventDefault();e.stopImmediatePropagation()},true);


  const waterFxEditor={active:false,dragging:false,startX:0,startY:0,originX:0,originY:0};
  function saveWaterFxLayout(){try{localStorage.setItem(WATER_FX_EDITOR_KEY,JSON.stringify(waterFxLayout))}catch{}}
  function normalizeWaterFxLayout(){
    waterFxLayout.x=Math.max(-180,Math.min(180,Number(waterFxLayout.x)||0));
    waterFxLayout.y=Math.max(-180,Math.min(180,Number(waterFxLayout.y)||0));
    waterFxLayout.width=Math.max(20,Math.min(250,Number(waterFxLayout.width)||100));
    waterFxLayout.height=Math.max(20,Math.min(250,Number(waterFxLayout.height)||100));
  }
  function applyWaterFxLayout(){
    normalizeWaterFxLayout();
    document.querySelectorAll('.water-cleaner-effect-free').forEach(effect=>{
      effect.style.setProperty('--water-fx-x',`${waterFxLayout.x}px`);
      effect.style.setProperty('--water-fx-y',`${waterFxLayout.y}px`);
      effect.style.setProperty('--water-fx-width',`${waterFxLayout.width}%`);
      effect.style.setProperty('--water-fx-height',`${waterFxLayout.height}%`);
    });
    const widthValue=$('water-fx-width-value'),heightValue=$('water-fx-height-value'),positionValue=$('water-fx-position-value');
    if(widthValue)widthValue.textContent=`${Math.round(waterFxLayout.width)}%`;
    if(heightValue)heightValue.textContent=`${Math.round(waterFxLayout.height)}%`;
    if(positionValue)positionValue.textContent=`X ${Math.round(waterFxLayout.x)} · Y ${Math.round(waterFxLayout.y)}`;
  }
  function setWaterFxEditor(active){
    if(active)closeOtherEditors('waterfx');
    waterFxEditor.active=active;
    waterFxEditor.dragging=false;
    panScene.classList.toggle('water-fx-editing',active);
    $('water-fx-editor-toggle').classList.toggle('active',active);
    $('water-fx-editor-panel').classList.toggle('hidden',!active);
    $('water-fx-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор эффекта воды';
    render();
    applyWaterFxLayout();
  }
  $('water-fx-editor-toggle').addEventListener('click',()=>setWaterFxEditor(!waterFxEditor.active));
  $('water-fx-editor-panel').addEventListener('click',e=>{
    const size=e.target.closest('[data-water-fx-size]');
    if(size){
      const delta=Number(size.dataset.waterFxSize);
      waterFxLayout.width+=delta;waterFxLayout.height+=delta;
      normalizeWaterFxLayout();saveWaterFxLayout();applyWaterFxLayout();return
    }
    const width=e.target.closest('[data-water-fx-width]');
    if(width){
      waterFxLayout.width+=Number(width.dataset.waterFxWidth);
      normalizeWaterFxLayout();saveWaterFxLayout();applyWaterFxLayout();return
    }
    const height=e.target.closest('[data-water-fx-height]');
    if(height){
      waterFxLayout.height+=Number(height.dataset.waterFxHeight);
      normalizeWaterFxLayout();saveWaterFxLayout();applyWaterFxLayout();return
    }
    const move=e.target.closest('[data-water-fx-move]');
    if(move){
      const [dx,dy]=move.dataset.waterFxMove.split(',').map(Number);
      waterFxLayout.x+=dx;waterFxLayout.y+=dy;
      normalizeWaterFxLayout();saveWaterFxLayout();applyWaterFxLayout();return
    }
    if(e.target.closest('[data-water-fx-reset]')){
      waterFxLayout={x:0,y:0,width:100,height:100};
      saveWaterFxLayout();applyWaterFxLayout();return
    }
    if(e.target.closest('[data-water-fx-editor-done]'))setWaterFxEditor(false)
  });
  $('pond').addEventListener('pointerdown',e=>{
    if(!waterFxEditor.active||e.button!==0)return;
    const tile=e.target.closest('[data-cell]');
    if(!tile||!state.fish[Number(tile.dataset.cell)])return;
    e.preventDefault();e.stopImmediatePropagation();
    waterFxEditor.dragging=true;
    waterFxEditor.startX=e.clientX;waterFxEditor.startY=e.clientY;
    waterFxEditor.originX=waterFxLayout.x;waterFxEditor.originY=waterFxLayout.y;
  },true);
  document.addEventListener('pointermove',e=>{
    if(!waterFxEditor.dragging)return;
    const pond=$('pond'),zoom=pond.getBoundingClientRect().width/pond.offsetWidth||1;
    waterFxLayout.x=waterFxEditor.originX+(e.clientX-waterFxEditor.startX)/zoom;
    waterFxLayout.y=waterFxEditor.originY+(e.clientY-waterFxEditor.startY)/zoom;
    normalizeWaterFxLayout();applyWaterFxLayout();
  });
  document.addEventListener('pointerup',()=>{
    if(!waterFxEditor.dragging)return;
    waterFxEditor.dragging=false;saveWaterFxLayout()
  });


  const floatingDecorEditor={
    active:false,
    selected:'Деревянный плот',
    dragging:false,
    startX:0,startY:0,
    originX:0,originY:0
  };

  function normalizeFloatingDecorLayout(name){
    const l=floatingDecorLayouts[name]||(floatingDecorLayouts[name]={...DEFAULT_FLOATING_DECOR_LAYOUT});
    l.x=Math.max(-20,Math.min(120,Number(l.x)||0));
    l.y=Math.max(-20,Math.min(120,Number(l.y)||0));
    l.width=Math.max(20,Math.min(300,Number(l.width)||100));
    l.height=Math.max(20,Math.min(300,Number(l.height)||100));
    l.size=Math.max(20,Math.min(300,Number(l.size)||100));
    return l;
  }

  function saveFloatingDecorLayouts(){
    try{localStorage.setItem(FLOATING_DECOR_EDITOR_KEY,JSON.stringify(floatingDecorLayouts))}catch{}
  }

  function updateFloatingDecorEditorUI(){
    const name=floatingDecorEditor.selected;
    const l=normalizeFloatingDecorLayout(name);
    const title=$('floating-decor-editor-title');
    const select=$('floating-decor-editor-select');
    const size=$('floating-decor-size-value');
    const width=$('floating-decor-width-value');
    const height=$('floating-decor-height-value');
    const pos=$('floating-decor-position-value');
    if(title)title.textContent=name;
    if(select)select.value=name;
    if(size)size.textContent=`${Math.round(l.size)}%`;
    if(width)width.textContent=`${Math.round(l.width)}%`;
    if(height)height.textContent=`${Math.round(l.height)}%`;
    if(pos)pos.textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
  }

  function setFloatingDecorEditor(active){
    if(active)closeOtherEditors('floatingdecor');
    floatingDecorEditor.active=active;
    floatingDecorEditor.dragging=false;
    panScene.classList.toggle('floating-decor-editing',active);
    $('floating-decor-editor-toggle').classList.toggle('active',active);
    $('floating-decor-editor-panel').classList.toggle('hidden',!active);
    $('floating-decor-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор плавучего декора';

    if(active){
      const current=decorPreviewName||state.decorEquipped['Плавучий объект'];
      if(DECOR.some(d=>d.category==='Плавучий объект'&&d.name===current))floatingDecorEditor.selected=current;
    }
    updateFloatingDecorEditorUI();
    renderFloatingDecor();
  }

  $('floating-decor-editor-toggle').addEventListener('click',()=>setFloatingDecorEditor(!floatingDecorEditor.active));

  $('floating-decor-editor-select').addEventListener('change',e=>{
    floatingDecorEditor.selected=e.target.value;
    updateFloatingDecorEditorUI();
    renderFloatingDecor();
  });

  $('floating-decor-editor-panel').addEventListener('click',e=>{
    const name=floatingDecorEditor.selected;
    const l=normalizeFloatingDecorLayout(name);

    const size=e.target.closest('[data-floating-decor-size]');
    if(size){
      l.size+=Number(size.dataset.floatingDecorSize);
      normalizeFloatingDecorLayout(name);saveFloatingDecorLayouts();updateFloatingDecorEditorUI();renderFloatingDecor();return
    }

    const width=e.target.closest('[data-floating-decor-width]');
    if(width){
      l.width+=Number(width.dataset.floatingDecorWidth);
      normalizeFloatingDecorLayout(name);saveFloatingDecorLayouts();updateFloatingDecorEditorUI();renderFloatingDecor();return
    }

    const height=e.target.closest('[data-floating-decor-height]');
    if(height){
      l.height+=Number(height.dataset.floatingDecorHeight);
      normalizeFloatingDecorLayout(name);saveFloatingDecorLayouts();updateFloatingDecorEditorUI();renderFloatingDecor();return
    }

    const move=e.target.closest('[data-floating-decor-move]');
    if(move){
      const [dx,dy]=move.dataset.floatingDecorMove.split(',').map(Number);
      l.x+=dx;l.y+=dy;
      normalizeFloatingDecorLayout(name);saveFloatingDecorLayouts();updateFloatingDecorEditorUI();renderFloatingDecor();return
    }

    if(e.target.closest('[data-floating-decor-reset]')){
      floatingDecorLayouts[name]={...DEFAULT_FLOATING_DECOR_LAYOUT};
      saveFloatingDecorLayouts();updateFloatingDecorEditorUI();renderFloatingDecor();return
    }

    if(e.target.closest('[data-floating-decor-editor-done]')){
      saveFloatingDecorLayouts();
      setFloatingDecorEditor(false);
    }
  });

  $('floating-decor-layer').addEventListener('click',e=>{
    if(e.target.closest('[data-cancel-decor-preview]')){
      e.preventDefault();
      e.stopPropagation();
      cancelDecorPreview();
      notify('Примерка отменена');
    }
  });

  $('floating-decor-layer').addEventListener('pointerdown',e=>{
    if(!floatingDecorEditor.active||e.button!==0)return;
    const image=e.target.closest('.floating-decor-image');
    const motion=e.target.closest('.floating-decor-motion');
    if(!image&&!motion)return;
    e.preventDefault();e.stopPropagation();
    const name=image?.dataset.floatingDecorName||motion?.dataset.decorTitle||floatingDecorEditor.selected;
    floatingDecorEditor.selected=name;
    const l=normalizeFloatingDecorLayout(name);
    floatingDecorEditor.dragging=true;
    floatingDecorEditor.startX=e.clientX;
    floatingDecorEditor.startY=e.clientY;
    floatingDecorEditor.originX=l.x;
    floatingDecorEditor.originY=l.y;
    updateFloatingDecorEditorUI();
  });

  document.addEventListener('pointermove',e=>{
    if(!floatingDecorEditor.dragging)return;
    const worldRect=$('pan-scene').getBoundingClientRect();
    const name=floatingDecorEditor.selected;
    const l=normalizeFloatingDecorLayout(name);
    l.x=floatingDecorEditor.originX+(e.clientX-floatingDecorEditor.startX)/Math.max(1,worldRect.width)*100;
    l.y=floatingDecorEditor.originY+(e.clientY-floatingDecorEditor.startY)/Math.max(1,worldRect.height)*100;
    normalizeFloatingDecorLayout(name);
    updateFloatingDecorEditorUI();
    renderFloatingDecor();
  });

  document.addEventListener('pointerup',()=>{
    if(!floatingDecorEditor.dragging)return;
    floatingDecorEditor.dragging=false;
    saveFloatingDecorLayouts();
  });


  const guardDecorEditor={
    active:false,
    dragging:false,
    startX:0,startY:0,
    originX:0,originY:0
  };

  function getGuardDecorName(){
    return state.decorEquipped['Сторож']||'Сторож';
  }

  function normalizeGuardDecorLayout(name){
    const l=guardDecorLayouts[name]||(guardDecorLayouts[name]={...DEFAULT_GUARD_DECOR_LAYOUT});
    l.x=Math.max(-20,Math.min(120,Number(l.x)||0));
    l.y=Math.max(-20,Math.min(120,Number(l.y)||0));
    l.width=Math.max(20,Math.min(300,Number(l.width)||100));
    l.height=Math.max(20,Math.min(300,Number(l.height)||100));
    l.size=Math.max(20,Math.min(300,Number(l.size)||100));
    return l;
  }

  function saveGuardDecorLayouts(){
    try{localStorage.setItem(GUARD_DECOR_EDITOR_KEY,JSON.stringify(guardDecorLayouts))}catch{}
  }

  function updateGuardDecorEditorUI(){
    const name=getGuardDecorName();
    const l=normalizeGuardDecorLayout(name);
    $('guard-decor-editor-title').textContent=name;
    $('guard-decor-size-value').textContent=`${Math.round(l.size)}%`;
    $('guard-decor-width-value').textContent=`${Math.round(l.width)}%`;
    $('guard-decor-height-value').textContent=`${Math.round(l.height)}%`;
    $('guard-decor-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
  }

  function setGuardDecorEditor(active){
    const name=getGuardDecorName();
    const item=DECOR.find(d=>d.category==='Сторож'&&d.name===name&&d.image);
    if(active&&!item){
      notify('Сначала установите сторожа с изображением');
      return;
    }
    if(active)closeOtherEditors('guarddecor');
    guardDecorEditor.active=active;
    guardDecorEditor.dragging=false;
    panScene.classList.toggle('guard-decor-editing',active);
    $('guard-decor-editor-toggle').classList.toggle('active',active);
    $('guard-decor-editor-panel').classList.toggle('hidden',!active);
    $('guard-decor-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор сторожа';
    updateGuardDecorEditorUI();
    renderGuardDecor();
  }

  $('guard-decor-editor-toggle').addEventListener('click',()=>setGuardDecorEditor(!guardDecorEditor.active));

  $('guard-decor-editor-panel').addEventListener('click',e=>{
    const name=getGuardDecorName();
    const l=normalizeGuardDecorLayout(name);

    const size=e.target.closest('[data-guard-decor-size]');
    if(size){
      l.size+=Number(size.dataset.guardDecorSize);
      normalizeGuardDecorLayout(name);saveGuardDecorLayouts();updateGuardDecorEditorUI();renderGuardDecor();return;
    }

    const width=e.target.closest('[data-guard-decor-width]');
    if(width){
      l.width+=Number(width.dataset.guardDecorWidth);
      normalizeGuardDecorLayout(name);saveGuardDecorLayouts();updateGuardDecorEditorUI();renderGuardDecor();return;
    }

    const height=e.target.closest('[data-guard-decor-height]');
    if(height){
      l.height+=Number(height.dataset.guardDecorHeight);
      normalizeGuardDecorLayout(name);saveGuardDecorLayouts();updateGuardDecorEditorUI();renderGuardDecor();return;
    }

    const move=e.target.closest('[data-guard-decor-move]');
    if(move){
      const [dx,dy]=move.dataset.guardDecorMove.split(',').map(Number);
      l.x+=dx;l.y+=dy;
      normalizeGuardDecorLayout(name);saveGuardDecorLayouts();updateGuardDecorEditorUI();renderGuardDecor();return;
    }

    if(e.target.closest('[data-guard-decor-reset]')){
      guardDecorLayouts[name]={...DEFAULT_GUARD_DECOR_LAYOUT};
      saveGuardDecorLayouts();updateGuardDecorEditorUI();renderGuardDecor();return;
    }

    if(e.target.closest('[data-guard-decor-editor-done]')){
      saveGuardDecorLayouts();
      setGuardDecorEditor(false);
    }
  });

  $('guard-decor-layer').addEventListener('pointerdown',e=>{
    if(!guardDecorEditor.active||e.button!==0)return;
    const object=e.target.closest('.guard-decor-object');
    if(!object)return;

    e.preventDefault();
    e.stopPropagation();

    const name=getGuardDecorName();
    const l=normalizeGuardDecorLayout(name);
    guardDecorEditor.dragging=true;
    guardDecorEditor.startX=e.clientX;
    guardDecorEditor.startY=e.clientY;
    guardDecorEditor.originX=l.x;
    guardDecorEditor.originY=l.y;
  });

  $('guard-decor-layer').addEventListener('click',e=>{
    if(guardDecorEditor.active||!e.target.closest('.guard-decor-object'))return;
    e.preventDefault();e.stopPropagation();
    const food=GUARD_FOODS[pendingItem];
    if(!food)return;
    const itemName=pendingItem;
    if(!consumePendingItem()){pendingItem=null;mode='pointer';hideHeldItemCursor();render();return}
    const now=Date.now(),current=Math.max(now,Number(state.guardFoodUntil)||0);
    state.guardFoodUntil=Math.min(now+GUARD_MAX_ACTIVITY_MS,current+food.durationMs);
    save();finishPendingItem(`${itemName}: срок работы сторожа теперь ${formatCountdownMs(state.guardFoodUntil-now)}`);render();
  });

  document.addEventListener('pointermove',e=>{
    if(!guardDecorEditor.dragging)return;
    const rect=$('pan-scene').getBoundingClientRect();
    const name=getGuardDecorName();
    const l=normalizeGuardDecorLayout(name);
    l.x=guardDecorEditor.originX+(e.clientX-guardDecorEditor.startX)/Math.max(1,rect.width)*100;
    l.y=guardDecorEditor.originY+(e.clientY-guardDecorEditor.startY)/Math.max(1,rect.height)*100;
    normalizeGuardDecorLayout(name);
    updateGuardDecorEditorUI();
    renderGuardDecor();
  });

  document.addEventListener('pointerup',()=>{
    if(!guardDecorEditor.dragging)return;
    guardDecorEditor.dragging=false;
    saveGuardDecorLayouts();
  });


  const houseDecorEditor={
    active:false,
    dragging:false,
    startX:0,startY:0,
    originX:0,originY:0
  };

  function getHouseDecorName(){
    return state.decorEquipped['Дом']||'Хибара';
  }

  function normalizeHouseDecorLayout(name){
    const l=houseDecorLayouts[name]||(houseDecorLayouts[name]={...DEFAULT_HOUSE_DECOR_LAYOUT});
    l.x=Math.max(-30,Math.min(130,Number(l.x)||0));
    l.y=Math.max(-30,Math.min(130,Number(l.y)||0));
    l.width=Math.max(20,Math.min(350,Number(l.width)||100));
    l.height=Math.max(20,Math.min(350,Number(l.height)||100));
    l.size=Math.max(20,Math.min(350,Number(l.size)||100));
    return l;
  }

  function saveHouseDecorLayouts(){
    try{localStorage.setItem(HOUSE_DECOR_EDITOR_KEY,JSON.stringify(houseDecorLayouts))}catch{}
  }

  function updateHouseDecorEditorUI(){
    const name=getHouseDecorName();
    const l=normalizeHouseDecorLayout(name);
    $('house-decor-editor-title').textContent=name;
    $('house-decor-size-value').textContent=`${Math.round(l.size)}%`;
    $('house-decor-width-value').textContent=`${Math.round(l.width)}%`;
    $('house-decor-height-value').textContent=`${Math.round(l.height)}%`;
    $('house-decor-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
  }

  function setHouseDecorEditor(active){
    const name=getHouseDecorName();
    const item=DECOR.find(d=>d.category==='Дом'&&d.name===name&&d.image);

    if(active&&!item){
      notify('Сначала купите и установите дом');
      return;
    }

    if(active)closeOtherEditors('housedecor');
    houseDecorEditor.active=active;
    houseDecorEditor.dragging=false;

    panScene.classList.toggle('house-decor-editing',active);
    $('house-decor-editor-toggle').classList.toggle('active',active);
    $('house-decor-editor-panel').classList.toggle('hidden',!active);
    $('house-decor-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор дома';

    updateHouseDecorEditorUI();
    renderHouseDecor();
  }

  $('house-decor-editor-toggle').addEventListener('click',()=>setHouseDecorEditor(!houseDecorEditor.active));

  $('house-decor-editor-panel').addEventListener('click',e=>{
    const name=getHouseDecorName();
    const l=normalizeHouseDecorLayout(name);

    const size=e.target.closest('[data-house-decor-size]');
    if(size){
      l.size+=Number(size.dataset.houseDecorSize);
      normalizeHouseDecorLayout(name);
      saveHouseDecorLayouts();
      updateHouseDecorEditorUI();
      renderHouseDecor();
      return;
    }

    const width=e.target.closest('[data-house-decor-width]');
    if(width){
      l.width+=Number(width.dataset.houseDecorWidth);
      normalizeHouseDecorLayout(name);
      saveHouseDecorLayouts();
      updateHouseDecorEditorUI();
      renderHouseDecor();
      return;
    }

    const height=e.target.closest('[data-house-decor-height]');
    if(height){
      l.height+=Number(height.dataset.houseDecorHeight);
      normalizeHouseDecorLayout(name);
      saveHouseDecorLayouts();
      updateHouseDecorEditorUI();
      renderHouseDecor();
      return;
    }

    const move=e.target.closest('[data-house-decor-move]');
    if(move){
      const [dx,dy]=move.dataset.houseDecorMove.split(',').map(Number);
      l.x+=dx;
      l.y+=dy;
      normalizeHouseDecorLayout(name);
      saveHouseDecorLayouts();
      updateHouseDecorEditorUI();
      renderHouseDecor();
      return;
    }

    if(e.target.closest('[data-house-decor-reset]')){
      houseDecorLayouts[name]={...DEFAULT_HOUSE_DECOR_LAYOUT};
      saveHouseDecorLayouts();
      updateHouseDecorEditorUI();
      renderHouseDecor();
      return;
    }

    if(e.target.closest('[data-house-decor-editor-done]')){
      saveHouseDecorLayouts();
      setHouseDecorEditor(false);
    }
  });

  $('house-decor-layer').addEventListener('pointerdown',e=>{
    if(!houseDecorEditor.active||e.button!==0)return;

    const object=e.target.closest('.house-decor-object');
    if(!object)return;

    e.preventDefault();
    e.stopPropagation();

    const name=getHouseDecorName();
    const l=normalizeHouseDecorLayout(name);

    houseDecorEditor.dragging=true;
    houseDecorEditor.startX=e.clientX;
    houseDecorEditor.startY=e.clientY;
    houseDecorEditor.originX=l.x;
    houseDecorEditor.originY=l.y;
  });

  document.addEventListener('pointermove',e=>{
    if(!houseDecorEditor.dragging)return;

    const rect=$('pan-scene').getBoundingClientRect();
    const name=getHouseDecorName();
    const l=normalizeHouseDecorLayout(name);

    l.x=houseDecorEditor.originX+(e.clientX-houseDecorEditor.startX)/Math.max(1,rect.width)*100;
    l.y=houseDecorEditor.originY+(e.clientY-houseDecorEditor.startY)/Math.max(1,rect.height)*100;

    normalizeHouseDecorLayout(name);
    updateHouseDecorEditorUI();
    renderHouseDecor();
  });

  document.addEventListener('pointerup',()=>{
    if(!houseDecorEditor.dragging)return;
    houseDecorEditor.dragging=false;
    saveHouseDecorLayouts();
  });


  const addonSceneEditor={
    active:false,
    selected:null,
    dragging:false,
    startX:0,startY:0,
    originX:0,originY:0
  };

  function purchasedSceneAddonNames(){
    return Object.keys(ADDONS).filter(name=>state.addons?.[name]&&ADDONS[name].sceneImage);
  }

  function normalizeAddonSceneLayout(name){
    const defaults=ADDON_SCENE_DEFAULTS[name]||{x:50,y:50,width:100,height:100,size:100};
    const l=addonSceneLayouts[name]||(addonSceneLayouts[name]={...defaults});
    l.x=Math.max(-30,Math.min(130,Number(l.x)||0));
    l.y=Math.max(-30,Math.min(130,Number(l.y)||0));
    l.width=Math.max(20,Math.min(350,Number(l.width)||100));
    l.height=Math.max(20,Math.min(350,Number(l.height)||100));
    l.size=Math.max(20,Math.min(350,Number(l.size)||100));
    return l;
  }

  function saveAddonSceneLayouts(){
    try{localStorage.setItem(ADDON_SCENE_EDITOR_KEY,JSON.stringify(addonSceneLayouts))}catch{}
  }

  function refreshAddonSceneSelect(){
    const select=$('addon-scene-editor-select');
    if(!select)return;

    const names=purchasedSceneAddonNames();
    select.innerHTML=names.map(name=>`<option value="${name}">${name}</option>`).join('');

    if(!names.length){
      addonSceneEditor.selected=null;
      return;
    }

    if(!names.includes(addonSceneEditor.selected))addonSceneEditor.selected=names[0];
    select.value=addonSceneEditor.selected;
  }

  function updateAddonSceneEditorUI(){
    refreshAddonSceneSelect();

    const name=addonSceneEditor.selected;
    if(!name){
      $('addon-scene-editor-title').textContent='Нет купленных дополнений';
      return;
    }

    const l=normalizeAddonSceneLayout(name);
    $('addon-scene-editor-title').textContent=name;
    $('addon-scene-size-value').textContent=`${Math.round(l.size)}%`;
    $('addon-scene-width-value').textContent=`${Math.round(l.width)}%`;
    $('addon-scene-height-value').textContent=`${Math.round(l.height)}%`;
    $('addon-scene-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
  }

  function setAddonSceneEditor(active){
    const names=purchasedSceneAddonNames();

    if(active)closeOtherEditors('addonscene');

    addonSceneEditor.active=active;
    addonSceneEditor.dragging=false;

    if(active&&!addonSceneEditor.selected)addonSceneEditor.selected=names[0]||null;

    panScene.classList.toggle('addon-scene-editing',active);
    $('addon-scene-editor-toggle').classList.toggle('active',active);
    $('addon-scene-editor-panel').classList.toggle('hidden',!active);
    $('addon-scene-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор дополнений';

    updateAddonSceneEditorUI();
    renderSceneAddons();
  }

  $('addon-scene-editor-toggle').addEventListener('click',()=>setAddonSceneEditor(!addonSceneEditor.active));

  $('addon-scene-editor-select').addEventListener('change',e=>{
    addonSceneEditor.selected=e.target.value;
    updateAddonSceneEditorUI();
    renderSceneAddons();
  });

  $('addon-scene-editor-panel').addEventListener('click',e=>{
    const name=addonSceneEditor.selected;
    if(!name)return;

    const l=normalizeAddonSceneLayout(name);

    const size=e.target.closest('[data-addon-scene-size]');
    if(size){
      l.size+=Number(size.dataset.addonSceneSize);
      normalizeAddonSceneLayout(name);saveAddonSceneLayouts();updateAddonSceneEditorUI();renderSceneAddons();return;
    }

    const width=e.target.closest('[data-addon-scene-width]');
    if(width){
      l.width+=Number(width.dataset.addonSceneWidth);
      normalizeAddonSceneLayout(name);saveAddonSceneLayouts();updateAddonSceneEditorUI();renderSceneAddons();return;
    }

    const height=e.target.closest('[data-addon-scene-height]');
    if(height){
      l.height+=Number(height.dataset.addonSceneHeight);
      normalizeAddonSceneLayout(name);saveAddonSceneLayouts();updateAddonSceneEditorUI();renderSceneAddons();return;
    }

    const move=e.target.closest('[data-addon-scene-move]');
    if(move){
      const [dx,dy]=move.dataset.addonSceneMove.split(',').map(Number);
      l.x+=dx;l.y+=dy;
      normalizeAddonSceneLayout(name);saveAddonSceneLayouts();updateAddonSceneEditorUI();renderSceneAddons();return;
    }

    if(e.target.closest('[data-addon-scene-reset]')){
      addonSceneLayouts[name]={...(ADDON_SCENE_DEFAULTS[name]||{x:50,y:50,width:100,height:100,size:100})};
      saveAddonSceneLayouts();updateAddonSceneEditorUI();renderSceneAddons();return;
    }

    if(e.target.closest('[data-addon-scene-editor-done]')){
      saveAddonSceneLayouts();
      setAddonSceneEditor(false);
    }
  });

  $('addon-layer').addEventListener('pointerdown',e=>{
    if(!addonSceneEditor.active||e.button!==0)return;

    const object=e.target.closest('.scene-addon-object');
    if(!object)return;

    e.preventDefault();
    e.stopPropagation();

    const name=object.dataset.sceneAddon;
    if(!name)return;

    addonSceneEditor.selected=name;
    const l=normalizeAddonSceneLayout(name);

    addonSceneEditor.dragging=true;
    addonSceneEditor.startX=e.clientX;
    addonSceneEditor.startY=e.clientY;
    addonSceneEditor.originX=l.x;
    addonSceneEditor.originY=l.y;

    updateAddonSceneEditorUI();
  });

  document.addEventListener('pointermove',e=>{
    if(!addonSceneEditor.dragging||!addonSceneEditor.selected)return;

    const rect=$('pan-scene').getBoundingClientRect();
    const name=addonSceneEditor.selected;
    const l=normalizeAddonSceneLayout(name);

    l.x=addonSceneEditor.originX+(e.clientX-addonSceneEditor.startX)/Math.max(1,rect.width)*100;
    l.y=addonSceneEditor.originY+(e.clientY-addonSceneEditor.startY)/Math.max(1,rect.height)*100;

    normalizeAddonSceneLayout(name);
    updateAddonSceneEditorUI();
    renderSceneAddons();
  });

  document.addEventListener('pointerup',()=>{
    if(!addonSceneEditor.dragging)return;
    addonSceneEditor.dragging=false;
    saveAddonSceneLayouts();
  });


  const waterfallDecorEditor={
    active:false,
    dragging:false,
    startX:0,startY:0,
    originX:0,originY:0
  };

  function getWaterfallDecorName(){
    const preview=decorPreviewName&&DECOR.find(item=>item.name===decorPreviewName&&item.category==='Водопад');
    return preview?.name||state.decorEquipped['Водопад']||'Водопад ручей';
  }

  function normalizeWaterfallDecorLayout(name){
    const l=waterfallDecorLayouts[name]||(waterfallDecorLayouts[name]={...DEFAULT_WATERFALL_DECOR_LAYOUT});
    l.x=Math.max(-30,Math.min(130,Number(l.x)||0));
    l.y=Math.max(-30,Math.min(130,Number(l.y)||0));
    l.width=Math.max(20,Math.min(350,Number(l.width)||100));
    l.height=Math.max(20,Math.min(350,Number(l.height)||100));
    l.size=Math.max(20,Math.min(350,Number(l.size)||100));
    return l;
  }

  function saveWaterfallDecorLayouts(){
    try{localStorage.setItem(WATERFALL_DECOR_EDITOR_KEY,JSON.stringify(waterfallDecorLayouts))}catch{}
  }

  function updateWaterfallDecorEditorUI(){
    const name=getWaterfallDecorName();
    const l=normalizeWaterfallDecorLayout(name);
    $('waterfall-decor-editor-title').textContent=name;
    $('waterfall-decor-size-value').textContent=`${Math.round(l.size)}%`;
    $('waterfall-decor-width-value').textContent=`${Math.round(l.width)}%`;
    $('waterfall-decor-height-value').textContent=`${Math.round(l.height)}%`;
    $('waterfall-decor-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
  }

  function setWaterfallDecorEditor(active){
    if(active)closeOtherEditors('waterfalldecor');
    waterfallDecorEditor.active=active;
    waterfallDecorEditor.dragging=false;
    panScene.classList.toggle('waterfall-decor-editing',active);
    $('waterfall-decor-editor-toggle').classList.toggle('active',active);
    $('waterfall-decor-editor-panel').classList.toggle('hidden',!active);
    $('waterfall-decor-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор водопада';
    updateWaterfallDecorEditorUI();
    renderWaterfallDecor();
  }

  $('waterfall-decor-editor-toggle').addEventListener('click',()=>setWaterfallDecorEditor(!waterfallDecorEditor.active));

  $('waterfall-decor-editor-panel').addEventListener('click',e=>{
    const name=getWaterfallDecorName();
    const l=normalizeWaterfallDecorLayout(name);

    const size=e.target.closest('[data-waterfall-decor-size]');
    if(size){
      l.size+=Number(size.dataset.waterfallDecorSize);
      normalizeWaterfallDecorLayout(name);saveWaterfallDecorLayouts();updateWaterfallDecorEditorUI();renderWaterfallDecor();return;
    }

    const width=e.target.closest('[data-waterfall-decor-width]');
    if(width){
      l.width+=Number(width.dataset.waterfallDecorWidth);
      normalizeWaterfallDecorLayout(name);saveWaterfallDecorLayouts();updateWaterfallDecorEditorUI();renderWaterfallDecor();return;
    }

    const height=e.target.closest('[data-waterfall-decor-height]');
    if(height){
      l.height+=Number(height.dataset.waterfallDecorHeight);
      normalizeWaterfallDecorLayout(name);saveWaterfallDecorLayouts();updateWaterfallDecorEditorUI();renderWaterfallDecor();return;
    }

    const move=e.target.closest('[data-waterfall-decor-move]');
    if(move){
      const [dx,dy]=move.dataset.waterfallDecorMove.split(',').map(Number);
      l.x+=dx;l.y+=dy;
      normalizeWaterfallDecorLayout(name);saveWaterfallDecorLayouts();updateWaterfallDecorEditorUI();renderWaterfallDecor();return;
    }

    if(e.target.closest('[data-waterfall-decor-reset]')){
      waterfallDecorLayouts[name]={...DEFAULT_WATERFALL_DECOR_LAYOUT};
      saveWaterfallDecorLayouts();updateWaterfallDecorEditorUI();renderWaterfallDecor();return;
    }

    if(e.target.closest('[data-waterfall-decor-editor-done]')){
      saveWaterfallDecorLayouts();
      setWaterfallDecorEditor(false);
    }
  });

  $('waterfall-decor-layer').addEventListener('click',e=>{
    if(e.target.closest('[data-cancel-decor-preview]')){
      e.preventDefault();e.stopPropagation();cancelDecorPreview();notify('Примерка отменена');
    }
  });

  $('waterfall-decor-layer').addEventListener('pointerdown',e=>{
    if(!waterfallDecorEditor.active||e.button!==0)return;
    const object=e.target.closest('.waterfall-decor-object');
    if(!object)return;
    e.preventDefault();e.stopPropagation();

    const name=getWaterfallDecorName();
    const l=normalizeWaterfallDecorLayout(name);
    waterfallDecorEditor.dragging=true;
    waterfallDecorEditor.startX=e.clientX;
    waterfallDecorEditor.startY=e.clientY;
    waterfallDecorEditor.originX=l.x;
    waterfallDecorEditor.originY=l.y;
  });

  document.addEventListener('pointermove',e=>{
    if(!waterfallDecorEditor.dragging)return;
    const rect=$('pan-scene').getBoundingClientRect();
    const name=getWaterfallDecorName();
    const l=normalizeWaterfallDecorLayout(name);
    l.x=waterfallDecorEditor.originX+(e.clientX-waterfallDecorEditor.startX)/Math.max(1,rect.width)*100;
    l.y=waterfallDecorEditor.originY+(e.clientY-waterfallDecorEditor.startY)/Math.max(1,rect.height)*100;
    normalizeWaterfallDecorLayout(name);
    updateWaterfallDecorEditorUI();
    renderWaterfallDecor();
  });

  document.addEventListener('pointerup',()=>{
    if(!waterfallDecorEditor.dragging)return;
    waterfallDecorEditor.dragging=false;
    saveWaterfallDecorLayouts();
  });

  const fountainDecorEditor={active:false,dragging:false,startX:0,startY:0,originX:0,originY:0};
  const getFountainDecorName=()=>state.decorEquipped['Фонтан']||'';
  function normalizeFountainDecorLayout(name){const l=fountainDecorLayouts[name]||(fountainDecorLayouts[name]={...DEFAULT_FOUNTAIN_DECOR_LAYOUT});l.x=Math.max(-30,Math.min(130,Number(l.x)||0));l.y=Math.max(-30,Math.min(130,Number(l.y)||0));l.width=Math.max(20,Math.min(350,Number(l.width)||100));l.height=Math.max(20,Math.min(350,Number(l.height)||100));l.size=Math.max(20,Math.min(350,Number(l.size)||100));return l}
  function saveFountainDecorLayouts(){try{localStorage.setItem(FOUNTAIN_DECOR_EDITOR_KEY,JSON.stringify(fountainDecorLayouts))}catch{}}
  function updateFountainDecorEditorUI(){const name=getFountainDecorName();if(!name)return;const l=normalizeFountainDecorLayout(name);$('fountain-decor-editor-title').textContent=name;$('fountain-decor-size-value').textContent=`${Math.round(l.size)}%`;$('fountain-decor-width-value').textContent=`${Math.round(l.width)}%`;$('fountain-decor-height-value').textContent=`${Math.round(l.height)}%`;$('fountain-decor-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`}
  function setFountainDecorEditor(active){const name=getFountainDecorName();if(active&&!name){notify('Сначала купите и установите фонтан');return}if(active)closeOtherEditors('fountaindecor');fountainDecorEditor.active=active;fountainDecorEditor.dragging=false;panScene.classList.toggle('fountain-decor-editing',active);$('fountain-decor-editor-toggle').classList.toggle('active',active);$('fountain-decor-editor-panel').classList.toggle('hidden',!active);$('fountain-decor-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор фонтанов';if(active)updateFountainDecorEditorUI();renderFountainDecor()}
  $('fountain-decor-editor-toggle').addEventListener('click',()=>setFountainDecorEditor(!fountainDecorEditor.active));
  $('fountain-decor-editor-panel').addEventListener('click',e=>{const name=getFountainDecorName();if(!name)return;const l=normalizeFountainDecorLayout(name),size=e.target.closest('[data-fountain-decor-size]'),width=e.target.closest('[data-fountain-decor-width]'),height=e.target.closest('[data-fountain-decor-height]'),move=e.target.closest('[data-fountain-decor-move]');if(size)l.size+=Number(size.dataset.fountainDecorSize);else if(width)l.width+=Number(width.dataset.fountainDecorWidth);else if(height)l.height+=Number(height.dataset.fountainDecorHeight);else if(move){const[dx,dy]=move.dataset.fountainDecorMove.split(',').map(Number);l.x+=dx;l.y+=dy}else if(e.target.closest('[data-fountain-decor-reset]'))fountainDecorLayouts[name]={...DEFAULT_FOUNTAIN_DECOR_LAYOUT};else if(e.target.closest('[data-fountain-decor-editor-done]')){saveFountainDecorLayouts();setFountainDecorEditor(false);return}else return;normalizeFountainDecorLayout(name);saveFountainDecorLayouts();updateFountainDecorEditorUI();renderFountainDecor()});
  $('fountain-decor-layer').addEventListener('click',e=>{if(e.target.closest('[data-cancel-decor-preview]')){e.preventDefault();e.stopPropagation();cancelDecorPreview();notify('Примерка отменена')}});
  $('fountain-decor-layer').addEventListener('pointerdown',e=>{if(!fountainDecorEditor.active||e.button!==0)return;const object=e.target.closest('.fountain-decor-object');if(!object)return;e.preventDefault();e.stopPropagation();const l=normalizeFountainDecorLayout(getFountainDecorName());fountainDecorEditor.dragging=true;fountainDecorEditor.startX=e.clientX;fountainDecorEditor.startY=e.clientY;fountainDecorEditor.originX=l.x;fountainDecorEditor.originY=l.y});
  document.addEventListener('pointermove',e=>{if(!fountainDecorEditor.dragging)return;const rect=$('pan-scene').getBoundingClientRect(),name=getFountainDecorName(),l=normalizeFountainDecorLayout(name);l.x=fountainDecorEditor.originX+(e.clientX-fountainDecorEditor.startX)/Math.max(1,rect.width)*100;l.y=fountainDecorEditor.originY+(e.clientY-fountainDecorEditor.startY)/Math.max(1,rect.height)*100;normalizeFountainDecorLayout(name);updateFountainDecorEditorUI();renderFountainDecor()});
  document.addEventListener('pointerup',()=>{if(!fountainDecorEditor.dragging)return;fountainDecorEditor.dragging=false;saveFountainDecorLayouts()});


  const HAZARD_EDITOR_KEY='fish-farm-hazard-editor-layouts-v4';
  const DEFAULT_TRASH_LAYOUT={x:0,y:0,size:100,rotate:0};
  const DEFAULT_PREDATOR_LAYOUT={x:0,y:0,size:100,rotate:0};
  let hazardEditorLayouts={trash:{...DEFAULT_TRASH_LAYOUT},predator:{...DEFAULT_PREDATOR_LAYOUT}};
  try{
    const saved=JSON.parse(localStorage.getItem(HAZARD_EDITOR_KEY))||{};
    hazardEditorLayouts.trash={...DEFAULT_TRASH_LAYOUT,...(saved.trash||{})};
    hazardEditorLayouts.predator={...DEFAULT_PREDATOR_LAYOUT,...(saved.predator||{})};
  }catch{}

  const trashEditor={active:false,dragging:false,startX:0,startY:0,originX:0,originY:0};
  const predatorEditor={active:false,dragging:false,startX:0,startY:0,originX:0,originY:0};

  function normalizeHazardLayout(kind){
    const defaults=kind==='trash'?DEFAULT_TRASH_LAYOUT:DEFAULT_PREDATOR_LAYOUT;
    const l=hazardEditorLayouts[kind]||(hazardEditorLayouts[kind]={...defaults});
    l.x=Math.max(-100,Math.min(100,Number(l.x)||0));
    l.y=Math.max(-100,Math.min(100,Number(l.y)||0));
    l.size=Math.max(25,Math.min(300,Number(l.size)||100));
    l.rotate=Number.isFinite(Number(l.rotate))?Number(l.rotate):0;
    l.rotate=((l.rotate%360)+360)%360;
    return l;
  }

  function saveHazardEditorLayouts(){
    try{localStorage.setItem(HAZARD_EDITOR_KEY,JSON.stringify(hazardEditorLayouts))}catch{}
  }

  function applyHazardEditorLayouts(){
    const trash=normalizeHazardLayout('trash');
    const predator=normalizeHazardLayout('predator');
    document.querySelectorAll('.trash-hazard').forEach(el=>{
      el.style.setProperty('--hazard-x',`${trash.x}%`);
      el.style.setProperty('--hazard-y',`${trash.y}%`);
      el.style.setProperty('--hazard-scale',`${trash.size/100}`);
      el.style.setProperty('--hazard-rotate',`${trash.rotate}deg`);
    });
    document.querySelectorAll('.predator-hazard').forEach(el=>{
      el.style.setProperty('--hazard-x',`${predator.x}%`);
      el.style.setProperty('--hazard-y',`${predator.y}%`);
      el.style.setProperty('--hazard-scale',`${predator.size/100}`);
      el.style.setProperty('--hazard-rotate',`${predator.rotate}deg`);
    });
  }

  function updateTrashEditorUI(){
    const l=normalizeHazardLayout('trash');
    $('trash-size-value').textContent=`${Math.round(l.size)}%`;
    $('trash-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
    $('trash-rotate-value').textContent=`${Math.round(l.rotate)}°`;
  }

  function updatePredatorEditorUI(){
    const l=normalizeHazardLayout('predator');
    $('predator-size-value').textContent=`${Math.round(l.size)}%`;
    $('predator-position-value').textContent=`X ${Math.round(l.x)} · Y ${Math.round(l.y)}`;
    $('predator-rotate-value').textContent=`${Math.round(l.rotate)}°`;
  }

  function setTrashEditor(active){
    if(active)closeOtherEditors('trashhazard');
    trashEditor.active=active;
    trashEditor.dragging=false;
    $('pan-scene').classList.toggle('trash-hazard-editing',active);
    $('trash-editor-toggle').classList.toggle('active',active);
    $('trash-editor-panel').classList.toggle('hidden',!active);
    $('trash-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор мусора';
    updateTrashEditorUI();
    applyHazardEditorLayouts();
  }

  function setPredatorEditor(active){
    if(active)closeOtherEditors('predatorhazard');
    predatorEditor.active=active;
    predatorEditor.dragging=false;
    $('pan-scene').classList.toggle('predator-hazard-editing',active);
    $('predator-editor-toggle').classList.toggle('active',active);
    $('predator-editor-panel').classList.toggle('hidden',!active);
    $('predator-editor-toggle').querySelector('span').textContent=active?'Редактор включён':'Редактор хищника';
    updatePredatorEditorUI();
    applyHazardEditorLayouts();
  }

  $('trash-editor-toggle').addEventListener('click',()=>setTrashEditor(!trashEditor.active));
  $('predator-editor-toggle').addEventListener('click',()=>setPredatorEditor(!predatorEditor.active));

  $('trash-editor-panel').addEventListener('click',e=>{
    const l=normalizeHazardLayout('trash');
    const size=e.target.closest('[data-trash-size]');
    if(size){l.size+=Number(size.dataset.trashSize);normalizeHazardLayout('trash');saveHazardEditorLayouts();updateTrashEditorUI();applyHazardEditorLayouts();return}
    const move=e.target.closest('[data-trash-move]');
    if(move){const [dx,dy]=move.dataset.trashMove.split(',').map(Number);l.x+=dx;l.y+=dy;normalizeHazardLayout('trash');saveHazardEditorLayouts();updateTrashEditorUI();applyHazardEditorLayouts();return}
    const rotate=e.target.closest('[data-trash-rotate]');
    if(rotate){l.rotate+=Number(rotate.dataset.trashRotate);normalizeHazardLayout('trash');saveHazardEditorLayouts();updateTrashEditorUI();applyHazardEditorLayouts();return}
    if(e.target.closest('[data-trash-reset]')){hazardEditorLayouts.trash={...DEFAULT_TRASH_LAYOUT};saveHazardEditorLayouts();updateTrashEditorUI();applyHazardEditorLayouts();return}
    if(e.target.closest('[data-trash-editor-done]')){saveHazardEditorLayouts();setTrashEditor(false)}
  });

  $('predator-editor-panel').addEventListener('click',e=>{
    const l=normalizeHazardLayout('predator');
    const size=e.target.closest('[data-predator-size]');
    if(size){l.size+=Number(size.dataset.predatorSize);normalizeHazardLayout('predator');saveHazardEditorLayouts();updatePredatorEditorUI();applyHazardEditorLayouts();return}
    const move=e.target.closest('[data-predator-move]');
    if(move){const [dx,dy]=move.dataset.predatorMove.split(',').map(Number);l.x+=dx;l.y+=dy;normalizeHazardLayout('predator');saveHazardEditorLayouts();updatePredatorEditorUI();applyHazardEditorLayouts();return}
    const rotate=e.target.closest('[data-predator-rotate]');
    if(rotate){l.rotate+=Number(rotate.dataset.predatorRotate);normalizeHazardLayout('predator');saveHazardEditorLayouts();updatePredatorEditorUI();applyHazardEditorLayouts();return}
    if(e.target.closest('[data-predator-reset]')){hazardEditorLayouts.predator={...DEFAULT_PREDATOR_LAYOUT};saveHazardEditorLayouts();updatePredatorEditorUI();applyHazardEditorLayouts();return}
    if(e.target.closest('[data-predator-editor-done]')){saveHazardEditorLayouts();setPredatorEditor(false)}
  });

  $('pond').addEventListener('pointerdown',e=>{
    if(e.button!==0)return;

    if(trashEditor.active){
      const hazard=e.target.closest('.trash-hazard');
      if(!hazard)return;
      e.preventDefault();e.stopPropagation();
      const l=normalizeHazardLayout('trash');
      trashEditor.dragging=true;
      trashEditor.startX=e.clientX;trashEditor.startY=e.clientY;
      trashEditor.originX=l.x;trashEditor.originY=l.y;
      return;
    }

    if(predatorEditor.active){
      const hazard=e.target.closest('.predator-hazard');
      if(!hazard)return;
      e.preventDefault();e.stopPropagation();
      const l=normalizeHazardLayout('predator');
      predatorEditor.dragging=true;
      predatorEditor.startX=e.clientX;predatorEditor.startY=e.clientY;
      predatorEditor.originX=l.x;predatorEditor.originY=l.y;
    }
  },true);

  document.addEventListener('pointermove',e=>{
    if(trashEditor.dragging){
      const hazard=document.querySelector('.trash-hazard');
      const cell=hazard?.closest('.tile');
      const rect=cell?.getBoundingClientRect();
      if(!rect)return;
      const l=normalizeHazardLayout('trash');
      l.x=trashEditor.originX+(e.clientX-trashEditor.startX)/Math.max(1,rect.width)*100;
      l.y=trashEditor.originY+(e.clientY-trashEditor.startY)/Math.max(1,rect.height)*100;
      normalizeHazardLayout('trash');updateTrashEditorUI();applyHazardEditorLayouts();
    }
    if(predatorEditor.dragging){
      const hazard=document.querySelector('.predator-hazard');
      const cell=hazard?.closest('.tile');
      const rect=cell?.getBoundingClientRect();
      if(!rect)return;
      const l=normalizeHazardLayout('predator');
      l.x=predatorEditor.originX+(e.clientX-predatorEditor.startX)/Math.max(1,rect.width)*100;
      l.y=predatorEditor.originY+(e.clientY-predatorEditor.startY)/Math.max(1,rect.height)*100;
      normalizeHazardLayout('predator');updatePredatorEditorUI();applyHazardEditorLayouts();
    }
  });

  document.addEventListener('pointerup',()=>{
    if(trashEditor.dragging){trashEditor.dragging=false;saveHazardEditorLayouts()}
    if(predatorEditor.dragging){predatorEditor.dragging=false;saveHazardEditorLayouts()}
  });

  function closeOtherEditors(skip){if(skip!=='mainscene'&&mainSceneEditor.active)setMainSceneEditor(false);if(skip!=='pond'&&pondEditor.active)setPondEditor(false);if(skip!=='lily'&&lilyEditor.active)setLilyEditor(false);if(skip!=='cell'&&cellEditor.active)setCellEditor(false);if(skip!=='fish'&&fishEditor.active)setFishEditor(false);if(skip!=='waterfx'&&waterFxEditor.active)setWaterFxEditor(false);if(skip!=='floatingdecor'&&floatingDecorEditor.active)setFloatingDecorEditor(false);if(skip!=='guarddecor'&&guardDecorEditor.active)setGuardDecorEditor(false);if(skip!=='housedecor'&&houseDecorEditor.active)setHouseDecorEditor(false);if(skip!=='addonscene'&&addonSceneEditor.active)setAddonSceneEditor(false);if(skip!=='waterfalldecor'&&waterfallDecorEditor.active)setWaterfallDecorEditor(false);if(skip!=='fountaindecor'&&fountainDecorEditor.active)setFountainDecorEditor(false);if(skip!=='trashhazard'&&trashEditor.active)setTrashEditor(false);if(skip!=='predatorhazard'&&predatorEditor.active)setPredatorEditor(false);if(skip!=='giftdecor'&&giftDecorEditorActive){giftDecorEditorActive=false;$('gift-decor-editor-panel').classList.add('hidden')}}
  $('pond').addEventListener('click',e=>{if(!cellEditor.active)return;e.preventDefault();e.stopImmediatePropagation()},true);
  document.addEventListener('pointermove',e=>{const visual=$('move-cursor-fish'),held=$('held-item-cursor');visual.style.left=`${e.clientX-15}px`;visual.style.top=`${e.clientY-4}px`;held.style.left=`${e.clientX}px`;held.style.top=`${e.clientY}px`});
  document.querySelector('.bottom-tools').addEventListener('click',e=>{const b=e.target.closest('[data-tool]');if(!b)return;cancelDecorPreview();const t=b.dataset.tool;if(t==='inventory'){quickInventory();return}if(t==='underwater'){underwater();return}if(t==='sound'){notify('Звуки пока не добавлены');return}if(t==='music'){notify('Музыка пока не добавлена');return}pendingItem=null;placing=null;placingGift=null;placementCursor=null;movingFrom=null;hideMoveFishCursor();hideHeldItemCursor();mode=mode===t?'pointer':t;render()});
  $('addon-layer').addEventListener('click',e=>{
    const hiveObject=e.target.closest('[data-scene-addon="Пчелиный улей"]'),selectedBees=BEE_TYPES[pendingItem];
    const molluskObject=e.target.closest('[data-scene-addon="Жемчугомоллюск"]');
    if(visitingFriendId&&mode==='friend-steal'&&(hiveObject||molluskObject)){
      e.preventDefault();e.stopPropagation();
      const now=Date.now(),account=accountState(),isHive=!!hiveObject;
      let amount=0,value=0,label='',unit='';
      if(isHive){
        syncHiveProduction();const hive=state.addons?.['Пчелиный улей'],bees=BEE_TYPES[hive?.beesType];
        amount=Math.floor(Number(hive?.honeyKg)||0);
        if(!hive||!bees||amount<bees.capacity){notify('Мёд в улье друга ещё не созрел');return}
        value=amount*150;label='мёд';unit=' кг';
      }else{
        syncMolluskProduction();const mollusk=state.addons?.['Жемчугомоллюск'];amount=Math.floor(Number(mollusk?.pearlPending)||0);
        if(!mollusk||!amount){notify('Жемчуг в жемчугомоллюске друга ещё не созрел');return}
        value=amount*PEARL_SELL_PRICE;label='жемчуг';unit=' шт.';
      }
      const actionsLeft=spendFriendAction('steal','Кража');if(actionsLeft===null)return;
      const guardActive=!!state.addons?.['Сторож']&&(Number(state.guardFoodUntil)||0)>now;
      if(guardActive&&Math.random()<.5){const fine=Math.min(account.coins,Math.max(1,Math.round(value*.5)));account.coins-=fine;save();render();notify(`Сторож поймал вас! ${isHive?'Мёд':'Жемчуг'} остался у друга, штраф: ${money(fine)} монет. Попыток осталось: ${actionsLeft}`);return}
      account.resources=account.resources||{};account.resources.honeyBatches=Array.isArray(account.resources.honeyBatches)?account.resources.honeyBatches:[];account.resources.pearlBatches=Array.isArray(account.resources.pearlBatches)?account.resources.pearlBatches:[];
      if(isHive){storeResourceAmount(account.resources.honeyBatches,'kg',amount,HONEY_BATCH_CAPACITY,'stolen-honey',now);state.addons['Пчелиный улей'].honeyKg=0;state.addons['Пчелиный улей'].honeyLastAt=now}
      else{storeResourceAmount(account.resources.pearlBatches,'qty',amount,PEARL_BATCH_CAPACITY,'stolen-pearls',now);state.addons['Жемчугомоллюск'].pearlPending=0}
      state.messages.push({at:now,read:false,text:`С вашей фермы украли ${label}: ${amount}${unit}.`});
      save();render();notify(`${isHive?'Мёд':'Жемчуг'} украден и добавлен на склад: ${amount}${unit}. Попыток осталось: ${actionsLeft}`);return;
    }
    if(hiveObject&&selectedBees){
      e.preventDefault();e.stopPropagation();
      const hive=state.addons['Пчелиный улей'],beesName=pendingItem,now=Date.now();
      if(!hive||!consumePendingItem())return;
      syncHiveProduction();const moved=storeHoneyKg(hive.honeyKg,now);
      Object.assign(hive,{beesVersion:2,beesType:beesName,honeyKg:0,honeyLastAt:now});
      save();finishPendingItem(`${beesName} помещены в улей${moved?`. Мёд со старых пчёл отправлен на склад: ${moved} кг`:''}`);render();return;
    }
    const molluskFeed=MOLLUSK_FEEDS[pendingItem];
    if(molluskObject&&molluskFeed){
      e.preventDefault();e.stopPropagation();
      const mollusk=state.addons['Жемчугомоллюск'],feedName=pendingItem,now=Date.now();
      if(!mollusk||!consumePendingItem())return;
      Object.assign(mollusk,{feedVersion:2,activeFeed:feedName,feedStartedAt:now,feedUntil:now+MOLLUSK_FEED_DURATION_MS,pearlLastAt:now,pearlProduced:0,pearlTarget:molluskFeed.yield});
      delete mollusk.pearlReadyAt;delete mollusk.pearlStartedAt;delete mollusk.pearlCycleMs;
      save();finishPendingItem(`${feedName} добавлен: корм действует 7 дней`);render();return;
    }
    const honey=e.target.closest('[data-collect-honey]');
    if(honey){
      const hive=state.addons['Пчелиный улей'],now=Date.now();
      if(!hive||now>=hive.expiresAt){syncTimedAddons();render();return;}
      if(mode!=='resource'){notify('Выберите нижний инструмент «Сбор ресурсов», чтобы собрать мёд');return;}
      syncHiveProduction();const bees=BEE_TYPES[hive.beesType],kg=Math.floor(Number(hive.honeyKg)||0);
      if(!bees){notify('Сначала поместите пчёл в улей');return;}
      if(!kg){notify('Мёд ещё производится');return;}
      storeHoneyKg(kg,now);hive.honeyKg=Math.max(0,(Number(hive.honeyKg)||0)-kg);hive.honeyLastAt=now;
      const exactXp=(Number(state.honeyXpRemainder)||0)+kg*30/bees.capacity,xp=Math.floor(exactXp);state.honeyXpRemainder=exactXp-xp;state.xp+=xp;
      save();render();notify(`Собрано ${kg} кг мёда${xp?` и +${xp} опыта`:''}`);return;
    }
    const pearl=e.target.closest('[data-collect-pearl]');
    if(pearl){
      const mollusk=state.addons['Жемчугомоллюск'],now=Date.now();
      if(mode!=='resource'){notify('Выберите нижний инструмент «Сбор ресурсов», чтобы собрать жемчуг');return;}
      syncMolluskProduction();const qty=Math.max(0,Number(mollusk?.pearlPending)||0);
      if(!mollusk||!qty){notify('В моллюске пока нет жемчуга');return;}
      storePearls(qty,now);
      mollusk.pearlPending=0;
      save();render();notify(`Собрано жемчуга: ${qty} шт. Всё отправлено на склад`);return;
    }
  });

  $('window-body').addEventListener('click',e=>{
    const sellHoneyBatch=e.target.closest('[data-sell-honey-batch]');
    if(sellHoneyBatch){
      const index=Number(sellHoneyBatch.dataset.sellHoneyBatch),batches=state.resources.honeyBatches;
      if(!Number.isInteger(index)||index<0||index>=batches.length){storage('Ресурсы');return;}
      const kg=Math.max(0,Number(batches[index].kg)||0);batches.splice(index,1);const earned=kg*150;state.coins+=earned;save();render();storage('Ресурсы');notify(`Продана партия мёда ${kg} кг: +${money(earned)} монет`);return;
    }
    const sellPearlBatch=e.target.closest('[data-sell-pearl-batch]');
    if(sellPearlBatch){
      const index=Number(sellPearlBatch.dataset.sellPearlBatch),batches=state.resources.pearlBatches;
      if(!Number.isInteger(index)||index<0||index>=batches.length){storage('Ресурсы');return;}
      const qty=Math.max(0,Number(batches[index].qty)||0);batches.splice(index,1);const earned=qty*PEARL_SELL_PRICE;state.coins+=earned;save();render();storage('Ресурсы');notify(`Продан сбор жемчуга ${qty} шт.: +${money(earned)} монет`);return;
    }
  });

  $('window-body').addEventListener('input',e=>{if(e.target.matches('[data-item-quantity]')){const qty=wholeQuantity(e.target.value,99),gold=document.querySelector('[data-item-gold]'),green=document.querySelector('[data-item-green]');if(gold)gold.textContent=money(Number(e.target.dataset.itemUnit||0)*qty);if(green)green.textContent=money(Number(e.target.dataset.itemGreenUnit||0)*qty);return}if(!e.target.matches('[data-fish-quantity]')||!detail)return;const qty=wholeQuantity(e.target.value,20),gold=document.querySelector('[data-detail-gold]'),green=document.querySelector('[data-detail-green]');if(gold)gold.textContent=money(detail.cost*qty);if(green)green.textContent=money(detail.greenCost*qty)});
  $('window-body').addEventListener('change',e=>{
    const input=e.target;
    if(input.matches('[data-item-quantity], [data-fish-quantity], [data-catch-quantity]')){
      input.value=wholeQuantity(input.value,Number(input.max));
    }
  });
  $('window-body').addEventListener('click',e=>{if(e.target.closest('[data-open-lottery]')){lottery();return}if(e.target.closest('[data-open-auction]')){auctionLobby();return}const start=e.target.closest('[data-start-auction]');if(start){startAuction(start.dataset.startAuction);return}if(e.target.closest('[data-auction-bid]')){playerAuctionBid();return}if(e.target.closest('[data-confirm-auction-bid]')){dismissTopDetail();playerAuctionBid(true);return}if(e.target.closest('[data-cancel-auction-bid]')){dismissTopDetail();return}if(e.target.closest('[data-close-auction-result]')){dismissTopDetail();return}const pick=e.target.closest('[data-lottery-pick]');if(pick){playLottery(pick);return}if(e.target.closest('[data-lottery-result-close]')){dismissTopDetail();return}if(e.target.closest('[data-lottery-retry]'))lottery()});
  $('window-body').addEventListener('click',e=>{const place=e.target.closest('[data-place-fish]');if(!place)return;e.stopImmediatePropagation();if(!state.inventory[place.dataset.placeFish]){storage();return}pendingItem=null;placingGift=null;movingFrom=null;hideHeldItemCursor();placing=place.dataset.placeFish;placingCurrency=place.dataset.placeCurrency||'gold';placingQty=1;mode='pointer';prepareFishCursor(fishBy(placing));close();render();notify(`Выберите свободную клетку для рыбы, купленной за ${placingCurrency==='green'?'зелёные':'золотые'} монеты`)});
  $('window-body').addEventListener('click',e=>{
    const button=e.target.closest('button[data-sell-catch],button[data-sell-all-catch]');
    if(!button)return;
    e.preventDefault();e.stopImmediatePropagation();
    const sellAll=button.hasAttribute('data-sell-all-catch');
    const id=sellAll?button.dataset.sellAllCatch:button.dataset.sellCatch;
    const f=fishBy(id),stored=Array.isArray(state.catches[id])?[...state.catches[id]]:[];
    if(!f||!stored.length){storage('Рыбы','Выловленные');return}
    const input=document.querySelector(`[data-catch-quantity="${id}"]`);
    const qty=sellAll?stored.length:wholeQuantity(input?.value,stored.length);
    const sold=stored.slice(0,qty),remainingCatch=stored.slice(qty);
    const earned=sold.reduce((sum,item)=>sum+(Number(item?.value??item)||0),0);
    const earnedXp=sold.reduce((sum,item)=>{
      const xp=Number(item?.xp??f.xp);
      return sum+(Number.isFinite(xp)?xp:f.xp);
    },0);
    if(remainingCatch.length)state.catches[id]=remainingCatch;
    else delete state.catches[id];
    state.coins+=earned;state.xp+=earnedXp;
    save();render();storage('Рыбы','Выловленные');
    notify(`${f.name}: продано ${qty} шт., +${money(earned)} монет, +${earnedXp} опыта`)
  });
  $('window-body').addEventListener('click',e=>{
    const buy=e.target.closest('[data-buy-gift]');
    if(buy){e.stopImmediatePropagation();const gift=giftBy(buy.dataset.buyGift);if(!gift)return;const balanceKey=gift.green?'green':'coins',displayCurrency=gift.green?'green':'gold',cost=gift.green||gift.gold;if(state[balanceKey]<cost){fundsWarning(gift.name,`<span class="warning-item-icon">${gift.icon}</span>`,cost,state[balanceKey],displayCurrency);return}state[balanceKey]-=cost;if(gift.direct)state.giftReady[gift.id]=(state.giftReady[gift.id]||0)+1;else state.giftSeeds[gift.id]=(state.giftSeeds[gift.id]||0)+1;save();render();itemPurchaseSuccess(gift.name,gift.icon,cost,displayCurrency);return}
    const place=e.target.closest('[data-place-gift]');
    if(place){e.stopImmediatePropagation();const gift=giftBy(place.dataset.placeGift);if(!gift||!state.giftSeeds[gift.id])return;placing=null;placementCursor=null;movingFrom=null;placingGift=gift.id;pendingItem=null;mode='pointer';hideMoveFishCursor();close();const held=$('held-item-cursor');held.innerHTML=giftStageIcon(gift,1);held.classList.add('visible');$('world').classList.add('item-in-hand');render();notify('Выберите свободную клетку для подарка');return}
    const openReady=e.target.closest('[data-open-ready-gift], [data-direct-gift]');
    if(openReady){e.stopImmediatePropagation();shop('За друзей');return}
    const self=e.target.closest('[data-gift-self]');
    if(self){e.stopImmediatePropagation();const gift=giftBy(self.dataset.giftSelf);if(!gift||!(state.giftReady[gift.id]>0))return;state.giftReady[gift.id]--;if(state.giftReady[gift.id]<=0)delete state.giftReady[gift.id];state.giftDecor[gift.id]=(state.giftDecor[gift.id]||0)+1;state.placedGiftDecor[gift.id]=true;save();close();render();notify(`${gift.name} оставлен вам и установлен на главном экране`);return}
    const friend=e.target.closest('[data-gift-friend]');
    if(friend){e.stopImmediatePropagation();const gift=giftBy(friend.dataset.giftFriend);if(gift&&(state.giftReady[gift.id]||0)>0)giftFriendChooser(gift);return}
    const selected=e.target.closest('[data-select-gift-friend]');
    if(selected){e.stopImmediatePropagation();const gift=giftBy(selected.dataset.giftId),target=friendBy(selected.dataset.selectGiftFriend);if(gift&&target)giftSendConfirmation(gift,target);return}
    const back=e.target.closest('[data-back-to-friends]');
    if(back){e.stopImmediatePropagation();const gift=giftBy(back.dataset.backToFriends);if(gift)giftFriendChooser(gift);return}
    const confirm=e.target.closest('[data-confirm-gift-send]');
    if(confirm){e.stopImmediatePropagation();const gift=giftBy(confirm.dataset.confirmGiftSend),target=friendBy(confirm.dataset.friendId);if(!gift||!target||!(state.giftReady[gift.id]>0)){shop('За друзей');notify('Подарок уже недоступен');return}state.giftReady[gift.id]--;if(state.giftReady[gift.id]<=0)delete state.giftReady[gift.id];state.xp+=5;state.sentGifts.push({giftId:gift.id,friendId:target.id,at:Date.now(),xp:5});state.messages.push({text:`Подарок «${gift.name}» успешно отправлен игроку ${target.name}. Получено 5 опыта.`,at:Date.now(),read:false});save();render();shop('За друзей');notify(`${gift.name} отправлен: +5 опыта`);return}
    const put=e.target.closest('[data-put-gift-decor]');
    if(put){e.stopImmediatePropagation();const gift=giftBy(put.dataset.putGiftDecor);if(!gift||!(state.giftDecor[gift.id]>0))return;state.placedGiftDecor[gift.id]=true;save();close();render();notify(`${gift.name} установлен. Положение можно изменить в редакторе подарков`);return}
    const remove=e.target.closest('[data-remove-gift-decor]');
    if(remove){e.stopImmediatePropagation();const gift=giftBy(remove.dataset.removeGiftDecor);if(!gift)return;delete state.placedGiftDecor[gift.id];save();render();shop('За друзей');notify(`${gift.name} убран с главного экрана`);return}
  });
  $('window-body').addEventListener('click',e=>{const tab=e.target.closest('[data-tab]');if(tab){shop(tab.dataset.tab);return}const p=e.target.closest('[data-product]');if(p){const pos=p.dataset.product.indexOf(':');product(p.dataset.product.slice(0,pos),p.dataset.product.slice(pos+1));return}const previewDecor=e.target.closest('[data-preview-decor]');if(previewDecor){const selected=DECOR.find(d=>d.name===previewDecor.dataset.previewDecor);if(!selected)return;decorPreviewName=selected.name;close();if(selected.category==='Плавучий объект')renderFloatingDecor();else if(selected.category==='Дом')renderHouseDecor();else if(selected.category==='Водопад')renderWaterfallDecor();else if(selected.category==='Фонтан')renderFountainDecor();else notify(`Примерка «${selected.name}» будет визуально подключена после добавления изображения этой декорации на сцену`);return}const green=e.target.closest('[data-buy-green]');if(green){notify(`Оплата ${green.dataset.buyGreen} зелёных монет будет подключена позже`);return}if(e.target.closest('[data-level-ok],[data-funds-ok]')){dismissTopDetail();return}if(e.target.closest('[data-purchase-ok]')){document.querySelector('.purchase-success')?.remove();detail=null;render();notify('Покупка добавлена');return}const place=e.target.closest('[data-place-fish]');if(place){if(!state.inventory[place.dataset.placeFish]){storage();return}placing=place.dataset.placeFish;placingQty=1;mode='pointer';close();render();notify('Выберите свободную клетку в пруду');return}const buy=e.target.closest('[data-buy-fish]');if(buy){const f=fishBy(buy.dataset.buyFish);if(level()<f.level){levelWarning(f);return}const qty=wholeQuantity(document.querySelector('[data-fish-quantity]')?.value,20),currency=buy.dataset.currency||(!f.cost?'green':'gold'),goldTotal=f.cost*qty,greenTotal=f.greenCost*qty;if(currency==='both'){if(state.coins<goldTotal||state.green<greenTotal){combinedFundsWarning(f.name,sprite(f.sprite),goldTotal,greenTotal);return}state.coins-=goldTotal;state.green-=greenTotal}else{const total=currency==='green'?greenTotal:goldTotal,balance=currency==='green'?state.green:state.coins;if(!total){notify('Этот способ покупки недоступен');return}if(balance<total){fundsWarning(f.name,sprite(f.sprite),total,balance,currency);return}if(currency==='green')state.green-=total;else state.coins-=total}state.inventory[f.id]=(state.inventory[f.id]||0)+qty;if(currency==='green')state.inventoryGreen[f.id]=(state.inventoryGreen[f.id]||0)+qty;placing=null;placingQty=0;save();render();purchaseSuccess(f,qty,currency==='both'?goldTotal:currency==='green'?greenTotal:goldTotal,currency);return}if(e.target.closest('[data-dismiss]')){dismissTopDetail();return}const shopDecor=e.target.closest('[data-shop-decor-category]');if(shopDecor){shop(shopDecor.dataset.shopDecorCategory==='Сторож'?'Дополнения':'Декорации');return}const d=e.target.closest('[data-decor]');if(d){const selected=DECOR.find(item=>item.name===d.dataset.decor);if(!selected||!state.decorOwned.includes(selected.name))return;startDecorTimer(selected.name);state.decorEquipped[selected.category]=selected.name;decorPreviewName=null;save();render();decor();notify('Установлено: '+selected.name);return}const s=e.target.closest('[data-open-shop]');if(s)shop(s.dataset.openShop)});
  $('window-body').addEventListener('click',e=>{const button=e.target.closest('[data-confirm-cell-purchase]');if(!button)return;e.stopImmediatePropagation();const i=Number(button.dataset.confirmCellPurchase),upgrade=cellUpgrade(i),next=CELL_UNLOCK_ORDER.find(cell=>!isUnlocked(cell));if(!upgrade||i!==next){close();render();return}if(level()<upgrade.level||state.coins<upgrade.gold||state.green<upgrade.green){close();purchaseLockedCell(i);return}state.coins-=upgrade.gold;state.green-=upgrade.green;state.unlockedCells.push(i);state.unlocked=state.unlockedCells.length;save();close();render();notify(`Клетка ${upgrade.number} открыта!`)});
  $('window-body').addEventListener('click',e=>{const stored=e.target.closest('[data-use-stored]');if(!stored)return;const value=stored.dataset.useStored,name=value.slice(value.indexOf(':')+1);if(!['Червяки','Жмых','Комбикорм','Моллюскокорм','Моллюскофрешь','Худые пчёлы','Толстые пчёлы','Пиво','Водка','Пельмени','Стейк','Очиститель воды','Защита от хищников'].includes(name))return;e.stopImmediatePropagation();const storageTab=name==='Очиститель воды'||name==='Защита от хищников'?'Дополнения':'Хозтовары';if(!state.items[name]){storage(storageTab);return}if(name==='Защита от хищников'){state.items[name]--;if(state.items[name]<=0)delete state.items[name];state.predator=[];state.predatorProtectionUntil=Date.now()+6*3600*1000;save();close();render();notify('Пруд защищён от хищников на 6 часов');return}placing=null;placingGift=null;placementCursor=null;movingFrom=null;pendingItem=name;mode=FISH_FEEDS[name]?'feed':GUARD_FOODS[name]||MOLLUSK_FEEDS[name]||BEE_TYPES[name]?'pointer':'clean';showHeldItemCursor(name);close();render();notify(FISH_FEEDS[name]?'Выберите рыбку для кормления':GUARD_FOODS[name]?'Перенесите еду на сторожа':MOLLUSK_FEEDS[name]?'Перенесите корм на жемчугомоллюска':BEE_TYPES[name]?'Перенесите пчёл на пчелиный улей':'Выберите клетку с рыбкой')});
  $('window-body').addEventListener('click',e=>{const buy=e.target.closest('[data-buy-item^="supply:"]');if(!buy)return;e.stopImmediatePropagation();const id=buy.dataset.buyItem.slice('supply:'.length),info=ITEM_INFO[id];if(!info)return;const qty=wholeQuantity(document.querySelector('[data-item-quantity]')?.value,99),currency=buy.dataset.currency||'gold',unit=currency==='green'?Number(info[4]||0):Number(info[1]||0),total=unit*qty,balance=currency==='green'?state.green:state.coins;if(!unit){notify('Этот способ покупки недоступен');return}if(balance<total){fundsWarning(id,`<span class="warning-item-icon">${info[0]}</span>`,total,balance,currency);return}if(currency==='green')state.green-=total;else state.coins-=total;state.items[id]=(state.items[id]||0)+qty;save();render();itemPurchaseSuccess(qty>1?`${id} × ${qty}`:id,info[0],total,currency)});
  $('window-body').addEventListener('click',e=>{const buy=e.target.closest('[data-buy-item][data-currency="both"]');if(!buy)return;e.stopImmediatePropagation();const split=buy.dataset.buyItem.indexOf(':'),kind=buy.dataset.buyItem.slice(0,split),id=buy.dataset.buyItem.slice(split+1),info=ITEM_INFO[id],decorItem=DECOR.find(x=>x.name===id),icon=info?.[0]||decorItem?.icon||'📦',gold=Number(info?.[1]||decorItem?.price||0),green=Number(buy.dataset.price||0);if(state.coins<gold||state.green<green){combinedFundsWarning(id,`<span class="warning-item-icon">${icon}</span>`,gold,green);return}state.coins-=gold;state.green-=green;if(kind!=='decor')state.items[id]=(state.items[id]||0)+1;if(kind==='decor'&&!state.decorOwned.includes(id)){state.decorOwned.push(id);state.decorEquipped[decorItem.category]=id;decorPreviewName=null}save();render();itemPurchaseSuccess(id,icon,{gold,green},'both')});
  $('window-body').addEventListener('click',e=>{const fishTab=e.target.closest('[data-storage-fish-tab]');if(fishTab){storage('Рыбы',fishTab.dataset.storageFishTab);return}const storageTab=e.target.closest('[data-storage-tab]');if(storageTab){storage(storageTab.dataset.storageTab);return}const stored=e.target.closest('[data-use-stored]');if(stored){const pos=stored.dataset.useStored.indexOf(':'),tab=stored.dataset.useStored.slice(0,pos),name=stored.dataset.useStored.slice(pos+1);const handledSupplies=['Червяки','Жмых','Комбикорм','Моллюскокорм','Моллюскофрешь','Худые пчёлы','Толстые пчёлы','Пиво','Водка','Пельмени','Стейк','Очиститель воды','Защита от хищников'];if(handledSupplies.includes(name))return;if(!state.items[name]){storage(tab);return}state.items[name]--;if(state.items[name]<=0)delete state.items[name];if(name==='Быстрый рост')state.fish.forEach(f=>{if(f)f.at-=3600*1000});save();render();storage(tab);notify('Использовано: '+name);return}if(e.target.closest('[data-unavailable]')){notify('Эта функция будет подключена позже');return}const buy=e.target.closest('[data-buy-item]');if(!buy)return;const split=buy.dataset.buyItem.indexOf(':'),kind=buy.dataset.buyItem.slice(0,split),id=buy.dataset.buyItem.slice(split+1),currency=buy.dataset.currency||'gold';let info=ITEM_INFO[id],icon=info?.[0]||'📦',price=Number(info?.[1]||0),decorItem=null,addonItem=null,earnedXp=0;if(kind==='decor'){decorItem=DECOR.find(x=>x.name===id);if(!decorItem)return;if(state.decorOwned.includes(id)){shop('Декорации');notify('Эта декорация уже куплена');return}icon=decorItem.icon;price=currency==='green'?Number(decorItem.green||0):Number(decorItem.price||0)}else if(kind==='addon'){addonItem=ADDONS[id];if(!addonItem)return;if(state.addons[id]){notify('Это дополнение уже куплено');return}icon=addonItem.icon;price=currency==='green'?Number(addonItem.green||0):Number(addonItem.gold||0)}else if(currency==='green')price=Number(buy.dataset.price||0);const balance=currency==='green'?state.green:state.coins;if(balance<price){fundsWarning(id,`<span class="warning-item-icon">${icon}</span>`,price,balance,currency);return}if(currency==='green')state.green-=price;else state.coins-=price;if(kind!=='decor'&&kind!=='addon')state.items[id]=(state.items[id]||0)+1;if(kind==='decor'){if(!state.decorOwned.includes(id))state.decorOwned.push(id);startDecorTimer(id);state.decorEquipped[decorItem.category]=id;decorPreviewName=null;earnedXp=Number(DECOR_XP[id]?.[currency]||0);state.xp+=earnedXp}if(kind==='addon'){
      const now=Date.now();
      state.addons[id]={boughtAt:now,currency};
      if(id==='Пчелиный улей')Object.assign(state.addons[id],{expiresAt:now+HIVE_LIFETIME_MS,beesVersion:2,beesType:null,honeyKg:0,honeyLastAt:now});
      if(id==='Дельфин'){state.addons[id].expiresAt=now+DOLPHIN_LIFETIME_MS;state.predator=[]}
      if(id==='Музыкальная улитка')Object.assign(state.addons[id],{expiresAt:now+SNAIL_LIFETIME_MS,boostStartedAt:now});
      if(id==='Жемчугомоллюск')Object.assign(state.addons[id],{feedVersion:2,feedStartedAt:0,feedUntil:0,pearlLastAt:now,pearlPending:0,pearlProduced:0,pearlTarget:0});
      if(id==='Сторож'){
        state.guardFoodUntil=now+GUARD_MAX_ACTIVITY_MS;
        state.guardActivityVersion=2;
        if(!state.decorOwned.includes('Сторож'))state.decorOwned.push('Сторож');
        state.decorEquipped['Сторож']='Сторож';
      }
    }save();render();itemPurchaseSuccess(id,icon,price,currency,earnedXp)});
  $('close').onclick=()=>{if(!dismissTopDetail())close()};$('shade').addEventListener('click',e=>{if(e.target===$('shade'))close()});
  $('messages').onclick=()=>{if(visitingFriendId)return;state.messages.forEach(m=>m.read=true);save();plain('Почта',state.messages.length?`<div class="mail-list">${state.messages.slice().reverse().map(m=>`<article><b>Телеграмма</b><p>${m.text}</p><small>${new Date(m.at).toLocaleString('ru-RU')}</small></article>`).join('')}</div>`:'<p>Писем нет.</p>')};$('gift').onclick=()=>{if(visitingFriendId)return;const today=localDay();if(state.lastGiftDay===today){notify('Сегодняшний подарок уже получен. Возвращайтесь завтра!');return}state.lastGiftDay=today;if(Math.random()<.5){state.items['Червяки']=(state.items['Червяки']||0)+1;save();render();notify('Ежедневный подарок: червяки × 1')}else{const available=FISH.filter(f=>f.cost>0&&f.level<=level()),f=available[Math.floor(Math.random()*available.length)]||FISH[0];state.inventory[f.id]=(state.inventory[f.id]||0)+1;save();render();notify(`Ежедневный подарок: малёк «${f.name}» × 1`)}};
  $('wallet').onclick=()=>{if(!visitingFriendId)wallet()};
  $('underwater-return').onclick=leaveUnderwater;
  $('farm-name').addEventListener('keydown',e=>{if(visitingFriendId||window.FishFarmerOnline?.telegramUser){e.preventDefault();return}if(e.key==='Enter'){e.preventDefault();e.currentTarget.blur()}});
  $('farm-name').addEventListener('blur',e=>{if(visitingFriendId||window.FishFarmerOnline?.telegramUser)return;const name=e.currentTarget.textContent.replace(/\s+/g,' ').trim().slice(0,28)||'Моя ферма';e.currentTarget.textContent=name;try{localStorage.setItem(FARM_NAME_KEY,name)}catch{}notify('Название фермы сохранено')});
  $('avatar-button').onclick=()=>{if(!visitingFriendId&&!window.FishFarmerOnline?.telegramUser)$('avatar-input').click()};
  $('avatar-input').addEventListener('change',e=>{const file=e.target.files&&e.target.files[0];if(!file)return;if(!file.type.startsWith('image/')){notify('Выберите файл изображения');return}const reader=new FileReader();reader.onload=()=>{const source=new Image();source.onload=()=>{const canvas=document.createElement('canvas'),size=256;canvas.width=size;canvas.height=size;const ctx=canvas.getContext('2d'),scale=Math.max(size/source.width,size/source.height),w=source.width*scale,h=source.height*scale;ctx.drawImage(source,(size-w)/2,(size-h)/2,w,h);const data=canvas.toDataURL('image/jpeg',.88);try{localStorage.setItem(AVATAR_KEY,data)}catch{}setAvatar(data);notify('Фотография профиля установлена')};source.src=reader.result};reader.readAsDataURL(file);e.target.value=''});
  $('settings').onclick=()=>{if(!visitingFriendId)plain('Настройки','<p>Прогресс сохраняется автоматически.</p><button class="action-button" id="reset-game">Начать заново</button>')};
  $('window-body').addEventListener('click',e=>{if(!visitingFriendId&&e.target.id==='reset-game'&&confirm('Удалить прогресс фермы и начать заново?')){clearInterval(auctionTimer);auctionSession=null;state=newState();placing=null;placingGift=null;pendingItem=null;hideHeldItemCursor();save();close();render();notify('Новая ферма готова')}});
  $('window-body').addEventListener('click',e=>{if(e.target.closest('[data-close-window]'))close()});
  function applyHealthDamage(){const now=Date.now(),tickFrom=state.lastHealthTick,minutes=Math.max(0,(now-tickFrom)/60000);if(minutes<1)return false;let changed=true;state.lastHealthTick=now;for(let i=0;i<18;i++){const isGift=!state.fish[i]&&!!state.growingGifts[i],entry=state.fish[i]||state.growingGifts[i];if(!entry)continue;const name=isGift?giftBy(entry.id)?.name:fishBy(entry.id)?.name;const trashReady=Math.max(tickFrom,(state.trashSince[i]||now)+30*60000);if(state.trash.includes(i)&&!entry.sick&&trashReady<now){const exposedMinutes=(now-trashReady)/60000,chance=1-Math.pow(.96,exposedMinutes);if(Math.random()<chance){entry.sick=true;entry.sickAt=trashReady+Math.random()*(now-trashReady);state.messages.push({at:now,read:false,text:`${name} заболел из-за грязной воды. Уберите мусор и используйте бесплатное «Лечение».`});notify(`${name} заболел из-за грязной воды`)}}let damage=0,cause='';if(state.predator.includes(i)){damage+=minutes*.5;cause='хищника'}if(entry.sick){const damageStarts=(entry.sickAt||now)+30*60000,start=Math.max(tickFrom,damageStarts),sickMinutes=Math.max(0,(now-start)/60000);damage+=sickMinutes*(5/60);if(!cause)cause='болезни'}entry.health=Math.max(0,(Number.isFinite(entry.health)?entry.health:100)-damage);if(entry.health<=0){if(isGift)state.growingGifts[i]=null;else state.fish[i]=null;clearCellState(i);state.messages.push({at:now,read:false,text:`${name} погиб от ${cause||'плохого качества воды'}.`});notify(`${name} погиб. Пришла телеграмма.`)}}return changed}
  function eventTick(){let changed=applyHealthDamage();const now=Date.now();
    if(now-state.lastPredatorCheck>=60*1000){
      const elapsedChecks=Math.min(120,Math.max(1,Math.floor((now-state.lastPredatorCheck)/(60*1000))));
      state.lastPredatorCheck=now;changed=true;
      if(!state.predator.length&&!(state.predatorProtectionUntil>now)){
        const candidates=Array.from({length:18},(_,i)=>{const entry=state.fish[i]||state.growingGifts[i];return entry&&isUnlocked(i)&&!state.trash.includes(i)&&!state.predator.includes(i)?i:null}).filter(Number.isInteger);
        const dolphinInstalled=!!state.addons?.['Дельфин']&&state.addons['Дельфин'].installed!==false;
        const minuteChance=dolphinInstalled?.01:.02;
        const combinedChance=1-Math.pow(1-minuteChance,elapsedChecks);
        if(candidates.length&&Math.random()<combinedChance){const i=candidates[Math.floor(Math.random()*candidates.length)];state.predator.push(i);notify('В пруду хищная рыба!')}
      }
    }
    if(now-state.lastEvent>=30*60000){state.lastEvent=now;changed=true;const occupied=Array.from({length:18},(_,i)=>{const entry=state.fish[i]||state.growingGifts[i];return entry&&isUnlocked(i)&&now-entry.at>=60*60000?i:null}).filter(Number.isInteger);if(occupied.length&&Math.random()<.08){const candidates=occupied.filter(i=>!state.trash.includes(i)&&!state.predator.includes(i)&&!(state.cleanUntil[i]>now));if(candidates.length){const i=candidates[Math.floor(Math.random()*candidates.length)],fish=state.fish[i],gift=state.growingGifts[i],name=fish?fishBy(fish.id).name:giftBy(gift.id).name;state.trash.push(i);state.trashSince[i]=now;state.cellWater[i]=Math.max(20,state.cellWater[i]-12);state.messages.push({at:now,read:false,text:`В клетке с объектом «${name}» появился мусор. Очистите клетку.`});notify('В пруду появился мусор!')}}}
    if(changed)save();return changed}
  function updateLiveFarmStatus(){
    let needsRender=false;
    document.querySelectorAll('.tile[data-cell]').forEach(tile=>{
      const index=Number(tile.dataset.cell);
      if(!Number.isInteger(index))return;
      const fishEntry=state.fish[index],giftEntry=!fishEntry&&state.growingGifts[index];
      if(fishEntry){
        const stage=growthStage(fishEntry),animal=tile.querySelector('.animal');
        if(!animal||!animal.classList.contains(`growth-stage-${stage}`)){needsRender=true;return}
        const growth=growthPercent(fishEntry),labels=tile.querySelectorAll('.fish-status > b'),bar=tile.querySelector('.growth-bar > em');
        if(labels[1])labels[1].textContent=`Прогресс [${fishEntry.pollutedAt?'остановлен':stage===3?'готово':remaining(growthRemainingMs(fishEntry)/1000)}] ${growth}%`;
        if(bar)bar.style.width=`${growth}%`;
        return;
      }
      if(giftEntry){
        const gift=giftBy(giftEntry.id);
        if(!gift)return;
        const progress=giftGrowthPercent(giftEntry,gift),stage=progress>=100?3:progress>=50?2:1,visual=tile.querySelector('.growing-gift');
        if(!visual||!visual.classList.contains(`gift-growth-stage-${stage}`)){needsRender=true;return}
        const elapsed=giftGrowthElapsed(giftEntry)/1000,left=Math.max(0,gift.grow-elapsed),labels=tile.querySelectorAll('.gift-status > b'),bar=tile.querySelector('.growth-bar > em');
        if(labels[1])labels[1].textContent=`Прогресс [${giftEntry.pollutedAt?'остановлен':progress>=100?'готово':remaining(left)}] ${progress}%`;
        if(bar)bar.style.width=`${progress}%`;
      }
    });
    return needsRender;
  }
  document.addEventListener('keydown',e=>{if($('shade').classList.contains('hidden'))return;if(e.key==='Escape'){if(!dismissTopDetail())close();return}if(e.key!=='Tab')return;const scope=topDetail()||$('window'),focusable=[...scope.querySelectorAll('button:not([disabled]),input:not([disabled]),[tabindex="0"]')].filter(el=>el.offsetParent!==null);if(!focusable.length){e.preventDefault();scope.focus();return}const first=focusable[0],last=focusable[focusable.length-1];if(!scope.contains(document.activeElement)||document.activeElement===scope){e.preventDefault();(e.shiftKey?last:first).focus()}else if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
  const markFarmActive=()=>{accountState().lastActiveAt=Date.now();save()};
  const saveBeforeLeaving=()=>{markFarmActive();window.FishFarmerOnline?.flushSave()};
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){saveBeforeLeaving();return}
    const now=Date.now();if(!visitingFriendId)applyAbsencePollution(now);accountState().lastActiveAt=now;save();render();
  });
  window.addEventListener('pagehide',saveBeforeLeaving);
  window.addEventListener('fishfarm:sync-error',event=>{
    notify(storageSaveFailed?'Не удалось сохранить прогресс в браузере и отправить его на сервер.':event.detail);
  });
  setInterval(()=>{if(!document.hidden)markFarmActive()},60*1000);
  let lastFullRender=Date.now();
  render();
  if(window.FishFarmerOnline?.enabled&&!window.FishFarmerOnline.profile){
    notify('Онлайн-профиль недоступен. Прогресс этой сессии сохраняется только в браузере.');
  }
  setInterval(()=>{
    if(document.hidden)return;
    const changed=!visitingFriendId&&eventTick();
    const now=Date.now();
    if(changed||updateLiveFarmStatus()||now-lastFullRender>=30000){render();lastFullRender=now}
  },1000);
})();
