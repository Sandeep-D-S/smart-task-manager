// Minimal service worker registration helper for CRA-like setup.
// This registers a service worker file at /service-worker.js if present.
export function register(){
  if('serviceWorker' in navigator){
    window.addEventListener('load', ()=>{
      navigator.serviceWorker.register('/service-worker.js').then(reg=>{
        console.log('ServiceWorker registered', reg);
      }).catch(err=>{
        console.warn('ServiceWorker registration failed', err);
      });
    });
  }
}