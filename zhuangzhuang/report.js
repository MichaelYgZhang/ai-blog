const percent=rows=>rows.length?Math.round(rows.filter(Progress.independent).length*100/rows.length):null;
const rate=rows=>rows.length?percent(rows)+'%':'—';
const timestamp=at=>new Date(at).toLocaleString('zh-CN',{hour12:false});
function report(scope=String(grade)){
  const saved=Progress.rounds(), views=allViews();
  const rounds=scope==='all'?saved:saved.filter(r=>r.grade===Number(scope));
  const previous=new Map();
  const finished=r=>r.answers.length===r.total&&(!(r.trail||r.deck||r.story)||r.answers.every(a=>a.ok||a.fixed));
  const history=Progress.history(rounds);
  const rows=vocabulary.map(w=>{
    const answers=history.get(w.key)||[];
    return {...w,answers,status:Progress.status(answers),viewed:views[w.key]};
  });
  const statuses=['待复习','练习中','已掌握','未抽检'];
  rows.sort((a,b)=>statuses.indexOf(a.status)-statuses.indexOf(b.status));
  const names=subjects;
  app.innerHTML=header('家长报表',location.hash==='#report/home'?'home':'subjects','<button class="pill" id="export">导出备份</button>')+
  Backup.panel()+`<section class="paper">
    <div class="bar"><h2>学习概览</h2><select id="subject" aria-label="学科"><option value="">全部学科</option>
      ${Object.entries(names).map(([s,name])=>`<option value="${s}">${name}</option>`).join('')}</select></div>
    <label class="grade-filter">统计阶段 <select id="scope"><option value="all">全部阶段</option>${grades.map((g,i)=>`<option value="${i}" ${String(i)===scope?'selected':''}>${g}</option>`).join('')}</select></label>
    <p>默认按当前阶段计算掌握程度，点读次数跨阶段累计。选“全部阶段”可看完整历史。</p>
    <div id="summary"></div><div id="storyReport"></div><div id="trailReport"></div>
    <p>正确率只统计首次独立答对。使用答案提示也能过关，记作需巩固。重试成功保留原成绩，未答的题不计入正确率。本机文件随浏览器站点数据一起清除，建议连接私库。</p>
    <div class="actions"><a class="primary" href="#sample">🎧 英语抽检</a><a class="pill" href="#review">🌱 到期复习</a></div>
  </section>
  ${fieldReport(scope)}
  <section id="words" class="paper"><h2>词汇掌握情况</h2>
    <p>按练习方式分别统计。每种已练方式都连续 3 次首次独立答对、跨至少 2 天才算掌握。某一方式最近答错或用过提示，需复习该方式。早期记录无法区分提示。有新方式的记录后，旧成绩仅供回顾。</p>
    <div class="filters">
      <select id="topic" aria-label="词汇分类"></select>
      <select id="status" aria-label="掌握程度"><option value="">全部程度</option>${statuses.map(s=>`<option>${s}</option>`).join('')}<option>仅点读</option></select>
      <input type="search" id="search" placeholder="搜索英文或中文" aria-label="搜索词汇">
    </div>
    <div id="wordSummary"></div><div id="table"></div><div class="actions"><button id="moreRows" class="pill">查看更多</button></div>
  </section>
  <section class="paper"><h2>历次记录</h2><p>展开可看逐题结果和当时的掌握情况。分数变化只比较同学科、阶段、主题和模式的完整练习。</p><div id="sessions"></div>
    <div class="actions"><button class="pill" id="older">更早记录</button></div></section>
  <details class="paper"><summary>最近点读 · ${Object.keys(views).length} 项</summary>
    ${Object.values(views).sort((a,b)=>b.at-a.at).map(v=>`<p>${v.at?Progress.date(v.at):'历史'} · ${escapeText(v.label)} · ${v.count} 次</p>`).join('')}</details>`;
  Backup.bind();
  $('scope').onchange=e=>report(e.target.value);
  let limit=12, sessionLimit=10;
  function renderWords(){
    const subject=$('subject').value,topic=$('topic').value,status=$('status').value;
    const selected=rows.filter(w=>(!subject||w.subject===subject)&&(!topic||topics[topic].words.includes(byKey.get(w.key))));
    const tested=selected.filter(w=>w.answers.length);
    const mastered=selected.filter(w=>w.status==='已掌握').length;
    const pending=selected.filter(w=>w.status==='待复习');
    const search=$('search').value.trim().toLowerCase();
    const filtered=selected.filter(w=>(!status||w.status===status||(status==='仅点读'&&w.viewed&&!w.answers.length))
      && w.label.toLowerCase().includes(search));
    $('wordSummary').innerHTML=`<div class="metrics"><b>抽检覆盖 ${tested.length} / ${selected.length}</b><b>已掌握 ${mastered}</b>
      <b>练习中 ${tested.length-mastered-pending.length}</b><b>待复习 ${pending.length}</b></div>
      <p>${pending.length?'建议复习：'+pending.slice(0,5).map(w=>w.e).join('、'):tested.length?'目前没有待复习的错词。':'还没有抽检记录。'} 共找到 ${filtered.length} 项。</p>`;
    $('table').innerHTML=filtered.slice(0,limit).map(w=>`<details><summary><strong>${escapeText(w.label)}</strong>
      <span class="state s${statuses.indexOf(w.status)}">${w.viewed&&!w.answers.length?'仅点读':w.status}</span>
      <span>${w.answers.filter(Progress.independent).length}/${w.answers.length} · ${rate(w.answers)}</span></summary>
      <p>${topics[w.topic].label} · 点读 ${w.viewed?.count||0} 次</p>
      ${Array.from(Progress.bySkill(w.answers),([skill,items])=>`<p><b>${escapeText(skill)}</b> · ${Progress.skillStatus(items)} · 独立 ${rate(items)}</p>`).join('')}
      ${w.answers.slice().reverse().map(a=>`<p>${timestamp(a.at)} · ${describe(a)}</p>`).join('')}
      <a href="#cards/${topic||w.topic}/${topics[topic||w.topic].words.indexOf(byKey.get(w.key))}">回到词卡 →</a></details>`).join('');
    $('moreRows').hidden=filtered.length<=limit;
  }
  function describe(a){
    const prefix=(a.skill?escapeText(a.skill)+' · ':'')+(a.hinted?'💡 用过提示 · ':'');
    if(a.ok&&a.hinted) return prefix+'提示后答对';
    return prefix+(a.ok?'✅ 首次答对':'🔸 首选 '+escapeText(a.selected)+(a.fixed?'，第 '+a.tries+' 次答对':'，未订正'));
  }
  function render(){
    const subject=$('subject').value;
    const list=rounds.filter(r=>!subject||r.subject===subject);
    const completed=list.filter(finished);
    const answers=list.flatMap(r=>r.answers);
    $('summary').innerHTML=`<div class="metrics"><b>完成 ${completed.length} 轮</b><b>已答 ${answers.length} 题</b><b>首次独立正确率 ${rate(answers)}</b><b>订正 ${answers.filter(a=>a.fixed).length} 题</b></div>
      <h3>最近 7 天 · 首次独立正确率</h3><div class="trend">${Array.from({length:7},(_,i)=>{
        const d=new Date();d.setDate(d.getDate()+i-6);
        const items=answers.filter(a=>Progress.date(a.at)===Progress.date(d));
        return `<div><strong>${rate(items)}</strong><div class="track"><i style="height:${percent(items)||0}%"></i></div>${d.getMonth()+1}/${d.getDate()}<small>${items.length}题</small></div>`;
      }).join('')}</div>`;
    $('storyReport').innerHTML=Adventure.report(scope,rounds,subject);
    $('trailReport').innerHTML=Trail.report(scope,rounds,subject);
    app.querySelectorAll('[data-retry]').forEach(b=>b.onclick=()=>{
      selectGradeIndex(Number(b.dataset.retry));
      location.hash=b.dataset.stop;
    });
    $('words').hidden=['math','robot'].includes(subject);
    $('topic').innerHTML='<option value="">全部词库</option>'+Object.entries(topics)
      .filter(([,t])=>!subject||t.words[0].subject===subject)
      .map(([k,t])=>`<option value="${k}">${t.label}</option>`).join('');
    renderWords();
    previous.clear();
    // Reconstruct each snapshot from the saved attempts in one pass.
    const past=new Map();
    const counts={en:{tested:0,mastered:0,pending:0},zh:{tested:0,mastered:0,pending:0}};
    const entries=list.map(r=>{
      const full=finished(r);
      const group=[r.subject,r.grade,r.title,r.mode].join('/');
      const last=previous.get(group);
      const delta=full&&last?percent(r.answers)-percent(last.answers):null;
      if(full) previous.set(group,r);
      const misses=r.answers.filter(a=>!Progress.independent(a));
      const detail=r.answers.map(a=>{
        const records=past.get(a.key)||[];
        const before=Progress.status(records);
        records.push(a);
        past.set(a.key,records);
        const after=Progress.status(records);
        const tally=counts[r.subject];
        if(tally && byKey.has(a.key)){
          if(records.length===1) tally.tested++;
          tally.mastered+=Number(after==='已掌握')-Number(before==='已掌握');
          tally.pending+=Number(after==='待复习')-Number(before==='待复习');
        }
        return `<p><b>${escapeText(a.label)}</b> · ${describe(a)}${!a.ok?' · 答案 '+escapeText(a.expected):''}
          ${byKey.has(a.key)?' · '+after:''}</p>`;
      }).join('');
      const tally=counts[r.subject];
      const snapshot=tally?`<p>截至本轮，${names[r.subject]}累计测过 ${tally.tested} 项，已掌握 ${tally.mastered} 项，待复习 ${tally.pending} 项。</p>`:'';
      return `<details><summary><strong>${escapeText(r.title)} · ${escapeText(r.mode)}</strong>
        <span>${timestamp(r.start)}</span><b>${full?'':'未完成 · '}${rate(r.answers)}</b></summary>
        <p>${grades[r.grade]} · 已答 ${r.answers.length}/${r.total} · 首次独立答对 ${r.answers.length-misses.length} 题
        ${delta===null?'':' · 较上次 '+(delta>0?'+':'')+delta+' 个百分点'}</p>
        <p>${misses.length?'需巩固：'+misses.map(a=>escapeText(a.label)).join('、'):'已作答的题全部首次答对'}</p>${snapshot}${detail}</details>`;
    }).reverse();
    function showSessions(){
      $('sessions').innerHTML=entries.slice(0,sessionLimit).join('')||'<p>完成一次练习后，这里会自动生成记录。</p>';
      $('older').hidden=sessionLimit>=entries.length;
    }
    $('older').onclick=()=>{sessionLimit+=10;showSessions();};
    showSessions();
  }
  $('subject').onchange=render;
  for(const id of ['search','topic','status']) $(id).oninput=()=>{limit=12;renderWords();};
  $('moreRows').onclick=()=>{limit+=30;renderWords();};
  $('export').onclick=()=>{
    const data={...Progress.snapshot(),exportedAt:new Date(),summaryScope:scope,words:rows.map(({key,label,status,answers})=>({key,label,status,accuracy:rate(answers)}))};
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
    link.download='壮壮成长记录-'+Progress.date(Date.now())+'.json';
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);
  };
  render();
}
