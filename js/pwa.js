/* 오프라인 실행과 업데이트. 새 버전은 묻고 나서 바꾼다 */
if('serviceWorker'in navigator&&location.protocol.startsWith('http')){const had=!!navigator.serviceWorker.controller;let go1=false;
  const ask=w=>{const f=()=>{flush();go1=true;w.postMessage('go')};const t=()=>{if(!$('sh').hidden||T||WR||busy||!$('toast').hidden)return setTimeout(t,3000);say('새 버전이 준비됐어요',20000,f,'새로 열기')};t()};
  navigator.serviceWorker.register('service-worker.js',{updateViaCache:'none'}).then(r=>{if(r.waiting&&had)ask(r.waiting);r.addEventListener('updatefound',()=>{const w=r.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)ask(w)})});document.addEventListener('visibilitychange',()=>!document.hidden&&r.update().catch(()=>{}))}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(go1){go1=false;kvPut().finally(()=>location.reload())}})}
