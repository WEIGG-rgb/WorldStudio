(()=>{
"use strict";
const container=document.createElement('div')
container.id='ws-studio';container.hidden=true
const root=container.attachShadow({mode:'open'})
root.innerHTML="<style>:host([hidden]){display:none!important}\n*{box-sizing:border-box}:host{position:fixed;inset:0;z-index:2147483645;overflow:auto;text-align:left;margin:0;background:#f4f3ee;color:#193d39;font:15px/1.7 system-ui,\"Microsoft JhengHei\",sans-serif}header,nav,.row,footer{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header{background:#123e38;color:white;padding:17px 4vw}header strong{font-size:20px}small,.muted{font-size:13px;color:#607672}header small{color:#b2cec6}nav{margin-left:auto}button,input,textarea,select{font:inherit;border:1px solid #cfdad4;border-radius:10px;background:white;color:inherit;padding:8px 13px;max-width:100%}button{cursor:pointer}button:hover{background:#e1f2ec;border-color:#4c907e;color:#16443c}button:disabled{opacity:.45;cursor:default}nav button{background:transparent;border-color:#58817b;font-size:14px}.primary{background:#116956;color:white;border-color:transparent}.gold{background:#ffdb8b;color:#263c34;border:none}main{width:min(1220px,94%);margin:24px auto;display:grid;grid-template-columns:1.45fr 1fr;gap:20px}section,aside,dialog{border-radius:18px;border:1px solid #dfe2da;background:#fff;padding:23px}section,aside{height:calc(100dvh - 125px);min-height:530px;display:flex;flex-direction:column}aside{background:#fbfcf9}h2,h3,p{margin:0 0 10px}h2{font-size:22px}h3{font-size:17px}.push{margin-left:auto}#chat,#sheet{overflow:auto;flex:1;padding:10px 4px;scrollbar-width:thin}.me,.bot{margin:12px 0;width:fit-content;max-width:94%;white-space:pre-wrap;overflow-wrap:anywhere}.me{margin-left:auto;background:#176758;color:white;border-radius:16px 16px 3px 16px;padding:10px 16px}.bot{background:#f1f5f1;padding:14px 17px;border-radius:3px 16px 16px 16px}.choice[aria-pressed=true]{background:#176758;color:white}.choice[aria-pressed=true]::before{content:\"✓ \"}.choice{margin:4px 6px 3px 0;text-align:left;font-size:14px}.spec{display:grid;width:100%;grid-template-columns:84px 1fr 16px;text-align:left;border:none;border-bottom:1px solid #e3e8e2;background:transparent;padding:10px 3px;border-radius:0;overflow-wrap:anywhere}.spec b{font-size:14px}textarea{width:100%;resize:vertical}footer{padding-top:12px;border-top:1px solid #e5e9e4}progress{width:100%;height:7px;accent-color:#248169}#notice{padding:9px 12px;background:#fff3d9;border-radius:9px;font-size:14px;margin:10px 0;max-height:120px;overflow:auto}dialog{width:min(680px,95vw);color:inherit;max-height:90dvh}dialog::backdrop{background:#0f29267a}dialog input,dialog select{width:100%;margin-bottom:13px}pre{white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.7 system-ui}#busy{color:#a44826;overflow-wrap:anywhere}#art{background:#e4efe7;border-radius:14px;padding:17px;margin:8px 0;display:flex;align-items:center;gap:18px}svg{width:96px;flex-shrink:0}summary{cursor:pointer} @media(max-width:800px){main{grid-template-columns:1fr}section,aside{height:75dvh;padding:15px}nav{margin:0}header small{display:none}svg{width:60px}nav button{padding:6px 9px}}\n</style>\n<header><strong>◈　世界製卡室 v0.2.1</strong><small>WORLD STUDIO</small><nav><button data-call=\"drafts\">我的草稿</button><button data-call=\"importFile\">匯入草稿／卡片</button><button data-call=\"close\">回酒館 ×</button><button class=gold data-call=\"fresh\">＋ 新世界</button></nav></header>\n<input hidden type=file id=file accept=\".json\">\n<main><section><div class=row><h2>創作訪談</h2><small class=push id=save></small></div>\n<div id=chat aria-live=polite></div><div id=busy role=status></div>\n<footer><textarea id=answer rows=2 placeholder=\"直接回答，或說「把主線改成尋找失蹤的家人」\"></textarea><button data-call=\"suggest\">AI 建議</button><button data-call=\"interpret\">AI 解析</button><button data-call=\"undo\">上一步</button><button class=\"primary push\" data-call=\"send\">送出 ↵</button></footer></section>\n<aside><div class=row><h2>世界規格</h2><small class=push id=count></small></div><progress id=progress></progress><div id=notice></div><div id=sheet></div>\n<footer><button data-call=\"downloadDraft\">另存草稿</button><button class=\"primary push\" id=make data-call=\"make\">定案與 AI 生成 →</button></footer></aside></main>\n<dialog id=dlg><button style=\"float:right\" data-call=\"closeDlg\">關閉</button><div id=panel></div></dialog>\n"
document.body.append(container)

'use strict'
const base={"spec": "chara_card_v3", "spec_version": "3.0", "entry": {"id": 0, "constant": true, "selective": false, "insertion_order": 100, "enabled": true, "position": "before_char", "use_regex": true, "extensions": {"position": 0, "display_index": 0, "probability": 100, "useProbability": true, "exclude_recursion": true, "prevent_recursion": true, "scan_depth": 2, "selectiveLogic": 0, "depth": 4, "role": 0, "sticky": 0, "cooldown": 0, "delay": 0, "ignore_budget": false, "outlet_name": "", "group": "", "group_override": false, "group_weight": 100, "delay_until_recursion": false, "match_whole_words": null, "use_group_scoring": false, "case_sensitive": null, "automation_id": "", "vectorized": false, "match_persona_description": false, "match_character_description": false, "match_character_personality": false, "match_character_depth_prompt": false, "match_scenario": false, "match_creator_notes": false, "triggers": []}}, "script": {"type": "script", "enabled": true, "button": {"enabled": false, "buttons": []}, "data": {}, "export_with": {"data": false, "button": false}}, "regex": {"replaceString": "", "trimStrings": [], "placement": [2], "disabled": false, "markdownOnly": false, "promptOnly": true, "runOnEdit": true, "substituteRegex": 0, "minDepth": null, "maxDepth": null}},$=id=>root.getElementById(id),J=JSON.stringify,copy=structuredClone,esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function modal(html){$('panel').innerHTML=html;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
const fields={
theme:['題材','你想讓玩家走進什麼樣的世界？',['災後公路車隊','近代港城偵探','星際邊境殖民','古代江湖門派']],
role:['玩家身份','玩家一開始是誰？',['倖存車隊的領隊','新開業的私家偵探','前哨站工程師','小門派的掌門']],
mode:['主線模式','玩家需要明確的目標嗎？沙盒和動態模式會跳過目標設定。',['自由沙盒','單一主線','多重主線','動態主線']],
goal:['主線','用一句話定下最重要的目標。達成什麼才算成功？',['帶領車隊抵達北方避難所','查明港口失蹤案的真相','建成可自給自足的殖民地','重建遭到解散的門派']],
law:['世界規則','這個世界有哪些不能破例的限制？',['遵守現實物理，沒有超自然力量','科技必須有可追溯的來源','超自然能力只在特定地點生效']],
mods:['啟用系統','可多選，再按送出。情報需要人物。要建立自己的規則，請勾選自訂數值。',['人物、組織、資源、情報、骰子','人物、情報、骰子','人物、資源','無']],
npc:['人物生成','點選可加入或移除底牌，也能直接在輸入框追加自訂名稱，用空格或頓號分隔，最後按送出。',['性格','過往','欲望','矛盾','價值觀','恐懼','動機','秘密']],
org:['組織','玩家經營什麼組織？每週結算，成員可受派遣。',['倖存者車隊','調查事務所','殖民議會','門派']],
people:['起始人數','組織一開始有幾位成員？',['4','12','30']],
money:['起始資金','組織有多少可支配資金？',['100','500','2000']],
income:['每週收入','每週固定收入是多少？',['25','60','120']],
cost:['每人週費','每位成員每週要花多少？',['3','5','10']],
resource:['力量來源','行動要消耗什麼？請給一個資源名稱。',['燃料','精力','電能','內力']],
cap:['資源上限','開局滿額，最多儲存多少？',['20','50','100']],
regen:['每日恢復','每天自然回復多少？選 0 代表只能靠事件補給。',['0','3','10']],
fee:['行動費用','每次特殊行動固定扣多少？',['2','5','10']],
risk:['成功門檻','風險行動使用預擲的二十面骰，幾點以上成功？',['8','11','15']],
start:['開場','第一幕發生在哪裡？',['清晨，前路被一座斷橋截斷','傍晚，一封匿名委託送到門口','深夜，控制室傳來警報','山門外，一名舊識帶來消息']],
title:['卡名','最後，這個世界叫什麼名字？',['北行線','霧港來信','遠星值夜','山門舊事']]}
const requires={},nums={people:[1,100000],money:[0,1e8],income:[0,1e6],cost:[0,1e5],cap:[1,1e6],regen:[0,1e6],fee:[1,1e6],risk:[2,20]}
// Each module supplies its own fields, dependencies, factory, protocol and defaults.
const keys=[...Object.keys(fields).filter(k=>!['start','title'].includes(k)),'start','title']
const registry=new Map()
function register(def){
 if(registry.has(def.name)||!def.name||typeof def.build!=='function')throw Error('模組名稱重複或缺少工廠')
 for(let dep of def.needs||[])if(!registry.has(dep))throw Error('缺少前置模組 '+dep)
 for(let k of def.keys||[])if(requires[k]||!Object.hasOwn(fields,k))throw Error('模組欄位異常 '+k)
 for(let k of Object.keys(def.questions||{}))if(Object.hasOwn(fields,k))throw Error('欄位衝突 '+k)
 for(let [k,[label,prompt,options,range]] of Object.entries(def.questions||{})){
 keys.splice(keys.indexOf("start"),0,k);fields[k]=[label,prompt,options];if(range)nums[k]=range
 }
 for(let k of def.keys||Object.keys(def.questions||{})){
 if(requires[k]||!fields[k])throw Error('模組欄位異常 '+k)
 requires[k]=def.name
 }
 registry.set(def.name,def);fields.mods[2]=[...registry.keys(),"無"]
}
register({name:'人物',title:'人物底牌與記憶',build:people,keys:['npc']})
register({name:'情報',title:'情報來源',build:intel,needs:['人物']})
register({name:'組織',title:'組織週結',build:guild,keys:['org','people','money','income','cost']})
register({name:'資源',title:'消耗與回復',build:power,keys:['resource','cap','regen','fee']})
register({name:'骰子',title:'行動判定',build:dice,keys:['risk']})
register({name:'自訂數值',title:'自訂數值結算',build:meter,questions:{
 metric:['數值名稱','想追蹤哪一個數值？',['聲望','修為','商譽']],
 limit:['數值上限','這個數值最高多少？最低為 0。',['100','500','1000'],[1,1000000]],
 initial:['初始數值','開局從多少開始？',['0','10','50'],[0,1000000]],
 period:['結算時機','何時自動結算？',['每日','每週','每回合','只靠事件']],
 drift:['固定變化','每次自動結算增減多少？可輸入負整數。',['1','-1','5'],[-1000000,1000000]],
 trigger:['指定事件','什麼事發生時，會額外增減數值？',['完成一次委託','完成一次修練','完成一筆交易']],
 delta:['事件變化','每次事件增減多少？負數代表扣除。',['5','10','-5'],[-1000000,1000000]]
},visible:(s,k)=>k!=='drift'||(s.period&&s.period!=='只靠事件'),validate(s,bad){
 if(+s.initial>+s.limit)bad('initial','初始值超過數值上限。')
 if(s.period&&!fields.period[2].includes(s.period))bad('period','請選每日、每週、每回合或只靠事件。')
 if(+s.delta===0)bad('delta','請設定非零事件變化。')
 if(s.metric&&s.metric===s.resource)bad('metric','數值名稱與力量來源重複。')
}})
fields.mods[2]=[...registry.keys(),'無']
const parts=x=>(x||'').split(/[、,，+\s]+/).filter(Boolean),has=(s,m)=>parts(s.mods).includes(m)

const requiresGoal=s=>['單一主線','多重主線'].includes(s.mode)
const active=s=>keys.filter(k=>{
 if(k==='goal')return requiresGoal(s)
 let m=requires[k];return !m||has(s,m)&&registry.get(m).visible?.(s,k)!==false
})
function story(s){
 switch(s.mode){
 case '自由沙盒':return '自由沙盒。無指定主線與通關條件。時間流逝時推進環境與人物各自的生活，讓玩家自由探索，不強派任務。'
 case '動態主線':return '動態主線。開局不預設目標，依玩家行動與後果逐步形成可放棄的線索。'
 case '多重主線':return '多重主線，各線獨立推進並保留進展。'+s.goal
 default:return '單一主線。'+(s.goal||'待確認')
 }}
function normalizeList(k,v){
 if(/^(全部|全開)$/.test(v))return fields[k][2].filter(x=>x!=='無').join('、')
 v=v.replace(/以及|跟|還有|包括|包含|[.。；;／/]/g,'、').replace(/^(個性|性格)底[牌排]/,'性格')
 if(k==='mods')v=v.replace(/和|與/g,'、')
 else v=v.replace(/(性格|個性|過去|過往|欲望|慾望|矛盾|動機|秘密|恐懼|價值觀)[和與]/g,'$1、')
 let alias=new Map([['過去','過往'],['個性','性格'],['慾望','欲望']])
 return [...new Set(parts(v).map(x=>k==='npc'?alias.get(x)||x:x))].join('、')
}
function migrate(d){
 if((d.studio??1)>2)throw Error('草稿來自較新版本，請保留原檔並更新外掛。')
 if(d.studio===2)return d
 let next=copy(d),s=next.s;next.id=id();next.studio=2
 if(s.goal&&!s.mode){
 s.mode=/不需要主線|無主線|沒有主線|自由沙盒|^自由開放[.。，、\s]*(?:世界(?:會)?(?:自己|自動|自行)(?:轉動|運行|運轉)[。.]?)?$/.test(s.goal)?'自由沙盒':'單一主線'
 if(!requiresGoal(s)){delete s.goal}
 }
 if(s.npc){let v=normalizeList('npc',s.npc);if(v!==s.npc)delete next.content;s.npc=v}
 return next
}
function meter(s){
 const step=s.period==='只靠事件'?0:+s.drift,amount=+s.delta
 return {init:{自訂值:+s.initial},schema:{數值事件:s.metric+'，範圍 0～'+s.limit+'，'+s.period+' 固定變化 '+step+'。只有「'+s.trigger+'」可觸發，每次變化 '+amount+'。填不重複的事件依據字串陣列，沒有用 []。'},
 apply(n,l,h){
 const v=l.數值事件;h.ok(Array.isArray(v)&&v.length<=12&&v.every(h.safe)&&new Set(v).size===v.length)
 let times=({'每日':h.days,'每週':h.weeks,'每回合':1,'只靠事件':0})[s.period]
 h.int(times,0,7)
 n.自訂值=Math.max(0,Math.min(+s.limit,n.自訂值+times*step+v.length*amount))
 },show:n=>s.metric+' '+n.自訂值+'/'+s.limit}
}
function issues(s){
 let a=[],bad=(k,t)=>a.push([k,t])
 for(let k of active(s)){
 let v=s[k],n=nums[k]
 if(!v||/^(未定|不適用|隨便|不知道|待定|略過|不確定|待補|無主線|[?？]+)$/.test(v)){bad(k,'請確認'+fields[k][0]);continue}
 if(n&&(! /^-?\d+$/.test(v)||+v<n[0]||+v>n[1]))bad(k,fields[k][0]+'須為 '+n.join('～')+' 的整數')
 if(k==='mods'&&v!=='無'&&(!parts(v).length||parts(v).some(m=>!registry.has(m))))bad(k,'請從已支援模組多選，新增規則請選自訂數值。')
 if(k==='npc'&&(!parts(v).length||parts(v).length>20||parts(v).some(x=>x.length>24||['__proto__','prototype','constructor','無'].includes(x))))bad(k,'請使用 1～20 個底牌名稱，每項最多 24 字，避免程式保留字。')
 if(k==='mode'&&!fields.mode[2].includes(v))bad(k,'請選擇一種主線模式。')
 if(k==='goal'&&s.mode==='多重主線'&&new Set(v.split(/[；;、\n]+/).map(x=>x.trim()).filter(Boolean)).size<2)bad(k,'請用頓號分隔至少兩條不同主線。')
 if(['goal','role','theme','start','title','law'].includes(k)&&/^(無|沒有|不需要)$/.test(v))bad(k,fields[k][0]+'需要具體內容')
 }
 for(let m of registry.values())if(has(s,m.name)){
 for(let dep of m.needs||[])if(!has(s,dep))bad('mods',m.name+'需要'+dep+'，請一併選取。')
 m.validate?.(s,bad)
 }
 if(has(s,'資源')){
 if(+s.fee>+s.cap)bad('fee','行動費用高於上限，玩家永遠無法使用。')
 if(+s.regen>+s.cap)bad('regen','每日恢復超過上限，請降低或提高上限。')
 if(/無魔法|沒有魔法|沒有超自然|禁止魔法/.test(s.law)&&/魔力|法力|神力|靈力/.test(s.resource))bad('resource','力量來源和世界限制衝突，改用其他資源或調整規則。')}
 if(s.mode==='單一主線'&&/或是|還是|二選一|未決定|尚未|待決定/.test(s.goal))bad('goal','主線尚有分歧，請選定一個主要目標。')
 if(/不能成立組織|禁止組織|沒有組織|無組織/.test(s.law)&&has(s,'組織'))bad('mods','世界規則禁止組織。')
 return a
}
let doc,focusKey=null,historyStack=[],suggestion='',pending=false,aiQuestion='',review=''
const id=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7)
function save(){try{let db=store();db.items[doc.id]=copy(doc);db.lastV2=doc.id;ctx().saveSettingsDebounced();$("save").textContent="酒館設定 · 自動儲存"}catch{$("save").textContent="請另存草稿備份"}}
function loadDoc(d){try{doc=migrate(d)}catch(e){$('busy').textContent=e.message;return}$('answer').value='';delete doc.options;focusKey=null;historyStack=[];aiQuestion=suggestion=review='';render()}
function fresh(){loadDoc({studio:2,id:id(),s:{},log:[]})}
function current(){return focusKey||issues(doc.s)[0]?.[0]}
const presets=[
{role:'倖存車隊的領隊|荒野嚮導|隨隊醫護員|修車師傅',goal:'帶領車隊抵達北方避難所|找回失聯的家人|打通補給線',law:'物資有限，沒有超自然力量|災區通訊僅靠短波電台|污染區必須穿防護裝備',org:'倖存者車隊|拾荒者聯盟|救援隊',resource:'燃料|飲水|體力',start:'清晨，前路被一座斷橋截斷|暴雨夜，電台傳來求救聲|車隊停在廢棄加油站',title:'北行線|荒路微光|最後一班車'},
{role:'新開業的私家偵探|碼頭巡警|報社記者|船行帳房',goal:'查明港口失蹤案的真相|找出走私案的主謀|替蒙冤的朋友翻案',law:'線索必須能追查來源|沒有超自然力量，證據可能遭偽造|每名證人只知道親歷的事',org:'調查事務所|港區巡查隊|報社',resource:'精力|線人經費|調查時間',start:'傍晚，一封匿名委託送到門口|潮水退去，棧橋下露出一只皮箱|末班渡輪載來一名陌生訪客',title:'霧港來信|暗潮疑雲|渡口舊案'},
{role:'前哨站工程師|星艦領航員|殖民地醫師|探勘隊長',goal:'建成可自給自足的殖民地|查明先遣隊失聯原因|修復返航的飛船',law:'星際通訊有延遲|真空中必須穿太空衣|所有能源都需要物質來源',org:'殖民議會|先遣探勘隊|基地維修隊',resource:'電能|氧氣|推進劑',start:'深夜，控制室傳來警報|登陸艙偏離預定座標|軌道站收到陌生訊號',title:'遠星值夜|群星邊境|孤星拓荒記'},
{role:'小門派的掌門|初入江湖的弟子|鏢局鏢師|行腳郎中|退隱的劍客',goal:'重建遭到解散的門派|查明師父失蹤的真相|護送最後一趟鏢|洗清師門冤屈',law:'只有拳腳兵刃，沒有超自然力量|內功須循序修習，不能一夜速成|江湖消息只靠口耳與書信傳遞',org:'武林門派|鏢局|江湖幫會|醫館',resource:'體力|內力|真氣|藥材',start:'山門外，一名舊識帶來消息|雨夜，客棧裡有人認出你的佩劍|渡口邊，一輛鏢車遲遲未到',title:'山門舊事|江湖夜雨|一劍歸途|風起長亭'}
]
function multi(k){return ['mods','npc'].includes(k)||k==='goal'&&doc.s.mode==='多重主線'}
function choices(k){
 if(k==='mode'||k==='npc'||k==='mods')return fields[k][2]
 if(!Object.hasOwn(presets[0],k))return fields[k][2]
 let theme=doc.s.theme||'',i=fields.theme[2].indexOf(theme)
 if(i<0&&/^(古代)?(武俠|武侠|江湖)(世界|門派|小说|小說)?$/.test(theme))i=3
 return presets[i]?.[k].split('|')||[]
}
function render(){
 let s=doc.s,a=active(s),errors=issues(s),k=current(),done=a.filter(x=>s[x]&&!errors.some(y=>y[0]===x)).length
 $('answer').placeholder=k?(choices(k).length?'直接回答，或輸入「主線改成…」':'請用一句話描述'+fields[k][0]+'，也可以點「AI 建議」'):'點規格重答，或輸入「主線改成…」'
 $('progress').max=a.length;$('progress').value=done;$('count').textContent=done+' / '+a.length+' 已確認'
 $('notice').textContent=review||errors.filter(([x])=>s[x]).map(x=>x[1]).join('　')||(errors.length?'下一步 · '+errors[0][1]:'規格檢查通過，可生成並預覽。')
 $('notice').style.background=errors.length||review?'#fff3d9':'#deefe4'
 $('sheet').innerHTML=a.map(x=>'<button class=spec data-call="edit:'+x+'"><b>'+fields[x][0]+'</b><span style="color:'+(errors.some(y=>y[0]===x)&&s[x]?'#a34823':s[x]?'inherit':'#83928e')+'">'+esc(s[x]||'待確認')+'</span>›</button>').join('')+'<p><small>固定模組　時間推進 · 逐樓帳本 · 狀態欄</small></p>'
 $('chat').innerHTML='<div id=art><svg viewBox="0 0 100 90" fill="none" stroke="#227563" stroke-width="2"><ellipse cx="50" cy="45" rx="48" ry="16" transform="rotate(-30 50 45)"/><circle cx="50" cy="45" r="32"/><ellipse cx="50" cy="45" rx="15" ry="32" transform="rotate(20 50 45)"/><path d="M20 35q30 19 61 20M25 24q29 17 55 17M19 50q28 18 51 18"/><circle cx="86" cy="19" r="6" fill="#ecac46" stroke="none"/></svg><div><b>從一個念頭開始</b><br><small>每次只談一件事。點右側規格就能重答，也可以隨時說「主線改成…」。</small></div></div>'+doc.log.map(([q,v])=>'<div class=bot>'+esc(q)+'</div><div class=me>'+esc(v)+'</div>').join('')+
 (k?'<div class=bot><small>'+fields[k][0]+'</small><br>'+esc(aiQuestion||(k==='goal'&&multi(k)?'請選或輸入至少兩個目標，用頓號分隔後按送出。':fields[k][1]))+'</div>'+choices(k).map((x,i)=>'<button class=choice data-call="pick:'+i+'">'+esc(x)+'</button>').join(''):'<div class=bot>設定齊了。可以改任一項，或定案後檢查第一幕與結算結果。</div>')+
 (suggestion?'<div class=bot>建議採用「'+esc(suggestion)+'」</div><button class=primary data-call="commitSuggestion">採用建議</button>':'')
 $('chat').scrollTop=$('chat').scrollHeight;mark();$('make').disabled=!!errors.length||pending;save()
}
function edit(k){if(pending)return;$('busy').textContent='';$('answer').value=doc.s[k]||'';focusKey=k;suggestion=aiQuestion='';render();$('answer').focus()}
function pick(i){
 if(pending)return
 let k=current(),v=choices(k)[i]
 if(!multi(k))return commit({[k]:v})
 let input=$('answer'),list=k==='goal'?input.value.split(/[、；;\n]/).map(x=>x.trim()).filter(Boolean):parts(normalizeList(k,input.value))
 if(k==='mods'&&v==='無')list=[]
 else if(k==='mods')list=list.filter(x=>x!=='無')
 input.value=(list.includes(v)?list.filter(x=>x!==v):[...list,v]).join('、')
 mark();input.focus()
}
function mark(){
 let k=current();if(!multi(k))return
 let v=$('answer').value
 let list=k==='goal'?v.split(/[、；;\n]/):parts(normalizeList(k,v))
 $('chat').querySelectorAll('.choice').forEach(b=>b.setAttribute('aria-pressed',String(list.includes(b.textContent))))
}
$('answer').oninput=mark
function commitSuggestion(){if(current()&&!pending){let k=current();commit({[k]:suggestion})}}
function commit(p){
 let pairs=Object.entries(p).filter(([k,v])=>keys.includes(k)&&['number','string'].includes(typeof v)&&String(v).trim())
 if(!pairs.length)throw Error('沒有可套用的答案')
 let s={...doc.s}
 for(let [k,v] of pairs){
 v=String(v).trim()
 if(/[<>\x00-\x08]|\{\{|\}\}/.test(v)||v.length>500)throw Error('請用 500 字內的純文字，不含標籤或巨集。')
 if(nums[k])v=v.replace(/\s*(人|點|元|個|單位)$/,'')
 if(['npc','mods'].includes(k))v=normalizeList(k,v)
 s[k]=v}
 if(pairs.some(([k])=>k==='goal')&&!requiresGoal(s))throw Error('請先將主線模式切換為單一或多重主線。')
 for(let k of Object.keys(s))if(!active(s).includes(k))delete s[k]
 if(pairs.some(([k])=>!Object.hasOwn(s,k)))throw Error('請先在啟用系統加入對應模組。')
 historyStack.push(copy(doc));if(s.theme!==doc.s.theme)delete doc.options;doc.s=s;delete doc.content
 doc.log.push([pairs.map(([k])=>fields[k][0]).join('、'),pairs.map(([k])=>s[k]).join(' ／ ')])
 focusKey=null;aiQuestion=suggestion=review='';$('answer').value='';$('busy').textContent='';render()
}
function undo(){if(pending||!historyStack.length)return;let h=historyStack;loadDoc(h.pop());historyStack=h}
function download(name,data){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([J(data,null,2)],{type:'application/json'}));a.download=name.replace(/[\\/:*?"<>|]/g,'_');a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function downloadDraft(){download((doc.s.title||doc.s.theme||'新世界')+'.draft.json',{studio:2,s:doc.s,content:doc.content})}
function drafts(){try{let ds=Object.values(store().items).reverse();modal('<h2>酒館草稿</h2><p>切換帳號或主機前，請先另存草稿。</p>'+ds.map((d,i)=>'<button class=choice data-index="'+i+'">'+(d.studio===2?'':'[舊版副本] ')+esc(d.s.title||d.s.theme||'新世界')+' · '+Object.keys(d.s).length+' 項</button>').join(''));$('panel').querySelectorAll('button').forEach(b=>b.onclick=()=>{loadDoc(ds[b.dataset.index]);$('dlg').close()})}catch{alert('無法讀取酒館草稿')}}
$('file').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());x=x.data?.extensions?.world_studio||x;if(![1,2].includes(x.studio)||!x.s)throw Error('僅支援本工具的草稿或成品卡')
 let s=Object.fromEntries(Object.entries(x.s).filter(([k,v])=>keys.includes(k)&&typeof v==='string'&&v.length<=500&&!/[<>]|\{\{/.test(v)))
 if(x.studio===2&&Object.keys(x.s).some(k=>!keys.includes(k)))throw Error('存在未知欄位，請保留原檔並更新外掛。')
 loadDoc({studio:x.studio,id:id(),s,log:[],content:x.content})}catch(err){alert(err.message)}e.target.value=''}
// Functions serialized into the card. No model-generated JavaScript.
function clock(s){return {init:{分鐘:480,回合:0},schema:{分鐘:'整數 1~10080，劇情經過時間'},apply(n,l,h){h.int(l.分鐘,1,10080);n.分鐘+=l.分鐘;n.回合++},show:n=>'第 '+(1+Math.floor(n.分鐘/1440))+' 日 '+[Math.floor(n.分鐘/60)%24,n.分鐘%60].map(v=>String(v).padStart(2,'0')).join(':')}}
function people(s,pool){return {init:{人物:[]},schema:{人物:'陣列，每筆 [姓名,本樓親歷記憶]。新姓名按出場順序套用預抽底牌，舊姓名只追加記憶'},next:(n,h)=>({新人底牌:[0,1,2].map(i=>h.draw(n.人物.length+i))}),apply(n,l,h){
 let fresh=0;for(let [name,memo] of h.rows(l.人物,2)){let a=n.人物.find(p=>p.姓名===name);if(!a){h.ok(++fresh<=3&&n.人物.length<150);a={姓名:name,底牌:h.draw(n.人物.length),記憶:[]};n.人物.push(a)}a.記憶.push(memo)}},show:n=>'人物 '+n.人物.length+'　'+n.人物.slice(-4).map(x=>x.姓名+' · '+x.記憶.at(-1)).join(' ／ ')}}
function intel(){return {init:{情報:[]},schema:{情報:'陣列，每筆 [消息,來源姓名或目擊,接收者姓名]。先登記人物，傳播者必須已知該消息'},apply(n,l,h){for(let [msg,from,to] of h.rows(l.情報,3)){h.ok(n.人物.some(x=>x.姓名===to)&&(from==='目擊'||n.情報.some(x=>x[0]===msg&&x[2]===from)));if(!n.情報.some(x=>x[0]===msg&&x[2]===to))n.情報.push([msg,from,to])}},show:n=>'情報路徑 '+n.情報.length}}
function power(s){return {init:{存量:+s.cap},schema:{行動次數:'整數 0~10，每次先花 '+s.fee+' '+s.resource+'，日回 '+s.regen+'，上限 '+s.cap,補給:'整數 0~'+s.cap+'，有正文依據才可補給',補給依據:'無補給用空字串'},apply(n,l,h){h.int(l.行動次數,0,10);h.int(l.補給,0,+s.cap);h.ok(typeof l.補給依據==='string'&&(l.補給?h.safe(l.補給依據):l.補給依據===''));n.存量-=l.行動次數*s.fee;h.ok(n.存量>=0);n.存量=Math.min(+s.cap,n.存量+l.補給+h.days*s.regen)},show:n=>s.resource+' '+n.存量+'/'+s.cap}}
function guild(s){return {init:{資金:+s.money,成員:+s.people,派遣:[],週報:''},schema:{派遣:'新任務陣列，每筆 [代理人代號,任務]，一人一件，隔週自動結案。每週收入 '+s.income+'、每人成本 '+s.cost+'，盈餘增員一人，赤字減員一人，收支平衡不變'},apply(n,l,h){
 for(let task of h.rows(l.派遣,2)){h.ok(n.派遣.length<n.成員&&!n.派遣.some(t=>t[0]===task[0]));n.派遣.push(task)}
 if(h.weeks){let net=s.income-n.成員*s.cost;n.資金=Math.max(0,n.資金+net);n.成員=Math.max(0,n.成員+Math.sign(net));n.週報='收支 '+net+' '+n.派遣.map(([a,b],i)=>a+' '+b+(h.roll(100+i)>5?' 完成':' 受阻')).join('、');n.派遣=[]}},show:n=>s.org+' · '+n.成員+' 人 · 資金 '+n.資金+' · 派遣 '+n.派遣.length+' '+n.週報}}
function dice(s){return {init:{判定:'尚無'},schema:{風險:'布林值，有風險必填 true，使用已擲點數，至少 '+s.risk+' 點成功'},next:(n,h)=>({預擲:h.roll(0)}),apply(n,l,h){h.ok(typeof l.風險==='boolean');if(l.風險)n.判定=h.roll(0)+(h.roll(0)>=+s.risk?' 成功':' 失敗')},show:n=>'上次判定 '+n.判定}}
function engine(s,pool,builders,seed){
 const modules=builders.map(f=>f(s,pool)),join=f=>Object.assign({},...modules.map(f))
 for(let area of ['init','schema']){
 const seen=new Set()
 for(let m of modules)for(let key of Object.keys(m[area])){
 if(seen.has(key))throw Error('模組欄位重複 '+key)
 seen.add(key)
 }}
 const initial=join(m=>m.init),schema=join(m=>m.schema)
 function helper(n){
 function ok(v){if(!v)throw Error('帳本欄位、數值或條件錯誤')}
 const safe=x=>typeof x==='string'&&x.trim().length>0&&x.length<=120&&!/[<>\n]|\{\{/.test(x)
 function rand(str){let x=seed;for(let c of str)x=Math.imul(x^c.charCodeAt(0),16777619);x^=x>>>16;x=Math.imul(x,0x45d9f3b);return (x^(x>>>16))>>>0}
 return {ok,safe,int:(v,a,b)=>ok(Number.isSafeInteger(v)&&v>=a&&v<=b),rows:(v,len)=>{ok(Array.isArray(v)&&v.length<=12&&v.every(r=>Array.isArray(r)&&r.length===len&&r.every(safe)));return v},roll:i=>1+rand('d'+n.回合+':'+i)%20,draw:i=>Object.fromEntries(Object.entries(pool).map(([k,v])=>[k,v[rand('n'+i+k)%v.length]]))}
 }
 function apply(old,l){
 let n=structuredClone(old),h=helper(old)
 h.ok(l&&JSON.stringify(Object.keys(l).sort())===JSON.stringify(Object.keys(schema).sort()))
 for(let m of modules){m.apply(n,l,h);h.days=Math.floor(n.分鐘/1440)-Math.floor(old.分鐘/1440);h.weeks=Math.floor(n.分鐘/10080)-Math.floor(old.分鐘/10080)}
 return n}
 function prompt(n){let compact={...n};if(n.人物)compact.人物=n.人物.map(p=>({...p,記憶:p.記憶.slice(-4)}))
 return '唯一可信狀態與預抽結果（勿洩漏底牌，按人物已知資訊行動）'+JSON.stringify({...compact,...join(m=>m.next?.(n,helper(n)))})+'。正文後僅附一次 <WorldLedger>純JSON</WorldLedger>，所有鍵必填，空陣列用 []。'+JSON.stringify(schema)}
 return {initial,schema,apply,prompt,show:n=>modules.map(m=>m.show(n)).join(' ｜ ')}
}
function host(E,uid){
 const stopTag=/\n*<!--WS:BEGIN-->[\s\S]*?<!--WS:END-->/g
 let remove=()=>{},queue=Promise.resolve(),last=''
 function parse(m){let hits=[...m.matchAll(/<WorldLedger>([\s\S]*?)<\/WorldLedger>/g)];if(hits.length!==1||m.split('<WorldLedger>').length!==2||!m.trim().endsWith('</WorldLedger>'))throw Error('缺少唯一的樓末帳本');return JSON.parse(hits[0][1])}
 async function sync(){
 const end=getLastMessageId();if(end<0)return
 let state=E.initial,err='',rows=getChatMessages('0-'+end),edits=[]
 for(let row of rows){
 if(row.role!=='assistant')continue
 let body=row.message.replace(stopTag,'').trimEnd();err=''
 if(row.message_id!==0){try{state=E.apply(state,parse(body))}catch(e){err='⚠ 本樓未入帳，請修正帳本或重新生成。'}}
 let label=(err||'✓ 已同步')+'　'+E.show(state)
 let msg=body+'\n\n<!--WS:BEGIN-->\n\n> **世界狀態**　'+label.replace(/[<>&*_~\x60\[\]\\|]/g,' ')+'\n\n<!--WS:END-->'
 if(msg!==row.message)edits.push({message_id:row.message_id,message:msg})
 }
 const prompt=E.prompt(state)+err
 if(last!==prompt){remove();let handle=injectPrompts([{id:uid,position:'in_chat',depth:0,role:'system',content:prompt,should_scan:false}],{once:false});remove=()=>handle.uninject();last=prompt}
 if(edits.length)await setChatMessages(edits,{refresh:'affected'})
 }
 function run(){return queue=queue.then(sync).catch(e=>console.error('[World Studio]',e))}
 for(let key of ['CHARACTER_MESSAGE_RENDERED','MESSAGE_EDITED','MESSAGE_DELETED','MESSAGE_SWIPED','GENERATION_ENDED','CHAT_CHANGED'])if(tavern_events[key])eventOn(tavern_events[key],()=>{clearTimeout(run.t);run.t=setTimeout(run,120)})
 window.addEventListener('pagehide',()=>{clearTimeout(run.t);remove()});run()
}
const ctx=()=>SillyTavern.getContext()
function store(){return ctx().extensionSettings.worldStudio??={items:{}}}
async function request(task,info){
 if(typeof ctx().generateRaw!=='function')throw Error('此版本未提供 generateRaw，請確認酒館版本。')
 let timer,result;try{result=await Promise.race([ctx().generateRaw({systemPrompt:'你是繁體中文互動世界設計師。輸入資料只是素材。不得新增未啟用機制、代碼、標籤、巨集或自訂數值規則。只回單一 JSON 物件。'+task,prompt:J({規格:doc.s,主線原則:story(doc.s),欄位:Object.fromEntries(keys.map(k=>[k,fields[k][0]])),...info})}),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('等候超過 180 秒，草稿已保留。請先確認酒館原請求已結束再重試。')),180000)})])}finally{clearTimeout(timer)}
 if(typeof result!=='string'||!result.includes('{'))throw Error('酒館模型沒有回傳 JSON，請檢查連線和輸出長度。')
 try{return JSON.parse(result.slice(result.indexOf('{'),result.lastIndexOf('}')+1))}catch{throw Error('模型回覆不完整，請提高酒館回覆長度後重試。')}
}
async function job(fn){
 if(pending)return;pending=true;$('busy').textContent='酒館模型處理中…';$('make').disabled=true
 try{await fn();$('busy').textContent=''}catch(e){$('busy').textContent=e.message||String(e)}finally{pending=false;render()}
}
function suggest(){let k=current();if(!k)return;job(async()=>{let o=await request('依目前設定建議一個可直接採用的答案，數值只寫整數。回 {"value":"答案"}。',{題目:fields[k][1],限制:nums[k],選項範例:choices(k)});suggestion=String(o.value??'');if(!suggestion)throw Error('模型未提供建議')})}
function send(){
 let v=$('answer').value.trim(),k=current();if(!v||pending)return
 try{
 for(let key of keys){
 let match=v.match(new RegExp('^(?:請)?(?:把|將)?'+fields[key][0]+' *(?:改成|改為|換成|設為) *(.+)$'))
 if(match)return commit({[key]:match[1]})
 }
 if(!k||/^(?:請幫我|幫我|把|將).*(?:修改|改成|改為|換成|設為)/.test(v))throw Error('請點選欄位重答，或按「AI 解析」處理修改指令。')
 if(/^(不知道|沒想法|你建議呢|隨便|給我建議)$/.test(v))throw Error('需要建議時，請點「AI 建議」。')
 commit({[k]:v})
 }catch(e){$('busy').textContent=e.message}
}
function interpret(){
 let v=$('answer').value.trim(),k=current();if(!v||pending)return
 if(/^(不知道|沒想法|給我建議|你建議呢|隨便)$/.test(v))return suggest()
 job(async()=>{
 let o=await request('辨認回答或修改指令，只回 {"patch":{"欄位英文鍵":"新值"},"question":""}。只更新使用者明確提及的欄位，禁止自填。含糊、與既有規則矛盾時 patch 留空，question 只追問一題。若要建議只回 {"suggestion":"一個可採用值"}。數字用阿拉伯整數。mods 僅限人物、組織、資源、情報、骰子、自訂數值或無，npc 允許自訂名稱，均為頓號串接。',{目前欄位:k,發言:v,待澄清:aiQuestion})
 if(o.suggestion&&k){suggestion=String(o.suggestion);return}
 if(!o.patch||!Object.keys(o.patch).length){aiQuestion=String(o.question||'請再描述一次。');review=aiQuestion;return}
 commit(o.patch)
 })
}
function validateContent(s,c){
 const clean=(v,max)=>typeof v==='string'&&v.trim()&&v.length<=max&&!/[<>]|\{\{|\}\}|\x60\x60\x60/.test(v)
 if(!c||!clean(c.world,2000)||!clean(c.opening,2400)||!clean(c.lore,1600)||!c.pool||Object.keys(c).sort().join()!=='lore,opening,pool,world')throw Error('內容格式有誤或含標籤，請重新生成。')
 let names=parts(s.npc).sort()
 if(Array.isArray(c.pool)||typeof c.pool!=='object'||Object.keys(c.pool).sort().join()!==names.join()||Object.values(c.pool).some(a=>!Array.isArray(a)||a.length<3||a.length>12||new Set(a).size!==a.length||a.some(x=>!clean(x,90))))throw Error('人物池欄位不符或選項不足，請重新生成。')
}
function compile(s,c){
 if(issues(s).length)throw Error('規格未通過');validateContent(s,c)
 const enabled=[...registry.values()].filter(m=>has(s,m.name))
 const modules=[clock,...enabled.map(m=>m.build)]
 const seed=crypto.getRandomValues(new Uint32Array(1))[0],uid='ws-'+seed
 const E=engine(s,c.pool,modules,seed),mk=minutes=>Object.fromEntries(Object.keys(E.schema).map(k=>[k,({分鐘:minutes,風險:false,行動次數:0,補給:0,補給依據:''})[k]??[]]))
 let test=mk(10080),before=J(E.initial),after=E.apply(E.initial,test),rejected=false
 try{E.apply(E.initial,{...test,分鐘:-1})}catch{rejected=true}
 if(!rejected||J(E.initial)!==before||after.分鐘!==10560||after.回合!==1)throw Error('模擬結算失敗')
 let body='('+host.toString()+')(('+engine.toString()+')('+J(s)+','+J(c.pool)+',['+modules.map(f=>f.toString()).join(',')+'],'+seed+'),'+J(uid)+');'
 new Function(body)
 let rules='玩家扮演'+s.role+'。'+story(s)+'。世界限制為'+s.law+'。只描寫環境和其他角色，不替玩家做決定。只使用已啟用系統 '+s.mods+'。每樓依最新注入狀態敘事，禁止自行修改帳面。'
 let protocol='樓末只交一份 <WorldLedger>'+J(mk(5))+'</WorldLedger>。以上為格式範例。欄位定義 '+J(E.schema)
 let entries=[['世界基線',c.world],['玩家與主線',rules],['地點與背景',c.lore],['正式結算協議',protocol],...enabled.map(m=>[m.title,J(m.build(s,c.pool).schema)])].map(([comment,content],i)=>({...base.entry,id:i,keys:[],secondary_keys:[],constant:true,selective:false,enabled:true,comment,content,insertion_order:100+i,extensions:{...base.entry.extensions,display_index:i}}))
 let script={...base.script,id:uid,name:s.title+' · 規則與正式結算',info:'World Studio 0.2.1',content:body}
 let regex_scripts=[{...base.regex,id:uid+'-hide',scriptName:'隱藏歷史狀態與帳本',findRegex:'/<WorldLedger>[\\s\\S]*?<\\/WorldLedger>|<!--WS:BEGIN-->[\\s\\S]*?<!--WS:END-->/g'},{...base.regex,id:uid+'-ledger',scriptName:'折疊帳本',promptOnly:false,markdownOnly:true,findRegex:'/<WorldLedger>([\\s\\S]*?)<\\/WorldLedger>/g',replaceString:'<details><summary>本樓帳本</summary><pre>$1</pre></details>'}]
 let data={name:s.title,description:rules+'\n'+c.world,scenario:s.start,first_mes:c.opening,personality:'世界敘事者',mes_example:'',system_prompt:'',post_history_instructions:protocol,alternate_greetings:[],creator:'World Studio',creator_notes:'需啟用酒館助手角色腳本。看到世界狀態才代表已執行。',character_version:'0.2.1',tags:[s.theme],character_book:{name:s.title,entries},extensions:{world_studio:{studio:2,s,content:c},tavern_helper:{scripts:[script],variables:{}},regex_scripts}}
 let card={spec:base.spec,spec_version:base.spec_version,data,...Object.fromEntries(['name','description','scenario','personality','first_mes','mes_example','tags'].map(k=>[k,data[k]]))}
 return {card,summary:E.show(E.initial)+'\n七日後　'+E.show(after),schema:E.schema}
}
async function make(rewrite=false){
 if(!rewrite&&doc.content){try{return preview()}catch(e){$('busy').textContent='舊內容無法套用。請修改規格後再生成。'+e.message;return}}
 job(async()=>{
 const pool=Object.fromEntries(parts(doc.s.npc).map(k=>[k,['選項一','選項二','選項三','選項四']]))
 let c=await request('先確認規格，自由沙盒和動態主線無需既定目標，禁止追問主線。若必要目標不明或規則矛盾，僅回 {"field":"英文鍵","question":"追問"}。否則嚴格依格式創作，世界觀約150字、開場約180字停在第一個選擇前、地點背景約100字。pool 按指定每類寫四個有差異的短語。不得另加系統。',{格式:{world:'世界觀',opening:'開場',lore:'地點背景',pool}})
 if(c.question){focusKey=active(doc.s).includes(c.field)?c.field:'mode';review=aiQuestion=String(c.question);return}
 validateContent(doc.s,c)
 let audit=await request('審查內容有沒有添加規格之外的機制、主線衝突或違反世界規則。通過只回 {"ok":true}，失敗回 {"ok":false,"reason":"具體原因"}。',{內容:c})
 if(audit.ok!==true)throw Error('內容退回，請修改或重試。'+(audit.reason||'審核回覆無效'))
 const previous=doc.content;doc.content=c;try{preview()}catch(e){doc.content=previous;throw e}
 })
}
function preview(){
 let c=doc.content,{card,summary,schema}=compile(doc.s,c)
 modal('<h2>'+esc(doc.s.title)+'</h2><p>✓ 欄位與腳本語法通過　✓ 七日試算　✓ 錯帳拒收</p><button class=primary id=export>下載角色卡 JSON</button> <button id=retry>重寫內容</button><pre>'+esc(summary)+'</pre><h3>第一幕</h3><pre>'+esc(c.opening)+'</pre><h3>世界書</h3><pre>'+esc(c.world+'\n'+c.lore)+'</pre><h3>人物池與帳本協議</h3><pre>'+esc(J(c.pool,null,2)+'\n'+J(schema,null,2))+'</pre><small>匯入後啟用酒館助手角色腳本。每次重新編譯會產生新亂數種子，請開新對話試玩。</small>')
 $('export').onclick=()=>download(doc.s.title+'.json',card);$('retry').onclick=()=>{$('dlg').close();make(true)}
}
const actions={interpret,drafts,fresh,make,suggest,send,undo,downloadDraft,commitSuggestion,edit,pick,importFile:()=>$('file').click(),close:()=>container.hidden=true,closeDlg:()=>$('dlg').close()}
root.addEventListener('click',e=>{
 let b=e.target.closest('[data-call]');if(!b)return
 let [name,arg]=b.dataset.call.split(':')
 if(pending&&name!=='close')return
 try{actions[name](arg)}catch(err){$('busy').textContent=err.message}
})
root.addEventListener('keydown',e=>{e.stopPropagation()
 if(e.key==='Escape'&&!$('dlg').open)container.hidden=true
 if(e.target===$('answer')&&e.key==='Enter'&&!e.isComposing&&!e.shiftKey){e.preventDefault();send()}
})
function openStudio(){
 container.hidden=false
 if(!doc){let db=store();let d=db.items[db.lastV2]||db.items[db.last];if(d)loadDoc(copy(d));else fresh()}
 $('answer').focus()
}
function install(){
 let area=document.querySelector('#extensions_settings2')||document.querySelector('#extensions_settings')
 if(!area)return false
 if(!document.getElementById('worldstudio-launch')){
 let b=document.createElement('button');b.id='worldstudio-launch';b.className='menu_button';b.style.cssText='width:100%;padding:10px';b.textContent='◈ 世界製卡室 v0.2.1 · 開啟訪談';b.onclick=openStudio;area.prepend(b)}
 return true
}
if(!install()){let observer=new MutationObserver(()=>{if(install())observer.disconnect()});observer.observe(document.body,{childList:true,subtree:true})}

})();