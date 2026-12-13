import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {serve} from './worker.mjs';

const f=new DatabaseSync(':memory:');
f.exec('PRAGMA foreign_keys=ON');
f.exec(readFileSync(new URL('schema.sql',import.meta.url),'utf8'));
const date=Date.parse('2026-12-13T00:00:00Z')/1000;
f.prepare('INSERT INTO publication VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run('2026-12-13/09','test-release',date,1,'Fixture','Summary','tag',2,'credit','https://example.com','https://example.com/license','[]');
f.prepare('INSERT INTO publication_media VALUES(?,?,?)').run('test-release','cover.jpg','fixture-object');
f.prepare('INSERT INTO publication VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run('2026-12-13/21','next-fixture',date+43200,1,'Later','Summary','tag',2,'credit','https://example.com','https://example.com/license','[]');
assert.throws(()=>f.prepare('INSERT INTO publication VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run('2026-12-13/09','duplicate',date,1,'Fixture','Summary','tag',2,'credit','https://example.com','https://example.com/license','[]'));
const env={EDITORIAL:{prepare(sql){return{bind(...params){return {all:async()=>({results:f.prepare(sql).all(...params)}),first:async()=>f.prepare(sql).get(...params)}}}}},EDITORIAL_ASSETS:{get:async key=>key==='fixture-object'?new Uint8Array([255,216,255,217]):null}};
const req=(route,t)=>serve(new Request('https://reader.example'+route),env,t);
const index='/v1/entries', detail=index+'/test-release', photo=detail+'/cover.jpg';
assert.deepEqual(await (await req(index,date-1)).json(),{entries:[]});
for(const path of [detail,photo,index+'/next-fixture',detail+'/unlisted.jpg']){
 const res=await req(path,date-1);
 assert.equal(res.status,404);assert.equal(res.headers.get('cache-control'),'no-store');
}
const list=await (await req(index,date)).json();
assert.equal(list.entries.length,1);assert.equal(list.entries[0].slug,'test-release');
assert.equal((await req(detail,date)).status,200);
assert.equal((await req(photo,date)).headers.get('content-type'),'image/jpeg');
assert.equal((await req(index+'/next-fixture',date+1)).status,404);
assert.equal((await req(detail+'?time=999',date-1)).status,404);
assert.equal((await req(detail+'/unlisted.jpg',date)).status,404);
console.log('D1 sqlite: strict timestamp, duplicate slot, future media, unknown assets and no-store gates passed');
