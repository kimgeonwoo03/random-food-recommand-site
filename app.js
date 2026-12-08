const menus = [
  ['비빔밥','한식','🥗','알록달록한 나물에 고추장 한 숟갈.\n쓱쓱 비비면 기분까지 든든해져요.','든든한','채소 가득'],
  ['김치찌개','한식','🍲','보글보글 끓인 진한 김치찌개.\n따뜻한 밥 한 공기면 충분해요.','뜨끈한','매콤한'],
  ['불고기','한식','🥩','달짝지근한 양념에 볶은 고기 한 점.\n밥 위에 올려 먹으면 딱이에요.','든든한','달콤짭짤'],
  ['냉면','한식','🍜','시원한 육수에 쫄깃한 면발.\n입맛을 산뜻하게 깨워보세요.','시원한','깔끔한'],
  ['순두부찌개','한식','🍲','부드러운 순두부와 얼큰한 국물.\n한 숟갈씩 따뜻하게 채워요.','얼큰한','부드러운'],
  ['삼겹살','한식','🥓','노릇하게 구운 삼겹살에 쌈 한 입.\n오늘 한 끼는 조금 푸짐하게!','푸짐한','고소한'],
  ['짜장면','중식','🍜','윤기 나는 짜장 소스와 탱글한 면.\n익숙해서 더 반가운 맛이에요.','달콤짭짤','든든한'],
  ['짬뽕','중식','🍜','얼큰한 국물에 채소와 해물 가득.\n뜨끈한 한 그릇이 당기는 날.','얼큰한','국물 가득'],
  ['볶음밥','중식','🍚','고슬고슬한 밥에 달걀을 볶아내요.\n짜장 소스를 곁들여도 좋아요.','고소한','든든한'],
  ['탕수육','중식','🍖','바삭한 튀김에 새콤달콤한 소스.\n찍어 먹어도 부어 먹어도 좋아요.','바삭한','새콤달콤'],
  ['마파두부','중식','🍛','매콤한 소스에 부드러운 두부.\n밥과 함께 떠먹는 맛있는 조합.','매콤한','부드러운'],
  ['마라탕','중식','🥘','좋아하는 재료를 골라 한 그릇에.\n알싸한 국물로 기분을 바꿔봐요.','알싸한','취향대로'],
  ['초밥','일식','🍣','한 입 크기에 담긴 작은 행복.\n오늘은 깔끔한 초밥 한 접시.','깔끔한','한 입 가득'],
  ['돈카츠','일식','🍱','바삭한 튀김옷 속 촉촉한 고기.\n양배추 샐러드와 함께 즐겨요.','바삭한','든든한'],
  ['우동','일식','🍜','맑고 따뜻한 국물, 통통한 면발.\n편안하게 먹고 싶은 날에 딱.','뜨끈한','담백한'],
  ['라멘','일식','🍜','진한 육수에 면과 차슈 한 점.\n한 그릇 가득 깊은 맛을 즐겨요.','진한 국물','든든한'],
  ['규동','일식','🍚','달짝지근한 소고기와 양파 듬뿍.\n밥 위에 얹어 간편하게 즐겨요.','달콤짭짤','간편한'],
  ['카레라이스','일식','🍛','포근한 카레 향이 솔솔.\n밥과 잘 섞어 한 숟갈 크게!','향긋한','든든한'],
  ['토마토 파스타','양식','🍝','상큼한 토마토 소스를 돌돌 말아.\n오늘은 파스타 한 접시 어때요?','상큼한','기분 전환'],
  ['피자','양식','🍕','쭉 늘어나는 치즈와 좋아하는 토핑.\n함께 나눠 먹으면 더 맛있어요.','치즈 가득','함께 먹기'],
  ['수제버거','양식','🍔','도톰한 패티와 아삭한 채소.\n두 손으로 잡고 크게 한 입!','푸짐한','육즙 가득'],
  ['크림 리소토','양식','🍚','고소한 크림으로 부드럽게.\n천천히 즐기고 싶은 한 접시.','고소한','부드러운'],
  ['스테이크','양식','🥩','먹음직스럽게 구운 스테이크.\n평범한 날에도 특별한 한 끼를.','특별한 한 끼','든든한'],
  ['라자냐','양식','🧀','소스와 치즈를 층층이 쌓아 구워요.\n따뜻하고 진한 한 입의 행복.','치즈 가득','풍부한 맛'],
  ['떡볶이','분식','🍢','쫀득한 떡에 매콤달콤한 소스.\n오늘의 스트레스를 한 입에!','매콤달콤','쫀득한'],
  ['김밥','분식','🍙','밥과 다양한 재료를 한 줄에 쏙.\n간편하지만 알차게 즐겨요.','간편한','알찬 한 끼'],
  ['라볶이','분식','🍜','떡볶이에 꼬들꼬들한 라면까지.\n둘 다 먹고 싶을 땐 고민 끝.','매콤한','푸짐한'],
  ['잔치국수','분식','🍜','따뜻한 멸치 육수에 소면 한 줌.\n소박하지만 마음까지 채워줘요.','담백한','뜨끈한'],
  ['쫄면','분식','🥗','아삭한 채소와 쫄깃한 면발.\n매콤새콤하게 입맛을 돋워요.','새콤한','쫄깃한'],
  ['만두','분식','🥟','속이 꽉 찬 만두 한 접시.\n찜으로도 구이로도 맛있어요.','속이 꽉 찬','간편한'],
  ['포케','가벼운 한 끼','🥗','채소와 곡물, 좋아하는 토핑까지.\n산뜻하고 알찬 한 그릇이에요.','산뜻한','토핑 가득'],
  ['샌드위치','가벼운 한 끼','🥪','빵 사이에 좋아하는 재료를 듬뿍.\n바쁜 날에도 한 끼 챙겨요.','간편한','아삭한'],
  ['닭가슴살 샐러드','가벼운 한 끼','🥗','신선한 채소에 담백한 닭가슴살.\n좋아하는 드레싱을 곁들여요.','담백한','채소 가득'],
  ['월남쌈','가벼운 한 끼','🥬','알록달록한 채소를 돌돌 말아.\n취향에 맞는 소스에 콕 찍어요.','아삭한','산뜻한'],
  ['메밀소바','가벼운 한 끼','🍜','차가운 장국에 메밀면을 적셔요.\n후루룩, 깔끔한 한 끼 완성.','시원한','깔끔한'],
  ['채소 랩','가벼운 한 끼','🌯','또띠아에 신선한 채소를 가득.\n한 손에 쏙 들어오는 한 끼예요.','간편한','채소 가득']
].map((m,id)=>({id,name:m[0],category:m[1],emoji:m[2],description:m[3],tags:m.slice(4)}));
const $=id=>document.getElementById(id);
const storageKey='oneul-menu-favorites-v1';
let category='전체',current=menus[0],favorites=[],busy=false;
try {const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved)) favorites=[...new Set(saved)].filter(id=>Number.isInteger(id)&&menus[id]);} catch { $('storage-note').textContent='현재 브라우저에서는 즐겨찾기가 이 페이지를 닫을 때까지만 유지될 수 있어요.'; }
function syncSaveButton(){const saved=favorites.includes(current.id);$('favorite-toggle').setAttribute('aria-pressed',String(saved));$('favorite-toggle').innerHTML=`<span aria-hidden="true">${saved?'♥':'♡'}</span> ${saved?'즐겨찾기 저장됨':'즐겨찾기 저장'}`;}
function renderMenu(menu){current=menu;$('food-name').textContent=menu.name;$('food-category').textContent=menu.category;$('food-emoji').textContent=menu.emoji;$('food-description').textContent=menu.description;$('food-tags').replaceChildren(...menu.tags.map(tag=>{const el=document.createElement('span');el.textContent=tag;return el;}));syncSaveButton();}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(favorites));}catch{$('storage-note').textContent='즐겨찾기가 이 페이지를 닫을 때까지만 유지돼요. 브라우저 저장 공간을 확인해 주세요.';}renderFavorites();syncSaveButton();}
function renderFavorites(){$('favorites-count').textContent=favorites.length;const list=$('favorites-list');list.replaceChildren();if(!favorites.length){const p=document.createElement('p');p.className='empty-state';p.textContent='♡ 마음에 드는 메뉴를 발견하면 여기에 담아두세요.';list.append(p);return;}favorites.forEach(id=>{const menu=menus[id],chip=document.createElement('div'),open=document.createElement('button'),remove=document.createElement('button');chip.className='favorite-chip';open.className='favorite-open';open.textContent=`${menu.emoji} ${menu.name}`;open.setAttribute('aria-label',`${menu.name} 추천 카드 보기`);open.addEventListener('click',()=>{if(busy)return;setCategory(menu.category,false);renderMenu(menu);$('result-card').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});});remove.className='favorite-remove';remove.textContent='×';remove.setAttribute('aria-label',`${menu.name} 즐겨찾기 삭제`);remove.addEventListener('click',()=>{favorites=favorites.filter(x=>x!==id);persist();const next=list.querySelector('.favorite-remove');(next||$('favorite-toggle')).focus();});chip.append(open,remove);list.append(chip);});}
function pool(){return menus.filter(m=>category==='전체'||m.category===category);}
function setCategory(value,update=true){if(busy)return;category=value;document.querySelectorAll('.filter').forEach(button=>{const active=button.dataset.category===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});const options=pool();$('pool-count').textContent=`${options.length}가지 메뉴`;$('pick-label').textContent='메뉴 골라줘!';if(update&&!options.includes(current))renderMenu(options[Math.floor(Math.random()*options.length)]);}
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>setCategory(button.dataset.category)));
$('pick-button').addEventListener('click',()=>{if(busy)return;busy=true;$('pick-button').disabled=true;document.querySelectorAll('.filter').forEach(b=>b.disabled=true);$('result-card').classList.add('refreshing');$('pick-label').textContent='맛있는 메뉴 고르는 중…';setTimeout(()=>{const options=pool().filter(m=>m.id!==current.id);renderMenu(options[Math.floor(Math.random()*options.length)]||current);busy=false;$('pick-button').disabled=false;document.querySelectorAll('.filter').forEach(b=>b.disabled=false);$('result-card').classList.remove('refreshing');$('pick-label').textContent='다른 메뉴도 골라줘!';},matchMedia('(prefers-reduced-motion: reduce)').matches?0:450);});
$('favorite-toggle').addEventListener('click',()=>{favorites=favorites.includes(current.id)?favorites.filter(id=>id!==current.id):[...favorites,current.id];persist();});
renderMenu(current);renderFavorites();
