import test from 'node:test';import assert from 'node:assert/strict';
import {createNote,sortNotes,filterNotes,updateNote,deleteNote,countCharacters} from './store.mjs';
const base=[{id:'a',title:'苹果',content:'红色',favorite:false,updatedAt:'2024-01-01T00:00:00Z'},{id:'b',title:'旅行',content:'去杭州看湖',favorite:true,updatedAt:'2023-01-01T00:00:00Z'}];
test('新笔记具有完整默认字段',()=>{const d=new Date('2025-01-02T03:04:05Z'),n=createNote(d);assert.equal(n.title,'无标题笔记');assert.equal(n.createdAt,d.toISOString());assert.ok(n.id.startsWith('note-'))});
test('收藏优先，其余按更新时间排序',()=>assert.deepEqual(sortNotes(base).map(n=>n.id),['b','a']));
test('可按标题或正文搜索且忽略大小写',()=>{assert.deepEqual(filterNotes(base,'苹果').map(n=>n.id),['a']);assert.deepEqual(filterNotes(base,'杭州').map(n=>n.id),['b']);assert.equal(filterNotes(base,'不存在').length,0)});
test('更新笔记不改变其他记录',()=>{const out=updateNote(base,'a',{title:'新标题'},new Date('2025-01-01Z'));assert.equal(out[0].title,'新标题');assert.equal(out[1],base[1]);assert.equal(out[0].updatedAt,'2025-01-01T00:00:00.000Z')});
test('删除只移除目标笔记',()=>assert.deepEqual(deleteNote(base,'a').map(n=>n.id),['b']));
test('字数统计忽略空白并正确处理 emoji',()=>assert.equal(countCharacters('你 好\n🌿'),3));
