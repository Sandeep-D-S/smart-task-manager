// simple localStorage persistence for tasks
const STORAGE_KEY = 'stm_tasks_v1';

export function loadTasks(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(!raw) return [];
    const parsed = JSON.parse(raw);
    if(Array.isArray(parsed)) return parsed;
    return [];
  }catch(e){
    console.error('Failed to load tasks', e);
    return [];
  }
}

export function saveTasks(tasks){
  try{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }catch(e){
    console.error('Failed to save tasks', e);
  }
}