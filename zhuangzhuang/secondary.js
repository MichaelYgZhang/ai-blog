// Each row supplies a short case, a worked question and two evidence checks.
// The four columns follow the same reasoning goal through different interests.
const cases=[
 [
  ['A library opened a reading room. Visits rose from 40 to 60 per day. The librarian also introduced a book club.','How many extra visits were recorded per day?','20','60','Visits increased.','Every visitor joined the club.','Two changes happened together.','The room alone explains the increase.'],
  ['A ranger saw 18 deer at dawn and 12 at noon. Some animals returned to the field twice.','How many more sightings occurred at dawn?','6','30','More deer were seen at dawn.','Exactly 30 different deer live there.','The same deer may appear again.','Deer never return.'],
  ['A small bus has 32 seats. After 24 people sit down, a group of ten arrives. Nobody may stand.','How many people in the group will need another bus?','2','8','Eight seats are free.','Ten seats are free.','Seating capacity limits the trip.','Standing is allowed.'],
  ['A loader moves four boxes per trip. Fourteen boxes must reach a building site before noon.','What is the minimum number of trips?','4','3','Two boxes remain after three full trips.','The loader needs fourteen trips.','Even a partial load needs a trip.','Every trip must be full.']
 ],[
  ['Class A returned 18 of 20 library books on time. Class B returned 24 of 30 on time.','Which class had a higher return rate?','A','B','B returned more books on time.','A returned more books on time.','The class totals differ.','A larger count guarantees a higher rate.'],
  ['On island A, 12 of 15 nests hatched eggs. On island B, 20 of 40 did. The habitats also differed.','Which island had a greater proportion of successful nests?','A','B','B had more successful nests.','A had more nests.','Habitat may affect success.','Island size alone explains success.'],
  ['A petrol car used six litres over 100 km. A van used nine litres over 180 km while carrying the same load.','Which used less fuel per kilometre?','The van','The car','The van used five litres per 100 km.','The van used half as much fuel per km.','Distances must be taken into account.','Total fuel alone measures efficiency.'],
  ['A crane moves 24 beams in six hours. A second crane moves 35 in seven hours. The beams are identical.','Which moved more beams per hour?','The second','The first','The first averaged four per hour.','Both averaged six per hour.','Rates allow a fair comparison of output.','Total output is independent of time.']
 ],[
  ['In a reading trial one class used diagrams and read the text twice. A second class read it once without diagrams. The first scored higher.','What should be kept equal to test diagrams?','Number of readings','Diagram use','The first class scored higher.','Diagrams always work.','Repeated reading may have helped.','The scores isolate one cause.'],
  ['A pond camera recorded more frogs after rain. Damp leaves also reflected less light into the camera.','What might improve the estimate of frog activity?','Check visibility independently','Count reflections as frogs','More frogs appeared on camera.','The population doubled.','Detection may have changed.','Cameras always detect all frogs.'],
  ['A team tested narrow tyres on dry roads and wide tyres on wet roads. The second car took longer to stop.','What should the next comparison keep constant?','Road moisture','Tyre width','The second stopping distance was longer.','Width was the only change.','The road surface may influence braking.','Moisture was controlled.'],
  ['Paper bridges held more mass after the class added folds and shortened the span.','How could we isolate the effect of folds?','Use equal spans','Change two things again','The new design carried more mass.','The folds explain everything.','Span is another variable.','Span was constant.']
 ],[
  ['A school claims that every reader prefers audio. In interviews, 21 out of 22 students preferred it. One chose print because she liked marking the page.','What word makes the claim too strong?','Every','Reader','Most interviewees preferred audio.','All students dislike print.','One exception defeats a universal claim.','The exception must be ignored.'],
  ['A sign claims that a certain bird never flies at night. A verified night recording shows one in flight. The daytime archive is much larger.','What is disproved?','The absolute claim','The existence of daytime flight','Night flight can occur.','Night flight is common.','One example establishes possibility.','A single clip establishes frequency.'],
  ['An advertisement says an electric shuttle makes no emissions of any kind. It has no exhaust pipe, but electricity for charging may come from burning fuel.','Which boundary matters?','Whether power generation is included','The colour of the shuttle','There are no tailpipe emissions.','Electricity is always emission-free.','The supply chain matters.','Charging needs no energy.'],
  ['A builder calls a bridge maintenance-free because its deck resists rust. Inspection records show that the joints need regular replacement.','What weakens the claim?','The joint records','The deck colour','The deck resists rust.','Every part resists wear.','A property of one part need not apply to the whole.','The deck is the entire structure.']
 ],[
  ['A study predicted that more shade would reduce playground temperature. Two identical sensors were installed, but the shaded sensor sat on grass while the other sat on asphalt.','Which comparison would test the prediction more directly?','Matched surfaces with different shade','Two surfaces in the shade','The original design mixes two factors.','The surface was controlled.','Ground material may influence the readings.','More sensors remove any design flaw.'],
  ['To investigate whether hedges help pollinators, a team compared gardens with and without hedges. Gardens with hedges also had more flowering plants.','How could the comparison be improved?','Match flower abundance','Remove all observations','The groups differ in food supply.','The groups are identical.','Flowers provide another explanation.','Hedges must be the only cause.'],
  ['A model predicts that doubling speed quadruples braking distance if deceleration is constant. At a test speed the distance is 12 metres. The road is then resurfaced.','What would the model predict at twice the speed under its original assumptions?','48 metres','24 metres','The relation is quadratic.','The relation is linear.','Resurfacing may alter deceleration.','The surface cannot affect the model.'],
  ['A crane model balances a load of six units at two metres with a counterweight at three metres. Ignore the weight of the arm and balance the products of weight and distance.','How large must the counterweight be?','Four units','Nine units','The two products must equal twelve.','Equal weights are required.','A heavy arm could change the result.','The model includes every force.']
 ],[
  ['A newspaper reported that most residents wanted a longer library day. Its survey link appeared only on the library newsletter, and just one in ten subscribers replied.','Which design best addresses selection bias?','Randomly sample residents','Repeat the same poll','Respondents favour longer hours.','All residents were represented.','Non-users may have different preferences.','A larger newsletter guarantees fairness.'],
  ['A wildlife corridor opened in May. Tracked crossings doubled in June, when seasonal migration began. A nearby site without a corridor also saw crossings double.','Which evidence most weakens a claim of unique corridor effects?','The comparison site','The opening date alone','Both sites saw the same proportional increase.','Only one site changed.','Seasonal movement is a plausible alternative.','The corridor has been proved useless.'],
  ['A fleet report excludes vehicles that needed repairs and finds very low maintenance costs among the remaining cars. A manager proposes using this figure to set the budget for all vehicles.','What is the central flaw?','Selection based on repair history','Reporting costs in currency','The estimate describes a selected group.','The estimate includes major repairs.','Costly cases were systematically excluded.','The exclusion improves representativeness.'],
  ['A contractor credits a new scheduling tool for reducing delays. The comparison uses only completed projects, while several difficult projects using the tool are still unfinished.','Which data should be added?','Progress on unfinished projects','More publicity materials','The observed sample excludes ongoing work.','All delays are already counted.','Completion status can distort the comparison.','Every project has the same duration.']
 ],[
  ['A district can fund either extended opening hours or a mobile library. The former serves more visits per dollar, but the latter reaches villages with no local access. The board prioritises first-time access while requiring a fixed spending cap.','Which missing information is decisive for feasibility?','The cost relative to the cap','The number of shelves alone','The preferred option depends on the objective.','Visits per dollar measure equity completely.','Efficiency and reach can conflict.','A spending cap rules out every option.'],
  ['Two habitat plans compete for funding. Restoring a single large wetland maximises projected nesting area. Restoring several smaller wetlands reduces the risk of one flood destroying every nest, provided flood events are not perfectly correlated.','What assumption supports spreading the risk?','Flood exposure varies across sites','All sites always flood together','The plans optimise different outcomes.','The largest area always minimises risk.','Shared flood risk could weaken diversification.','More sites guarantee safety.'],
  ['A transit agency is comparing two bus batteries. Pack A costs 30 percent more but is projected to last 50 percent longer. The projection assumes mild temperatures, whereas the route crosses a cold plateau. Ignore discounting and replacement labour.','If projections hold, which has lower purchase cost per year of service?','Pack A','Pack B','The relative annual cost is 1.3 divided by 1.5.','Sticker price alone settles the comparison.','Field conditions could reverse the ranking.','Projected lifetimes are certain.'],
  ['Two bridge designs meet the required load. A modular design has a higher initial price but permits individual sections to be replaced. An integrated design is cheaper to install but may require closing the entire crossing during repairs. Traffic forecasts are uncertain.','What comparison best informs a long-term decision?','Lifetime costs under several closure scenarios','Initial prices alone','Both meet the load requirement.','Only the modular design meets the load requirement.','Downtime costs depend on future traffic.','The cheapest bid minimises every future cost.']
 ]
];
for(const year of cases) year.forEach(([story,q,a,b,c,d,e,f],i)=>{
  readers[['en','animals','cars','construction'][i]].push([story,[q,a,b],['Which statement is supported?',c,d],['Which reasoning is sound?',e,f]]);
});


// Grades 6–12. Keep the exercise contract shared by subject menus and daily practice.
mathSkills.push(
  ['百分数','按比分配','圆的面积'],['有理数','一元一次方程','绝对值'],
  ['一次函数','勾股定理','二元方程组'],['二次方程','相似三角形','二次函数顶点'],
  ['指数函数','对数','向量点积'],['等差数列','等比数列','组合计数'],
  ['导数与切线','条件概率','二次函数最值']
);
function advancedMath(skill,a,b){
  const r=a+1, s=b+2;
  switch(skill){
    case '百分数':return [r*100+' 的 '+s*5+'% 是多少？',r*s*5];
    case '按比分配':return [`将 ${(r+1)*s} 按 ${r} ∶ 1 分成甲乙两份，甲是多少？`,r*s];
    case '圆的面积':return [`半径为 ${r}，面积是 π 的多少倍？`,r*r];
    case '有理数':return [`−${r} − (−${s})`,s-r];
    case '一元一次方程':return [`${r}x + ${b} = ${r*s+b}，求 x`,s];
    case '绝对值':return [`|${a} − ${s}| + |−${r}|`,Math.abs(a-s)+r];
    case '一次函数':return [`y = ${r}x − ${s}，当 x = ${a} 时，y 是多少？`,r*a-s];
    case '勾股定理':return [`两直角边为 ${3*r} 和 ${4*r}，求斜边长`,5*r];
    case '二元方程组':return [`x + y = ${a+s}，2x + y = ${2*a+s}，求 x`,a];
    case '二次方程':return [`x² − ${r+s}x + ${r*s} = 0，求最大的实根`,Math.max(r,s)];
    case '相似三角形':return [`两个相似三角形对应边长比为 1 ∶ ${r}，小三角形面积 ${s}，求大三角形面积`,r*r*s];
    case '二次函数顶点':return [`y = x² − ${2*r}x + ${s}，求顶点纵坐标`,s-r*r];
    case '指数函数':return [`2 的 x 次方等于 ${2**r}，求 x`,r];
    case '对数':return [`log₂ ${2**a} + log₂ ${2**b}`,a+b];
    case '向量点积':return [`向量 (${a}, −2) 与 (${r}, ${s}) 的数量积`,a*r-2*s];
    case '等差数列':return [`首项 ${a}，公差 ${b}，求前 10 项和`,10*a+45*b];
    case '等比数列':return [`首项 ${s}，公比 2，求第 ${r} 项`,s*2**(r-1)];
    case '组合计数':return [`从 ${s} 人中选两人组队，不分顺序，有几种选法？`,s*(s-1)/2];
    case '导数与切线':return [`f(x) = ${r}x³ − ${s}x，在 x = 2 处的切线斜率是多少？`,12*r-s];
    case '条件概率':return [`甲组 ${r*10} 人中 ${r*b} 人戴眼镜，乙组 30 人。从全体等可能抽一人，已知来自甲组，戴眼镜的概率为百分之几？`,b*10];
    case '二次函数最值':return [`围一块周长 ${4*r} 米的矩形地，最大面积是多少平方米？`,r*r];
  }
}
challenges.zh.push(
 ['读说明文','桥面中间留着窄缝。钢材受热伸长，遇冷缩短。缝隙像给桥留出伸懒腰的地方。',['主要说明什么？','桥缝的作用','桥的颜色','建桥历史'],['伸懒腰用了什么手法？','拟人','反问','排比'],['删掉第二句会缺少什么？','原理','人物','地点']],
 ['叙述与伏笔','我赶到车站时，父亲已经走了。昨夜他反复问我几点起床，我只顾着收拾行李。候车椅上放着一袋还热的包子，袋上是他的字。',['第二句属于什么？','插叙','议论','顺叙'],['何处暗示父亲刚来过？','还热的包子','收拾行李','车站'],['第一人称限制了什么？','无法直接知道父亲所想','不能写回忆','不能描述物品']],
 ['语境释义','少年闻鼓而走，顾其友，友方系履。乃止，俟之同归。',['“顾”在此处何意？','回头看','照料','拜访'],['“方”表示什么？','正在','方向','方圆'],['哪一动作最能表现体贴？','停下等朋友','听见鼓声','奔跑']],
 ['论证有效性','有人主张延长图书馆开放时间，因为参加阅读社的三十人都赞成。他据此断言全校学生都愿意晚归。',['样本的问题是什么？','集中于阅读社','人数是偶数','没有姓名'],['哪两个概念被混淆？','支持延时和愿意晚归','全校与学校','学生和同学'],['怎样改进调查？','分层抽样并分别提问','只问社长','重复原话']],
 ['意象与留白','暮雨收时渡口空，孤舟斜系柳阴中。忽闻隔岸归人笑，满袖清寒一缕风。',['第三句改变了什么？','由视觉转向听觉','由夜晚转向清晨','从回忆转向议论'],['笑声和末句构成什么关系？','以他人欢笑反衬清寒','直接说明人物身份','交代船的去向'],['哪项解读超出了文本？','作者必定仕途失意','环境清冷','渡口有舟']],
 ['因果推断','城区修建绿道后，周末跑步人数上升。同期地铁新站启用，多个跑团成立。社论称绿道是唯一原因。',['证据能支持什么？','两件事先后发生','唯一因果关系','所有居民参与'],['怎样增强因果解释？','对照趋势相近且未修绿道的城区','引用更多口号','只采访跑团'],['哪个改写更严谨？','可能与绿道等因素有关','全因绿道','完全无关']],
 ['多材料论证','甲用借阅量上升论证深度阅读增加。乙指出借阅量不代表读完量，建议结合阅读笔记。丙提醒，若只收集自愿提交的笔记，可能遗漏沉默的读者。',['乙主要质疑什么？','指标能否代表目标','借阅数字真假','阅读的价值'],['丙补充了什么局限？','自愿提交引入选择偏差','笔记必须手写','样本必然过大'],['更合理的研究设计？','随机抽取读者并用多种指标交叉验证','只收优秀笔记','直接增加借阅指标权重']]
);
challenges.robot.push(
 ['路径规划','机器人要向东走三格，向北走两格。每步只走一个方向的一格。',['最短几步？','5','3','6'],['先东两步还差什么？','东一北二','东三北二','西一北二'],['最短路线唯一吗？','不唯一','唯一','一定要先向北']],
 ['阈值与边界','距离 d 小于 10 厘米就停止，否则前进。传感器每秒读一次，读数依次是 12、10、8。',['第一次做什么？','前进','停止','转向'],['第二次做什么？','前进','停止','返回'],['如何让第二次也停？','改为小于等于 10','改为小于 8','加快电机']],
 ['状态机','初态为等待。收到任务转为运输，到站转为卸货，卸货完返回等待。未定义的信号不改变状态。',['等待时收到到站？','等待','运输','卸货'],['任务、到站、到站之后？','卸货','等待','运输'],['如何阻止重复卸货？','仅在运输状态响应到站','所有状态都响应','删去等待']],
 ['二分定位','故障从第 k 步起持续出现，k 在 1 至 16 之间。每次可以检查任一步是否故障。',['先查哪步可平分范围？','8','1','16'],['第 8 步正常，第 12 步异常，范围是？','9 至 12','8 至 11','12 至 16'],['最坏需要几次检查确定原始 16 种可能？','4','8','16']],
 ['反馈控制','目标温度 25，当前 19。控制量为误差乘以 2，误差等于目标减当前，输出限制在 0 至 10。',['最初误差？','6','12','−6'],['限制后的输出？','10','12','6'],['温度升到 26 后输出？','0','−2','2']],
 ['带权路线','路线甲两段耗能 2 和 9，路线乙三段分别为 3、3、3。每经过一段还需额外启动耗能 1。',['甲总耗能？','13','11','12'],['乙总耗能？','12','9','11'],['若每段启动耗能改为 3，哪条更省？','甲','乙','相同']],
 ['检测与误报','1000 件产品中有 10 件缺陷。检测器找出其中 9 件，另把 99 件正常品误报为缺陷。',['共报警几次？','108','99','109'],['报警中真缺陷占比？','约 8.3%','90%','99%'],['减少误报还需关注什么？','漏检率是否上升','显示屏颜色','只看总件数']]
);

challenges.math.push(
 ['配制颜料','红色与蓝色颜料按体积比 2 ∶ 3 混合，共 250 毫升。',['一份多少毫升？','50','25','125'],['蓝色多少毫升？','150','100','50'],['再加 50 毫升红色，红色占比？','50%','40%','60%']],
 ['租车计费','租车固定费 12 元，另按每小时 4 元计费。共付 40 元，设用了 x 小时。',['列出方程','12 + 4x = 40','12x + 4 = 40','4x − 12 = 40'],['用了几小时？','7','6','8'],['若最多花 50 元，可租整几小时？','9','10','12']],
 ['配送选择','甲方案花费 8 + 2x 元，乙方案花费 4x 元，x 是配送公里数。',['多少公里时同价？','4','2','8'],['配送 6 公里，甲省多少元？','4','6','8'],['两方案费用差的绝对值？','|8 − 2x|','8 + 6x','|8 − 4x|']],
 ['抛物线拱门','拱门高度 y = 9 − x²，单位米，地面为 y = 0。车辆居中通过，截面按矩形算。',['最高点多高？','9 米','3 米','18 米'],['底部开口多宽？','6 米','3 米','9 米'],['车宽 4 米，高 6 米，能通过吗？','不能，边缘净高仅 5 米','能，最高 9 米','恰好能过']],
 ['电量衰减','设备初始电量 100 单位，每小时末剩余上一小时的 80%。',['两小时后剩多少？','64','60','80'],['第几小时末首次低于 50？','4','3','5'],['连续两小时总共减少的比例？','36%','40%','20%']],
 ['路线计数','无人车须向右三次、向上两次才能到达终点。只走最短路线，以起点为 (0,0)。',['共有多少条路线？','10','5','20'],['经过 (1,1) 的路线有几条？','6','3','4'],['若 (1,1) 封闭，还有几条？','4','7','6']],
 ['成本优化','产量 x 在 1 到 10 之间，总成本 C(x) = x² + 16，目标是让平均成本最低。',['平均成本表达式？','x + 16/x','2x','x² + 16/x'],['平均成本的导数？','1 − 16/x²','1 + 16/x²','2x'],['使平均成本最小的产量？','4','1','10']]
);
