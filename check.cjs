const fs=require('fs'),assert=require('node:assert/strict')
const nodes={},node=()=>({style:{},querySelectorAll:()=>[],prepend(){},addEventListener(){},attachShadow(){return document},append(){},focus(){},showModal(){},close(){}})
global.document={...node(),body:node(),createElement:node,getElementById:k=>k==='worldstudio-launch'?null:nodes[k]??=node(),querySelector:node}
global.window=global;global.addEventListener=()=>{}
let calls=0;const settings={}
global.SillyTavern={getContext:()=>({extensionSettings:settings,saveSettingsDebounced(){},generateRaw:async({prompt})=>{calls++;let x=JSON.parse(prompt);return JSON.stringify(x.格式?{world:'荒原遍布舊路標',opening:'橋斷了，遠處有車燈。',lore:'北方還有水源',pool:x.格式.pool}:x.內容?{ok:true}:{patch:{theme:'荒野之旅'}})}})}
eval(fs.readFileSync('index.js','utf8').replace('const actions=', 'window.testAPI={membership,factions,migrate,active,register,meter,normalizeList,loadDoc,current,openStudio,choices,edit,send,pick,make,compile,engine,clock,people,guild,power,dice,intel,issues,get:()=>doc};const actions='))
const tick=()=>new Promise(r=>setTimeout(r,10))
;(async()=>{
testAPI.openStudio();nodes.answer.value='自訂題材';testAPI.send();assert.deepEqual(testAPI.choices('role'),[])
nodes.answer.value='題材改成古代武俠';testAPI.send();assert(testAPI.choices('role').includes('鏢局鏢師'))
for(let j of [3,2,1,0]){
 testAPI.edit('theme');testAPI.pick(j)
 assert.equal(testAPI.choices('role').includes('前哨站工程師'),j===2)
 for(let k of ['role','goal','law','org','resource','start','title'])assert(testAPI.choices(k).length>=3)
}
for(let i=0;i<30&&testAPI.current();i++){
 let key=testAPI.current()
 if(['npc','mods'].includes(key)){for(let j of key==='mods'?[0,1,4,5,6]:[0,1,2,3])testAPI.pick(j);testAPI.send()}
 else testAPI.pick(['mode','foundStart'].includes(key)?1:0)
}
assert.equal(calls,0);testAPI.make();await tick();assert.equal(calls,2);console.log(nodes.notice.textContent,nodes.busy.textContent)
assert.equal(Object.keys(settings.worldStudio.items).length,1)
const {s,content}=testAPI.get()
const {card}=testAPI.compile(s,content)
assert(!JSON.stringify(card).includes('唯一神'))
let messages=[{role:'assistant',message_id:0,message:card.first_mes}],events={},injection
Object.assign(global,{getLastMessageId:()=>messages.length-1,getChatMessages:()=>messages,injectPrompts:arr=>{injection=arr[0].content;return {uninject(){}}},setChatMessages:edits=>edits.forEach(m=>Object.assign(messages[m.message_id],m)),tavern_events:{MESSAGE_EDITED:'edit'},eventOn:(k,v)=>events[k]=v})
new Function(card.data.extensions.tavern_helper.scripts[0].content)()
await tick();assert(injection.includes('預擲'))
let l={分鐘:10080,人物:[],情報:[],消耗紀錄:['駕駛車輛'],補給:0,補給依據:'',創立:[],招募:[],拓點:[],派遣:[],風險:true}
messages.push({role:'assistant',message_id:1,message:'正文\n<WorldLedger>'+JSON.stringify(l)+'</WorldLedger>'})
events.edit();await new Promise(r=>setTimeout(r,170));assert(messages[1].message.includes('資金 113'))
let previous=messages[1].message;events.edit();await new Promise(r=>setTimeout(r,170));assert.equal(messages[1].message,previous)
messages[1].message='錯誤';events.edit();await new Promise(r=>setTimeout(r,170));assert(messages[1].message.includes('未入帳')&&messages[1].message.includes('資金 100'))
console.log('mock interview, generation, host replay, rollback OK')
console.log((()=>{const {compile,engine,clock,people,guild,power,dice,intel,issues ,get}=testAPI;let {s,content}=get(),total=0
 for(let i=0;i<32;i++){
 let mods=['人物','情報','創立組織','資源','骰子'].filter((_,j)=>i&(1<<j)).join('、')||'無'
 let spec={...s,mods},c={...content}
 if(!mods.includes('人物')){delete spec.npc;c.pool={};if(mods.includes('情報')){if(!issues(spec).length)throw Error('dependency');continue}}
 compile(spec,c);total++}
 let E=engine(s,content.pool,[clock,people,intel,power,guild,dice],987)
 let l={分鐘:10080,人物:[['甲','看見水源'],['乙','聽說水源']],情報:[['水源','目擊','甲'],['水源','甲','乙']],消耗紀錄:['駕駛車輛'],補給:0,補給依據:'',創立:[],招募:[],拓點:[],派遣:[['甲','調查']],風險:true}
 let n=E.apply(E.initial,l)
 if(n.資金!==113||n.成員!==5||n.存量!==18||n.情報.length!==2||JSON.stringify(n)!==JSON.stringify(E.apply(E.initial,l)))throw Error('bad sim')
 for(let delta of [{情報:[['水源','乙','甲']]},{額外:1},{消耗紀錄:['跑步']},{分鐘:0},{人物:'bad'}]){let ok=false;try{E.apply(E.initial,{...l,...delta})}catch{ok=true}if(!ok)throw Error('rejection')}
 return total})())
const {migrate,active,register,meter,issues,compile,engine,clock,people,normalizeList,loadDoc,send,current}=testAPI
let legacy={id:'old',log:[],s:{theme:'古代武俠',role:'旅行者',goal:'不需要主線 世界自動運行',law:'遵循世界規則',mods:'人物、情報、骰子',npc:'過去 跟欲望'}}
let sampleDraft={...legacy,s:{...legacy.s,goal:'自由開放，世界自動運轉',mods:'人物、組織、資源、情報、骰子',npc:'性格 過往 動機 欲望'}}
loadDoc(migrate(sampleDraft))
assert.equal(testAPI.get().s.npc,'性格、過往、動機、欲望')
testAPI.edit('npc');nodes.answer.value='性格 過往 動機 欲望';send()
assert.equal(current(),'foundStart');assert.equal(testAPI.get().s.mode,'自由沙盒');assert.equal(calls,2)
console.log('NPC accepted, next:',current(),'mode:',testAPI.get().s.mode)
let updated=migrate(legacy)
assert.notEqual(updated.id,'old');assert.equal(legacy.s.npc,'過去 跟欲望')
assert.equal(updated.s.mode,'自由沙盒');assert.equal(updated.s.npc,'過往、欲望')
assert.equal(normalizeList('npc','個性底牌.包括欲望'),'性格、欲望')
loadDoc(updated);assert.equal(current(),'risk')
testAPI.edit('npc');testAPI.pick(2);assert.equal(nodes.answer.value,'過往')
nodes.answer.value+='、欲望、師承、行事底線';send()
assert.equal(current(),'risk');assert.equal(testAPI.get().s.npc,'過往、欲望、師承、行事底線')
assert(!active(updated.s).includes('goal'))
assert.equal(calls,2)
let pool=Object.fromEntries(['過往','欲望','師承','行事底線'].map(k=>[k,['甲','乙','丙']]))
let example={...updated.s,risk:'11',start:'山村',title:'行者',mods:'人物、自訂數值',metric:'修為',limit:'100',initial:'10',period:'每日',drift:'2',trigger:'修練',delta:'5'}
let custom=compile(example,{...content,pool})
assert(custom.card.description.includes('自由沙盒')&&!custom.card.description.includes('undefined'))
assert(custom.summary.includes('修為 24/100'))
let saved=custom.card.data.extensions.world_studio
assert.deepEqual(migrate(saved).s,Object.fromEntries(active(example).map(k=>[k,example[k]])))
let eg=engine(example,pool,[clock,people,meter],3)
let turn={分鐘:1440,人物:[['小王','經過山村']],數值事件:['山中修練']}
let n=eg.apply(eg.initial,turn)
assert.equal(n.自訂值,17);assert.equal(n.人物[0].底牌.師承!==undefined,true)
assert.deepEqual(eg.apply(n,turn).人物[0].底牌,n.人物[0].底牌)
assert.throws(()=>eg.apply(n,{...turn,數值事件:['x','x']}));assert.equal(n.人物[0].記憶.length,1)
for(let [period,expected] of [['每週',17],['每回合',17],['只靠事件',15],['每日',29]]){
 let e=engine({...example,period},pool,[clock,meter],1)
 assert.equal(e.apply(e.initial,{分鐘:10080,數值事件:['練功']}).自訂值,expected)
}
for(let [delta,expected] of [['-20',0],['100',100]]){
 let e=engine({...example,metric:'聲望',delta},pool,[clock,meter],1)
 assert.equal(e.apply(e.initial,{分鐘:1,數值事件:['事件']}).自訂值,expected)
}
assert.throws(()=>engine(example,pool,[clock,clock],1))
assert.throws(()=>migrate({studio:99}))
assert.throws(()=>compile({...example,initial:'101'},{...content,pool}))
assert.throws(()=>compile({...example,mode:'多重主線',goal:'調查'},{...content,pool}))
for(let mode of ['單一主線','多重主線','動態主線','自由沙盒']){
 let spec={...example,mode};if(active(spec).includes('goal'))spec.goal=mode==='多重主線'?'調查、旅行':'旅行'
 assert(compile(spec,{...content,pool}).card.description.includes(mode))
}
function sample(){return {init:{旅程:0},schema:{行程:'陣列'},apply(n,l,h){h.ok(Array.isArray(l.行程));n.旅程+=h.days},show:n=>'行旅 '+n.旅程}}
register({name:'行旅',build:sample,title:'行旅試算',questions:{route:['路線','哪條路',['山路']]}})
assert(active({mods:'行旅'}).includes('route'))
assert(testAPI.choices('mods').includes('行旅'))
assert(issues({...example,mods:'行旅'}).some(x=>x[0]==='route'))
const extra=compile({...example,mods:'行旅',npc:undefined,route:'山路'},{...content,pool:{}})
assert(extra.summary.includes('行旅 7'))
assert.throws(()=>register({name:'行旅',build:sample}))
console.log('legacy, NPC fields, all story modes, custom rules, duplicate rejection, module extension OK')

const {guild,membership,factions}=testAPI
const converted=migrate({studio:2,id:'prior',log:[],s:{...s,mods:'人物、組織、資源、骰子',org:'先開啟，開局沒有加入組織',people:'隨機'}})
assert.equal(converted.s.foundStart,'尚未創立')
assert(!active(converted.s).includes('money')&&!converted.s.org&&!converted.s.people)
assert.equal(migrate({studio:2,id:'existing',log:[],s:{...s,mods:'組織'}}).s.foundStart,'已經創立')
loadDoc(converted)
testAPI.edit('foundStart');testAPI.pick(1)
testAPI.edit('people');nodes.answer.value='隨機';send()
assert(['4','12','30'].includes(testAPI.get().s.people))
assert.equal(calls,2)
let three={...s,mods:'世界組織、加入組織、創立組織',foundStart:'尚未創立',joinStart:'尚未加入',factionCount:'2'}
const groups=[['燈塔','甲','救援','南岸'],['雲社','乙','經商','東港']]
let q=engine({...three,factions:groups},{},[clock,factions,membership,guild],99)
let empty={分鐘:10080,會籍變動:[],創立:[],派遣:[],招募:[],拓點:[]}
let week=q.apply(q.initial,empty)
assert(week.世界組織[0].進度>0&&!('資金' in week))
assert.throws(()=>q.apply(week,{...empty,派遣:[['甲','巡邏']]}))
assert.throws(()=>q.apply(week,{...empty,會籍變動:['加入','不存在']}))
let joined=q.apply(week,{...empty,會籍變動:['加入','雲社']})
assert(!joined.自創組織&&!('成員' in joined))
assert.throws(()=>q.apply(joined,{...empty,創立:['雲社',2,50,10,2]}))
const form={...empty,創立:['晴雨堂',2,50,10,2],會籍變動:['晉升','雲社']}
let founded=q.apply(joined,form)
assert.equal(founded.資金,50);assert.equal(founded.會籍.職級,2)
assert.throws(()=>q.apply(founded,form))
let expanded=q.apply(founded,{...empty,招募:['丙'],拓點:['西村'],會籍變動:['背叛','雲社']})
assert.equal(expanded.資金,54);assert.equal(expanded.會籍,null);assert.equal(expanded.據點.length,1)
assert.equal(expanded.離會紀錄[0].方式,'背叛')
assert.throws(()=>q.apply(founded,{...empty,拓點:['西村','西村']}))
assert.deepEqual(q.apply(founded,empty),q.apply(founded,empty))
const orgs=['世界組織','加入組織','創立組織']
for(let mask=0;mask<8;mask++){
 const spec={...three,mods:orgs.filter((_,i)=>mask&(1<<i)).join('、')||'無'}
 const profile={...content,pool:{},...(mask&1?{factions:groups}:{})}
 const clean=Object.fromEntries(active(spec).map(k=>[k,spec[k]]))
 let out=compile(clean,profile)
 assert(!out.summary.includes('NaN'))
 assert.equal('派遣' in out.schema,!!(mask&4))
 assert.equal('會籍變動' in out.schema,!!(mask&2))
}
let orgcard=compile(Object.fromEntries(active(three).map(k=>[k,three[k]])),{...content,pool:{},factions:groups}).card
messages=[{role:'assistant',message_id:0,message:orgcard.first_mes},{role:'assistant',message_id:1,message:'七天\n<WorldLedger>'+JSON.stringify(empty)+'</WorldLedger>'}]
new Function(orgcard.data.extensions.tavern_helper.scripts[0].content)()
await tick();assert(messages[1].message.includes('尚未創立組織')&&messages[1].message.includes('未加入組織')&&injection.includes('燈塔'))
console.log('8 organization combinations, generated runtime, migration, independent membership & founding OK')

const wizard=migrate({studio:3,id:'magic',log:[],s:{theme:'魔法世界',role:'旅行者',mode:'自由沙盒',law:'遵守魔法規則',mods:'資源、骰子',resource:'精神力',cap:'20',regen:'10',fee:'2',risk:'11',start:'山間',title:'旅程'}})
assert.equal(wizard.s.usage,'施法')
loadDoc(wizard);assert(nodes.sheet.innerHTML.includes('每次施法'));assert.equal(current(),undefined)
const we=engine(wizard.s,{},[clock,testAPI.power,testAPI.dice],17)
let walk={分鐘:5,風險:true,施法紀錄:[],補給:0,補給依據:''}
assert.equal(we.apply(we.initial,walk).存量,20)
const cast={...walk,施法紀錄:['照明術']}
assert.equal(we.apply(we.initial,cast).存量,18)
assert.equal(we.apply(we.initial,{...cast,風險:false}).存量,18)
assert.equal(we.apply(we.initial,{...cast,施法紀錄:['照明術','照明術']}).存量,16)
let drained=we.apply(we.initial,{...cast,施法紀錄:Array(10).fill('照明術')})
assert.equal(drained.存量,0)
assert.throws(()=>we.apply(drained,cast))
assert.equal(we.apply(drained,{...walk,分鐘:1440}).存量,10)
assert.throws(()=>we.apply(we.initial,{...cast,行動次數:1}))
let spellCard=compile(wizard.s,{...content,pool:{}}).card
assert(!JSON.stringify(spellCard).includes('特殊行動'))
messages=[{role:'assistant',message_id:0,message:spellCard.first_mes},{role:'assistant',message_id:1,message:'施法\n<WorldLedger>'+JSON.stringify(cast)+'</WorldLedger>'}]
new Function(spellCard.data.extensions.tavern_helper.scripts[0].content)()
await tick();assert(messages[1].message.includes('精神力 18/20'))
assert.equal(calls,2)
console.log('spell migration, risk without cost, cast once, repeat, overdraft, daily recovery, export OK')

})()