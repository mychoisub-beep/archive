// 사이트별 수집이 끝나면 붙여넣어 파일로 저장. DATE(YYYY-MM-DD), SITE('무신사'|'29CM'|'W컨셉'), FILE('musinsa'|'29cm'|'wconcept')만 바꾼다.
const DATE='2026-12-17',SITE='무신사',FILE='musinsa',LSK='__rk';
const P=JSON.parse(localStorage.getItem(LSK)||'{}');const blob=new Blob([JSON.stringify({date:DATE,site:SITE,lists:P})],{type:'application/json'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='rank_'+DATE.replace(/-/g,'')+'_'+FILE+'.json';document.body.appendChild(a);a.click();a.remove();
Object.entries(P).map(([k,v])=>k+':'+v.length).join(', ')+' / '+Math.round(blob.size/1024)+'KB'
