// 랭킹 수집 스크립트. 첫 줄의 MODE/KEYS/SPLIT/BAG/KNIT/RESET만 바꿔서 javascript_tool에 그대로 붙여넣는다.
// MODE: 'musinsa' | '29cm' | 'wconcept'. KEYS: 저장 키(예: ['가방|전체'] 또는 ['가디건|전체','풀오버|전체']).
// SPLIT=true면 상품명으로 가디건/풀오버를 나눔. BAG=true면 지갑·카드홀더 제외. KNIT=true면 니트류 상품명만 남김. RESET=true면 저장공간 초기화(사이트별 첫 목록에서만).
const MODE='musinsa',KEYS=['가방|전체'],SPLIT=false,BAG=true,KNIT=false,RESET=true,LSK='__rk';
if(RESET)localStorage.removeItem(LSK);
const BADGE=/^(품절|급상승|신상품|쿠폰|단독|단독브랜드|프리홀리데이|에디션|무료배송|조건부 무료배송|오늘출발|W홀리데이|클리어런스|연말선물상점|이구데이|옵션비 별도|베스트|BEST|판매 .*|.*명이 보는 중|.*명이 구매 중|.*도착보장|.*기준|\+\d+|[\d.]+[천만]|[\d.]+ \([\d.,천만]+\)|\([\d,]+\)|[\d.]+|[\d,]+\+|블랙|화이트|아이보리|브라운|다크브라운|베이지|그레이|다크그레이|라이트그레이|네이비|레드|그린|핑크|민트|라벤더|스카이블루|다크블루|다크 그린|라이트핑크|카멜|오트밀|크림|버건디|와인|보라|카키|올리브|블루|옐로우|오렌지|실버|골드)$/;
const WAL=/지갑|월렛|wallet|카드\s?홀더|card\s?holder|머니\s?클립|코인\s?케이스/i,CAR=/가디건|카디건|cardigan/i,KN=/니트|가디건|카디건|스웨터|knit|cardigan|sweater|pullover/i;
const clean=u=>{try{const x=new URL(u,location.href);return x.origin+x.pathname}catch(e){return ''}};const seen=new Map();
const PRICE=MODE==='musinsa'?/\d[\d,]*원/:/\d{1,3}(,\d{3})+/;
const card=el=>{let c=el;for(let k=0;k<7&&c;k++){const T=c.innerText||'';if(PRICE.test(T)&&T.split('\n').filter(Boolean).length>=3)break;c=c.parentElement}return c};
const hv=()=>{
  if(MODE==='wconcept'){for(const im of document.querySelectorAll('img')){const s=clean(im.currentSrc||im.src);if(!s||seen.has(s)||(im.naturalWidth&&im.naturalWidth<80))continue;const c=card(im);if(!c)continue;const L=(c.innerText||'').split('\n').map(x=>x.trim()).filter(Boolean);if(L.length>30||L.length<3)continue;const a=c.querySelector('a[href]')||c.closest('a[href]');seen.set(s,{L,img:s,u:a?clean(a.href):''})}return}
  const sel=MODE==='musinsa'?'a[href*="/products/"]':'a';
  for(const a of document.querySelectorAll(sel)){if(MODE!=='musinsa'&&!a.querySelector('img'))continue;const u=clean(a.href);if(!u||seen.has(u))continue;const c=card(a);if(!c)continue;const L=(c.innerText||'').split('\n').map(s=>s.trim()).filter(Boolean);const im=c.querySelector('img');seen.set(u,{L,img:im?clean(im.currentSrc||im.src):'',u})}};
window.scrollTo(0,0);for(let k=0;k<14;k++){hv();window.scrollBy(0,MODE==='musinsa'?900:1000);await new Promise(r=>setTimeout(r,450))}hv();
const num=s=>/^[\d,]+원?$/.test(s)?+s.replace(/[^\d]/g,''):0;
let all=[...seen.values()].map(x=>{const L=x.L;const r=MODE==='musinsa'&&/^\d{1,3}$/.test(L[0])?+L[0]:null;const t=L.filter(s=>!BADGE.test(s)&&!/^\d{1,3}$/.test(s)&&!/^\d{1,2}%$/.test(s)&&!/^[\d,]+원?$/.test(s));const di=L.findIndex(s=>/^\d{1,2}%$/.test(s));let p=null,o=null,d=0;if(di>=0){d=+L[di].replace('%','');p=L.slice(di+1).map(num).find(v=>v>=1000)||null;const pre=L.slice(0,di).map(num).filter(v=>v>=1000);if(pre.length&&p&&pre.at(-1)>p)o=pre.at(-1)}else{p=L.map(num).find(v=>v>=1000)||null}return {r,b:t[0]||'',n:t[1]||'',d,p,o,nw:L.includes('신상품')||/\|신상$/.test(KEYS[0]),img:x.img,u:x.u}})
  .filter(o=>o.b&&o.p&&o.b!=='마이페이지'&&o.b!=='전체'&&o.n!=='좋아요'&&!(BAG&&WAL.test(o.n))&&(!KNIT||KN.test(o.n)));
if(MODE==='musinsa')all.sort((a,b)=>(a.r||999)-(b.r||999));
const S={};if(SPLIT){S[KEYS[0]]=all.filter(o=>CAR.test(o.n)).slice(0,50);S[KEYS[1]]=all.filter(o=>!CAR.test(o.n)).slice(0,50)}else S[KEYS[0]]=all.slice(0,50);
if(MODE!=='musinsa')for(const k in S)S[k].forEach((o,i)=>o.r=i+1);
const P=JSON.parse(localStorage.getItem(LSK)||'{}');Object.assign(P,S);localStorage.setItem(LSK,JSON.stringify(P));
JSON.stringify({total:all.length,lists:Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v.length])),top:all.slice(0,1).map(o=>[o.r,o.b,o.n,o.d,o.p])})
