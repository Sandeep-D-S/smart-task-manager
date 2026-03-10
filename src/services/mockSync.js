// Simulated "real-time" updates from a remote server.
// Every 20s it calls the callback with a new task (mock).
let timer = null;
let counter = 0;

export function startMockSync(onRemoteUpdate){
  // Only start once
  // every 20s
}

export function stopMockSync(){
  if(timer) clearInterval(timer);
  timer = null;
}