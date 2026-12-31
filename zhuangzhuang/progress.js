// One record per round. Write immediately on each answer, including unfinished rounds.
const Progress = (() => {
  const prefix = 'zz.round.v1.';
  const memory = new Map();
  let failed = false;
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
      .filter(r=>r?.answers?.length).sort((a,b)=>a.start-b.start);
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
  function view(item) {
    const data=views();
    const last=data[item.key];
    data[item.key] = {label:item.label, first:last?.first||last?.at||Date.now(), at:Date.now(), count:(last?.count||0)+1};
    write('zz.views',data);
  }
  return {read,write,rounds,start,answer,status,date,history,view,views,get failed(){return failed;}};
})();
