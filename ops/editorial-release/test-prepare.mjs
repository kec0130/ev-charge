import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync,readFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {prepare} from './prepare.mjs';
const folder=mkdtempSync(join(tmpdir(),'evg-prepare-'));
const now=Date.parse('2026-12-12T23:10:00Z');
const source='https://example.org/image', license='https://example.org/license', credit='Fixture';
try {
  const files=['cover.jpg','one.jpg','two.jpg','three.jpg'];
  files.forEach((file,i)=>writeFileSync(join(folder,file),Buffer.from([255,216,i+10,255,217])));
  const post={slug:'test-prepare',slot:'2026-12-13/09',title:'Title',summary:'Summary',keywords:'Key',minutes:2,
    assets:files.map(file=>({file,source,license,credit})),
    body:files.slice(1).map(file=>({kind:'image',file,alt:'Synthetic',caption:'caption',width:100,height:60,credit,creditUrl:source,licenseUrl:license}))};
  const data=prepare(post,folder,now);
  const db=new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  db.exec(readFileSync(new URL('schema.sql',import.meta.url),'utf8'));
  db.exec('BEGIN');
  for(const q of data.statements) db.prepare(q.sql).run(...q.params);
  db.exec('COMMIT');
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM publication_media').get().count,4);
  assert.equal(db.prepare('SELECT cover_license AS license FROM publication').get().license,license);
  assert.throws(()=>prepare({...post,slot:'2026-12-12/09'},folder,now));
  assert.throws(()=>prepare(post,folder,Date.parse('2026-12-12T23:55:00Z')));
  assert.throws(()=>prepare({...post,assets:post.assets.slice(1)},folder,now));
  assert.throws(()=>prepare({...post,body:post.body.map(x=>({...x,credit:'not matched'}))},folder,now));
  assert.throws(()=>prepare({...post,body:[...post.body,{kind:'paragraph',items:[{text:'Unsafe',href:'javascript:alert(1)'}]}]},folder,now));
  console.log('Writer: exact future Seoul slot, atomic schema, duplicate/asset/rights checks, unsafe links refused');
} finally {rmSync(folder,{recursive:true,force:true});}
