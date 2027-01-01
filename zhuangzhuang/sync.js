// Local JSON is independent of the optional, parent-authorized private backup.
const Backup=(()=>{
  const repo='MichaelYgZhang/learning-records';
  const api='https://api.github.com/repos/'+repo;
  const filename='progress.json';
  let localMessage='正在检查本机文件', remoteMessage='未连接私库', connected=false;
  let queue=Promise.resolve(), timer, retry=0, generation=0, revision=0;
  function status(){
    const message=document.getElementById('syncStatus');
    if(message) message.textContent=localMessage+' · '+remoteMessage;
    for(const id of ['disconnect','syncNow']){
      const el=document.getElementById(id);
      if(el) el.hidden=!connected;
    }
  }
  // Only the authorization lives in this separate database. Never include it in a snapshot.
  async function credential(value){
    const db=await new Promise((resolve,reject)=>{
      const open=indexedDB.open('zz-connection',1);
      open.onupgradeneeded=()=>open.result.createObjectStore('auth');
      open.onsuccess=()=>resolve(open.result);
      open.onerror=()=>reject(open.error);
    });
    try{
      return await new Promise((resolve,reject)=>{
        const tx=db.transaction('auth',value===undefined?'readonly':'readwrite');
        const store=tx.objectStore('auth');
        const request=value===undefined?store.get(repo):value?store.put(value,repo):store.delete(repo);
        tx.oncomplete=()=>resolve(request.result);
        tx.onabort=()=>reject(tx.error);
      });
    }finally{db.close();}
  }
  async function file(){
    try{
      const root=await navigator.storage.getDirectory();
      let handle;
      try{handle=await root.getFileHandle(filename);}
      catch(e){if(e.name!=='NotFoundError') throw e;}
      let previous='';
      if(handle){
        previous=await (await handle.getFile()).text();
        if(previous) Progress.restore(JSON.parse(previous));
      }else handle=await root.getFileHandle(filename,{create:true});
      const json=JSON.stringify(Progress.snapshot());
      if(previous!==json){
        const sink=await handle.createWritable();
        await sink.write(json);
        await sink.close();
      }
      localMessage='本机 progress.json 已保存';
    }catch(e){
      localMessage='本机文件不可用，请导出备份';
    }
    status();
  }
  function save(){
    queue=queue.then(()=>navigator.locks?navigator.locks.request('zz-progress',file):file())
      .catch(()=>{localMessage='写入失败，请导出备份';status();});
    return queue;
  }
  function serialize(data){
    // Keep uploads stable even if two browsers discovered the same records in different orders.
    return JSON.stringify(data,(_,value)=>{
      if(!value||typeof value!=='object'||Array.isArray(value)) return value;
      return Object.fromEntries(Object.keys(value).sort().map(k=>[k,value[k]]));
    });
  }
  function encode(json){
    const bytes=new TextEncoder().encode(json);
    let binary='';
    for(let i=0;i<bytes.length;i+=8192) binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
    return btoa(binary);
  }
  async function transfer(token,epoch){
    async function request(path,body){
      if(epoch!==generation) throw Error('同步已取消');
      const ctrl=new AbortController();
      const deadline=setTimeout(()=>ctrl.abort(),25000);
      try{
        const res=await fetch(api+path,{method:body?'PUT':'GET',redirect:'error',cache:'no-store',
          signal:ctrl.signal,referrerPolicy:'no-referrer',
          headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',
            ...(body?{'Content-Type':'application/json'}:{})},
          body:body?JSON.stringify(body):undefined});
        if(!res.ok) throw Object.assign(Error('GitHub '+res.status),{code:res.status});
        return await res.json();
      }finally{clearTimeout(deadline);}
    }
    const path='/contents/'+filename;
    for(let attempt=0;attempt<3;attempt++){
      const meta=await request('');
      if(meta.id!==1520039474||meta.private!==true||meta.visibility!=='private'||meta.has_pages)
        throw Error('私库验证失败');
      const info=await request(path);
      if(!/^[a-f0-9]{40}$/.test(info.sha)) throw Error('文件版本无效');
      const blob=info.encoding==='base64'?info:await request('/git/blobs/'+info.sha);
      const json=new TextDecoder().decode(Uint8Array.from(atob(blob.content),c=>c.charCodeAt(0)));
      if(epoch!==generation) throw Error('已取消');
      const remote=Progress.validate(JSON.parse(json));
      Progress.restore(remote);
      await save();
      const jsonToWrite=serialize(Progress.validate(Progress.snapshot()));
      if(jsonToWrite===serialize(remote)) return;
      try{
        await request(path,{message:'Sync learning progress',sha:info.sha,content:encode(jsonToWrite)});
        return;
      }catch(e){if(e.code!==409||attempt===2) throw e;}
    }
  }
  let busy=false;
  function schedule(delay=4000){
    clearTimeout(timer);
    if(connected) timer=setTimeout(()=>sync(),delay);
  }
  async function sync(newToken){
    if(busy) return;
    const epoch=generation, start=revision;
    const before=serialize(Progress.snapshot());
    busy=true;
    remoteMessage='正在合并私库记录…';
    status();
    try{
      const token=newToken||await credential();
      if(!token){remoteMessage='未连接私库';return;}
      await transfer(token,epoch);
      if(epoch!==generation) return;
      if(newToken) await credential(newToken);
      if(epoch!==generation) return;
      connected=true;
      retry=0;
      remoteMessage='私库已同步 '+new Date().toLocaleString('zh-CN');
      if(start!==revision) schedule();
      if(before!==serialize(Progress.snapshot())) refreshProgress();
    }catch(e){
      if(epoch!==generation) return;
      remoteMessage=e.code===401||e.code===403||e.code===404?'请检查令牌、仓库和读写权限':
        '同步失败，已保留本机数据。请检查网络、文件和私库权限';
      if(connected) schedule(Math.min(600000,15000*2**Math.min(retry++,6)));
    }finally{
      busy=false;
      status();
    }
  }
  function refreshProgress(){
    if(location.hash==='#report' && !document.querySelector('#connectForm:focus-within')) report(document.getElementById('scope')?.value);
    if(!location.hash || location.hash==='#home') home();
    if(/^#(journal|science|create|daily)(\/|$)/.test(location.hash)) route();
  }
  function changed(){
    revision++;
    save();
    if(connected){remoteMessage='等待上传';status();schedule();}
  }
  async function init(){
    Progress.onChange(changed);
    const before=serialize(Progress.snapshot());
    await save();
    if(before!==serialize(Progress.snapshot())) refreshProgress();
    try{connected=Boolean(await credential());}
    catch{remoteMessage='浏览器不支持保存连接';}
    status();
    if(connected) await sync();
    window.addEventListener('online',()=>schedule(0));
    document.addEventListener('visibilitychange',()=>schedule(document.hidden?0:800));
  }
  function panel(){
    return `<section class="paper backup"><h2>学习记录 · JSON</h2>
      <p id="syncStatus" role="status"></p>
      <div class="actions">
        <button class="pill" id="syncNow" hidden>立即同步</button>
        <button class="pill" id="disconnect" hidden>断开连接</button>
        <label class="pill">合并旧备份<input type="file" id="import" accept=".json,application/json" hidden></label>
      </div>
      <details><summary>连接或更新 GitHub 私库</summary>
        <p>仅在家长自己的设备上连接。创建细粒度令牌，仅选 ${repo}，只给 Contents 读写权限。令牌留在此浏览器，同源脚本也能访问。请勿使用账号密码或共享设备。</p>
        <a href="https://github.com/settings/personal-access-tokens/new?name=Learning+backup&contents=write" target="_blank" rel="noopener noreferrer">创建专用令牌 ↗</a>
        <form id="connectForm" class="actions">
          <input id="access" type="password" autocomplete="off" required pattern="github_pat_.+" aria-label="私库细粒度令牌" placeholder="github_pat_…">
          <button class="primary">连接并自动同步</button>
        </form>
        <p>会合并本机和私库的答题、点读、实践笔记、像素画和家长观察。请先更新所有设备的页面。断开只移除此设备的连接，不删除历史。</p>
      </details></section>`;
  }
  function bind(){
    status();
    document.getElementById('connectForm').onsubmit=async e=>{
      e.preventDefault();
      if(busy) return;
      const input=document.getElementById('access');
      const token=input.value.trim();
      if(!token.startsWith('github_pat_')) return;
      input.value='';
      input.blur();
      await sync(token);
      if(connected && !retry && location.hash==='#report') report(document.getElementById('scope')?.value);
    };
    document.getElementById('syncNow').onclick=()=>sync();
    document.getElementById('disconnect').onclick=async()=>{
      generation++;
      connected=false;
      clearTimeout(timer);
      try{await credential(null);remoteMessage='已断开私库';}
      catch{remoteMessage='移除失败，请在 GitHub 撤销令牌';}
      status();
    };
    document.getElementById('import').onchange=async e=>{
      const source=e.target.files[0];
      if(!source) return;
      try{
        Progress.restore(JSON.parse(await source.text()));
        changed();
        report();
      }catch{document.getElementById('syncStatus').textContent='文件格式无效，请选择乐园导出的 JSON';}
    };
  }
  return {init,panel,bind};
})();
