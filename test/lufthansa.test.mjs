import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {buildPlan} from '../dist/lib/planner.js';
import {restoreLibrary} from '../dist/lib/trips.js';
const trip=(overrides={})=>({origin:'FRA',destination:'LHR',date:'2026-12-10',time:'10:30',routeType:'auto',airline:'LH',cabin:'economy',fare:'Economy Light (kısa/orta menzil)',baggageType:'unknown',needs:{meal:true,assistance:true,powerbank:true},...overrides});
const item=(plan,id)=>plan.items.find(i=>i.id===id);

test('aynı rotada TK/LH kaynakları ve check-in süresi ayrıdır; karma/OTHER geneldir',()=>{
 const tk=buildPlan(trip({airline:'TK',fare:'EcoFly'})),lh=buildPlan(trip());
 assert.match(item(tk,'checkin').detail,/24 saat/);assert.match(item(tk,'checkin').detail,/90 dakika/);
 assert.match(item(lh,'checkin').detail,/30 saat/);assert.doesNotMatch(item(lh,'checkin').detail,/90 dakika/);
 assert.equal(lh.providerShortName,'Lufthansa');assert.equal(lh.verifiedAt,'2026-11-08');
 assert.ok(lh.items.filter(i=>i.source).every(i=>new URL(i.source.url).hostname==='www.lufthansa.com'));
 assert.doesNotMatch(lh.items.map(i=>i.detail+' '+i.timing).join('\n'),/THY|Türk Hava Yolları|en fazla 4 kg|2 saat önce|3 saat önce|90 dakika|undefined/);
 for(const plan of [buildPlan(trip({mixedOperator:true})),buildPlan(trip({airline:'OTHER'}))]){
  assert.equal(plan.specific,false);assert.ok(plan.items.every(i=>i.source===null));
  assert.doesNotMatch(item(plan,'checkin').detail,/30 saat|24 saat|90 dakika/);
 }
});
test('LH Basic yalnız temel kişisel eşya ve teyit; Light kabin çantası; bilinmeyen/uyumsuz paket tahmin edilmez',()=>{
 const basic=buildPlan(trip({fare:'Economy Basic (kısa/orta menzil)'}));
 assert.match(item(basic,'cabin').detail,/40 × 30 × 15/);assert.match(item(basic,'cabin').detail,/statü istisnası/);
 assert.doesNotMatch(item(basic,'cabin').detail,/1 kabin çantası:|4 kg/);
 assert.match(item(buildPlan(trip()),'cabin').detail,/1 kabin çantası: en fazla 8 kg/);
 for(const fare of ['Bilmiyorum','EcoFly','Business (uzun menzil)'])assert.match(item(buildPlan(trip({fare})),'cabin').detail,/teyit edilmeli/);
});
test('Business ABD çıkışında bir çantadır; bilinmeyen/Hint çıkışında ve aktarmada kesin iki hak üretilmez',()=>{
 const business={cabin:'business',fare:'Business (uzun menzil)'};
 assert.match(item(buildPlan(trip(business)),'cabin').detail,/2 kabin çantası/);
 const usa=buildPlan(trip({...business,origin:'JFK',destination:'FRA'}));assert.match(item(usa,'cabin').detail,/ABD çıkışı güvenlik sınırı: 1 kabin çantası/);assert.doesNotMatch(item(usa,'cabin').detail,/2 kabin çantası/);
 for(const origin of ['DEL','ZZZ'])assert.match(item(buildPlan(trip({...business,origin,routeType:'international'})),'cabin').detail,/teyit edilmeli/);
 const connection=buildPlan(trip({...business,origin:'FRA',destination:'LAX',hasConnection:true,via:'JFK'}));assert.match(item(connection,'cabin').detail,/teyit edilmeli/);assert.match(item(connection,'cabin').detail,/ABD/);
});
test('LH kayıtlı bagajı paket/statüden türetilmez; manuel hak, özel hizmet ve genel geri dönüş korunur',()=>{
 for(const fare of ['Economy Basic (kısa/orta menzil)','Business (uzun menzil)'])assert.equal(buildPlan(trip({fare})).trip.allowance,null);
 const lh=buildPlan(trip({baggageType:'weight',allowance:17,plannedWeight:19}));assert.equal(lh.trip.allowance,17);assert.ok(item(lh,'baggage-extra'));
 assert.match(item(lh,'assistance').detail,/48 saat/);assert.match(item(lh,'meal').detail,/24 saat/);assert.match(item(lh,'meal').detail,/185 dakika/);
 assert.equal(item(lh,'powerbank').source,null);assert.doesNotMatch(item(lh,'powerbank').detail,/kişi başı en fazla 2|100 Wh/);
 assert.doesNotMatch(item(lh,'airport').detail,/terminalde [23] saat/);
});
test('Lufthansa öncesi committen üretilmiş v1 fixture bütün THY onaylarıyla açılır',async()=>{
 const legacy=JSON.parse(await readFile(new URL('./fixtures/v1-tk-before-lufthansa.json',import.meta.url)));
 const library=restoreLibrary(legacy,()=> 'legacy-tk');
 assert.deepEqual(library.entries[0].completed,legacy.completed);assert.deepEqual(library.entries[0].trip,legacy.trip);
});
