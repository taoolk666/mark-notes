export const seedNotes = () => [
  { id:'welcome', title:'欢迎来到马克笔记', content:'这里是属于你的安静角落。\n\n记录今天的灵感、未完成的计划，或是一段不想忘记的文字。所有内容都会自动保存在你的浏览器中。', favorite:true, createdAt:'2026-07-12T08:00:00.000Z', updatedAt:'2026-07-12T08:00:00.000Z' },
  { id:'summer', title:'夏日阅读清单', content:'《山茶文具店》\n《悉达多》\n《禅与摩托车维修艺术》', favorite:false, createdAt:'2026-07-10T08:00:00.000Z', updatedAt:'2026-07-10T08:00:00.000Z' },
  { id:'ideas', title:'一些微小的想法', content:'少一些急于抵达，多一些认真感受。\n\n把复杂的事情写下来，它们就会慢慢变得清晰。', favorite:false, createdAt:'2026-07-08T08:00:00.000Z', updatedAt:'2026-07-08T08:00:00.000Z' }
];
export function createNote(now=new Date()) { const iso=now.toISOString(); return {id:`note-${now.getTime()}-${Math.random().toString(36).slice(2,7)}`,title:'无标题笔记',content:'',favorite:false,createdAt:iso,updatedAt:iso}; }
export function sortNotes(notes) { return [...notes].sort((a,b)=>(b.favorite-a.favorite)||new Date(b.updatedAt)-new Date(a.updatedAt)); }
export function filterNotes(notes, query) { const q=query.trim().toLocaleLowerCase(); return q ? notes.filter(n=>`${n.title} ${n.content}`.toLocaleLowerCase().includes(q)) : notes; }
export function updateNote(notes,id,patch,now=new Date()) { return notes.map(n=>n.id===id?{...n,...patch,updatedAt:now.toISOString()}:n); }
export function deleteNote(notes,id) { return notes.filter(n=>n.id!==id); }
export function countCharacters(text) { return [...text.replace(/\s/g,'')].length; }
