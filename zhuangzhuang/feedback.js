// Describe observable results. Do not infer attention, effort or feelings from
// a click. Recorded tries and hints distinguish independent and assisted work.
const Feedback=(()=>{
  const phrases={
    correct:['找对啦！','就是这个，选对啦！','答案对上啦！'],
    match:['图片和词配上啦！','这一对找到彼此啦！','配对正确，它们是一对！'],
    order:['你把顺序排好啦！','一个接一个，顺序对啦！','这些步骤接起来啦！'],
    story:['你把故事排清楚啦！','故事连起来啦！','从头到尾，故事排好啦！'],
    math:['数量对上啦！','分得正好！','每一份都放对啦！'],
    robot:['你带着小车到终点啦！','这条路走通啦！','小车到站啦！'],
    retry:['这次对上啦！','再试一次，你找到答案啦！','这次找到啦，可以接着探索！'],
    assisted:['跟着提示，你找到答案啦！','提示帮上忙啦！','看过提示，这次对上啦！'],
    wrong:['这次还没对上。','再找找，我们来看看线索。','可以再试试，先看这里。'],
    support:['我们一步一步来。','可以慢慢试，我们先看一步。','一起找找线索吧。'],
    finish:['这一轮探索收好啦！','今天又多了一段探索！','这一站的发现收好啦！'],
    create:['你的作品收好啦！','你的设计保存好啦！','作品留下来啦，可以再来看！'],
    science:['今天的发现收好啦！','实验记录留下来啦！','你的观察收好啦！'],
    observe:['原来会这样！','我们又看到了一个结果！','把这个发现记下来吧！']
  };
  const decks=new Map(),last=new Map();
  function next(key){
    if(!Object.hasOwn(phrases,key)) key='correct';
    if(!decks.get(key)?.length){
      const pool=[...phrases[key]];
      for(let i=pool.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [pool[i],pool[j]]=[pool[j],pool[i]];
      }
      if(pool.at(-1)===last.get(key)) [pool[0],pool[pool.length-1]]=[pool.at(-1),pool[0]];
      decks.set(key,pool);
    }
    const text=decks.get(key).pop();last.set(key,text);return text;
  }
  const pack=lines=>({lines:lines.filter(Boolean),text:lines.filter(Boolean).join(' ')});
  function answer({ok,row,hinted=false,kind='correct',detail=[],cue=[],hasHint=false}){
    if(ok){
      const key=hinted||row?.hinted?'assisted':row?.tries>1?'retry':kind;
      return pack([next(key),...detail]);
    }
    // A concrete quantity or route correction already tells the child what
    // happened. Keep it, and add support when this attempt is still difficult.
    const repeated=(row?.tries||1)>1;
    const lead=next(repeated?'support':'wrong');
    const help=hasHint&&repeated&&!hinted&&!row?.hinted?'也可以点小灯泡，一起找线索。':'';
    return pack([lead,...cue,help]);
  }
  function finish(subject){return next(subject==='create'?'create':subject==='science'?'science':'finish');}
  // onend advances normally. This generous fallback only handles browsers
  // that never finish speech, and leaves room for bilingual feedback.
  function speechWait(lines){
    const text=lines.join(' '),chinese=(text.match(/[\u4e00-\u9fff]/g)||[]).length;
    const words=(text.match(/[a-z0-9]+/gi)||[]).length;
    return Math.max(4500,chinese*550+words*850+2000);
  }
  return {answer,finish,next,speechWait};
})();
