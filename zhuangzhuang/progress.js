// One record per round. Write immediately on each answer, including unfinished rounds.
const Progress = (() => {
  const prefix = 'zz.round.v1.';
  const memory = new Map();
  let failed = false;
  let changed=()=>{};
  function onChange(handler){changed=handler;}
  function warn() {
    failed = true;
    document.getElementById('warning').hidden = false;
  }
  function read(key, fallback) {
    if (memory.has(key)) return memory.get(key);
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch { warn(); return fallback; }
  }
  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      memory.delete(key);
    } catch { memory.set(key, value); warn(); }
  }
  function rounds() {
    const keys = new Set(memory.keys());
    try {
      for (let n=0; n<localStorage.length; n++) keys.add(localStorage.key(n));
    } catch { warn(); }
    return [...keys].filter(key => key?.startsWith(prefix)).map(key=>read(key,null))
      .filter(r=>r?.answers?.length).sort((a,b)=>a.start-b.start||a.id.localeCompare(b.id));
  }
  function start(subject, title, mode, total, grade) {
    return {id:prefix+Date.now()+'.'+Math.random().toString(36).slice(2),
      start:Date.now(), subject, title, mode, total, grade, answers:[]};
  }
  function answer(round, item, selected, ok) {
    let row = round.answers.find(a=>a.key===item.key);
    if (!row) {
      row = {key:item.key, label:item.label, expected:item.expected, selected, ok, at:Date.now(), tries:1};
      round.answers.push(row);
    } else if (!row.ok && !row.fixed) {
      row.tries++;
      row.fixed = ok;
    }
    round.updated = Date.now();
    write(round.id, round);
    changed();
  }
  function date(at) { return new Date(at).toLocaleDateString('sv-SE'); }
  function status(rows) {
    if (!rows.length) return '未抽检';
    if (!rows.at(-1).ok) return '待复习';
    const recent = rows.slice(-3);
    if (recent.length===3 && recent.every(a=>a.ok) &&
        date(recent[0].at)!==date(recent[2].at)) return '已掌握';
    return '练习中';
  }
  function history(list) {
    const byKey = new Map();
    for (const round of list) for (const row of round.answers) {
      if (!byKey.has(row.key)) byKey.set(row.key, []);
      byKey.get(row.key).push(row);
    }
    for (const rows of byKey.values()) rows.sort((a,b)=>a.at-b.at);
    return byKey;
  }
  function views() { return read('zz.views', {}); }
  // Per-device counters make merging two offline copies idempotent.
  function counters(v){return v?.counts || (v?{legacy:v.count}:{});}
  function total(counts){return Object.values(counts).reduce((a,b)=>a+b,0);}
  function view(item) {
    const data=allViews();
    const last=data[item.key];
    let device=read('zz.device',null);
    if(!device){
      device='d'+Date.now().toString(36)+Math.random().toString(36).slice(2);
      write('zz.device',device);
    }
    const counts=counters(last);
    counts[device]=(counts[device]||0)+1;
    data[item.key]={label:item.label,first:last?.first||last?.at||Date.now(),at:Date.now(),count:total(counts),counts};
    write('zz.views',data);
    changed();
  }
  function snapshot(){
    return {version:1,rounds:rounds(),views:allViews()};
  }
  function validate(data){
    const invalid=()=>{throw Error('记录格式不匹配，已停止合并');};
    const text=s=>typeof s==='string';
    const time=n=>Number.isSafeInteger(n)&&n>=0;
    if(!data || (data.version!==1 && !(data.exportedAt && !data.version)) ||
       !Array.isArray(data.rounds)||!data.views||typeof data.views!=='object'||Array.isArray(data.views)) invalid();
    for(const r of data.rounds){
      if(!r||!text(r.id)||!r.id.startsWith(prefix)||!time(r.start)||!time(r.updated)||
        !['en','zh','robot','math'].includes(r.subject)||!text(r.title)||!text(r.mode)||
        !time(r.grade)||r.grade>7||!time(r.total)||!Array.isArray(r.answers)||
        !r.answers.length||r.answers.length>r.total) invalid();
      for(const a of r.answers){
        if(!a||!text(a.key)||!text(a.label)||!text(a.selected)||!text(a.expected)||
           typeof a.ok!=='boolean'||!time(a.at)||!time(a.tries)) invalid();
      }
    }
    for(const [key,v] of Object.entries(data.views)){
      if(!key.includes(':')||!v||!text(v.label)||!time(v.at)||!time(v.count)||
        (v.first!==undefined&&!time(v.first))||
        (v.counts && (typeof v.counts!=='object'||Array.isArray(v.counts)||
         !Object.entries(v.counts).every(([k,n])=>/^(legacy|d[a-z0-9]+)$/.test(k)&&time(n))||
         total(v.counts)!==v.count))) invalid();
    }
    return data;
  }
  function merge(a,b){
    const records=new Map(a.rounds.map(r=>[r.id,r]));
    for(const r of validate(b).rounds){
      const old=records.get(r.id);
      if(!old || r.updated>old.updated || (r.updated===old.updated &&
        (r.answers.length>old.answers.length || r.answers.some((v,i)=>v.tries>old.answers[i]?.tries)))) records.set(r.id,r);
    }
    const combined={...a.views};
    for(const [key,v] of Object.entries(b.views)){
      const prev=combined[key];
      if(!prev){combined[key]={...v,first:v.first??v.at,counts:counters(v)};continue;}
      const counts={...counters(prev)};
      for(const [id,n] of Object.entries(counters(v))) counts[id]=Math.max(counts[id]||0,n);
      combined[key]={label:prev.label,first:Math.min(prev.first??prev.at,v.first??v.at),
        at:Math.max(prev.at,v.at),count:total(counts),counts};
    }
    return {version:1,rounds:[...records.values()].sort((x,y)=>x.start-y.start||x.id.localeCompare(y.id)),views:combined};
  }
  function restore(data){
    const local=snapshot();
    const merged=merge(local,data);
    const old=new Map(local.rounds.map(r=>[r.id,r]));
    for(const r of merged.rounds) if(old.get(r.id)!==r) write(r.id,r);
    if(JSON.stringify(merged.views)!==JSON.stringify(local.views)) write('zz.views',merged.views);
    return merged;
  }
  return {read,write,rounds,start,answer,status,date,history,view,views,snapshot,merge,restore,validate,onChange,get failed(){return failed;}};
})();
