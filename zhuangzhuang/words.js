const CATEGORIES = {
  animals:{
    label:'动物朋友',
    words:[
      {e:'Cat',        z:'猫咪',   p:'[kæt]',          i:'🐱', fact:'喵喵喵，我的脚下有软软的肉垫。'},
      {e:'Dog',        z:'狗狗',   p:'[dɔɡ]',          i:'🐶', fact:'汪汪汪，我能用鼻子找东西。'},
      {e:'Bear',       z:'熊熊',   p:'[bɛr]',          i:'🐻', fact:'我有厚厚的毛，还有一双大熊掌。'},
      {e:'Rabbit',     z:'兔子',   p:'[ˈræbɪt]',       i:'🐰', fact:'我有长耳朵，蹦蹦跳跳往前跑。'},
      {e:'Frog',       z:'青蛙',   p:'[frɔɡ]',         i:'🐸', fact:'呱呱呱，我小时候是小蝌蚪。'},
      {e:'Lion',       z:'狮子',   p:'[ˈlaɪən]',       i:'🦁', fact:'吼！雄狮脖子上有一圈长长的毛。'},
      {e:'Elephant',   z:'大象',   p:'[ˈɛlɪfənt]',     i:'🐘', fact:'我的长鼻子能卷起树枝。'},
      {e:'Duck',       z:'鸭子',   p:'[dʌk]',          i:'🦆', fact:'嘎嘎嘎，我的脚像两把小船桨。'},
      {e:'Fish',       z:'鱼儿',   p:'[fɪʃ]',          i:'🐠', fact:'我的尾巴摆一摆，就能在水里游。'},
      {e:'Penguin',    z:'企鹅',   p:'[ˈpɛŋɡwɪn]',     i:'🐧', fact:'我的翅膀能帮我在水里游泳。'},
      {e:'Pig',        z:'小猪',   p:'[pɪɡ]',          i:'🐷', fact:'哼哼，我用圆鼻子拱土找吃的。'},
      {e:'Cow',        z:'奶牛',   p:'[kaʊ]',          i:'🐮', fact:'哞哞，我爱吃青草。'},
      {e:'Horse',      z:'马儿',   p:'[hɔːrs]',        i:'🐴', fact:'哒哒哒，我用四只蹄子跑步。'},
      {e:'Sheep',      z:'绵羊',   p:'[ʃiːp]',         i:'🐑', fact:'咩咩，我的毛能做成暖和的毛衣。'},
      {e:'Monkey',     z:'猴子',   p:'[ˈmʌŋki]',       i:'🐒', fact:'我的手很灵巧，能抓住树枝。'},
      {e:'Tiger',      z:'老虎',   p:'[ˈtaɪɡər]',      i:'🐯', fact:'我身上的条纹像一道道黑色的闪电。'},
      {e:'Panda',      z:'熊猫',   p:'[ˈpændə]',       i:'🐼', fact:'我有黑眼圈，爱吃竹子。'},
      {e:'Giraffe',    z:'长颈鹿', p:'[dʒɪˈræf]',      i:'🦒', fact:'我的脖子很长，能吃到高高的树叶。'},
      {e:'Crocodile',  z:'鳄鱼',   p:'[ˈkrɒkədaɪl]',   i:'🐊', fact:'我在水里时，眼睛和鼻孔能露出水面。'},
      {e:'Turtle',     z:'乌龟',   p:'[ˈtɜːrtl]',      i:'🐢', fact:'我背上有硬硬的壳。'},
      {e:'Bird',       z:'小鸟',   p:'[bɜːrd]',        i:'🐦', fact:'我有羽毛，还有一张尖尖的嘴。'},
      {e:'Butterfly',  z:'蝴蝶',   p:'[ˈbʌtərflaɪ]',   i:'🦋', fact:'我小时候是一条毛毛虫。'},
      {e:'Bee',        z:'小蜜蜂', p:'[biː]',           i:'🐝', fact:'嗡嗡嗡，我飞到花朵上采花蜜。'},
      {e:'Snail',      z:'蜗牛',   p:'[sneɪl]',        i:'🐌', fact:'我背着螺旋形的小壳慢慢爬。'},
      {e:'Crab',       z:'螃蟹',   p:'[kræb]',         i:'🦀', fact:'我有一对大钳子，常常横着走。'},
      {e:'Whale',      z:'鲸鱼',   p:'[weɪl]',         i:'🐳', fact:'我住在海里，要游到水面换气。'},
      {e:'Fox',        z:'狐狸',   p:'[fɒks]',         i:'🦊', fact:'我有尖尖的耳朵和蓬松的大尾巴。'},
      {e:'Wolf',       z:'大灰狼', p:'[wʊlf]',         i:'🐺', fact:'嗷呜，我会用嚎叫和伙伴打招呼。'},
      {e:'Deer',       z:'小鹿',   p:'[dɪər]',         i:'🦌', fact:'我的腿很长，一蹦就能跳得很远。'},
      {e:'Koala',      z:'考拉',   p:'[koʊˈɑːlə]',     i:'🐨', fact:'我抱着树干，爱吃桉树叶。'},
      {e:'Hamster', z:'仓鼠', i:'🐹', fact:'我能把食物藏在鼓鼓的脸颊里。'},
      {e:'Mouse', z:'老鼠', i:'🐭', fact:'我的胡须能帮我探路。'},
      {e:'Goat', z:'山羊', i:'🐐', fact:'我能踩着石头爬上山坡。'},
      {e:'Chicken', z:'鸡', i:'🐔', fact:'我用爪子刨开泥土找小虫。'},
      {e:'Rooster', z:'公鸡', i:'🐓', fact:'喔喔喔，我常在清晨打鸣。'},
      {e:'Goose', z:'鹅', i:'🪿', fact:'我伸长脖子，嘎嘎地叫。'},
      {e:'Donkey', z:'驴', i:'🫏', fact:'我有两只长长的耳朵，叫起来像在说咿啊。'},
      {e:'Zebra', z:'斑马', i:'🦓', fact:'看看我身上的黑白条纹，像不像斑马线？'},
      {e:'Rhino', z:'犀牛', i:'🦏', fact:'我的鼻子上长着角。'},
      {e:'Hippo', z:'河马', i:'🦛', fact:'我喜欢泡在水里，露出眼睛和鼻孔。'},
      {e:'Camel', z:'骆驼', i:'🐪', fact:'我的驼峰里存着脂肪，能给我提供能量。'},
      {e:'Kangaroo', z:'袋鼠', i:'🦘', fact:'我用有力的后腿跳，长尾巴帮我保持平衡。'},
      {e:'Gorilla', z:'大猩猩', i:'🦍', fact:'我走路时会用手指的关节撑着地面。'},
      {e:'Leopard', z:'花豹', i:'🐆', fact:'我身上有一圈圈花斑，还会爬树。'},
      {e:'Squirrel', z:'松鼠', i:'🐿️', fact:'我会把坚果藏起来，留着以后吃。'},
      {e:'Hedgehog', z:'刺猬', i:'🦔', fact:'遇到危险时，我会缩成一个带刺的小球。'},
      {e:'Bat', z:'蝙蝠', i:'🦇', fact:'我有翅膀，也会倒挂着休息。'},
      {e:'Snake', z:'蛇', i:'🐍', fact:'我吐出分叉的舌头，帮我闻一闻周围的气味。'},
      {e:'Lizard', z:'蜥蜴', i:'🦎', fact:'我喜欢趴在暖暖的石头上晒太阳。'},
      {e:'Owl', z:'猫头鹰', i:'🦉', fact:'我的大眼睛能帮我在暗处看东西。'},
      {e:'Eagle', z:'老鹰', i:'🦅', fact:'我在高空盘旋，用锐利的眼睛寻找食物。'},
      {e:'Parrot', z:'鹦鹉', i:'🦜', fact:'我用弯弯的嘴剥开坚果。'},
      {e:'Peacock', z:'孔雀', i:'🦚', fact:'我展开漂亮的羽毛，像打开一把大扇子。'},
      {e:'Flamingo', z:'火烈鸟', i:'🦩', fact:'我常常用一条腿站着休息。'},
      {e:'Swan', z:'天鹅', i:'🦢', fact:'我游泳时，长长的脖子能弯成一个弯钩。'},
      {e:'Dolphin', z:'海豚', i:'🐬', fact:'我会跃出水面，还能用声音找东西。'},
      {e:'Shark', z:'鲨鱼', i:'🦈', fact:'我的牙齿掉了，还能长出新的。'},
      {e:'Octopus', z:'章鱼', i:'🐙', fact:'数数看，我有八条腕，上面长着小吸盘。'},
      {e:'Squid', z:'鱿鱼', i:'🦑', fact:'我把水喷出去，身体就能飞快地游走。'},
      {e:'Seal', z:'海豹', i:'🦭', fact:'我的胡须能感觉到水里的动静。'},
      {e:'Jellyfish', z:'水母', i:'🪼', fact:'我的身体像一把在水里开合的小伞。'},
      {e:'Lobster', z:'龙虾', i:'🦞', fact:'我有硬硬的外壳，长大时要换壳。'},
      {e:'Shrimp', z:'虾', i:'🦐', fact:'我猛地一弯身子，就能向后弹。'},
      {e:'Ant', z:'蚂蚁', i:'🐜', fact:'我们会排着队，一起搬食物。'},
      {e:'Ladybug', z:'瓢虫', i:'🐞', fact:'我的背上有小斑点，数数看有几个？'},
      {e:'Spider', z:'蜘蛛', i:'🕷️', fact:'我有八条腿，还能吐丝。'},
      {e:'Chick',z:'小鸡',i:'🐥',fact:'我用嘴尖啄开蛋壳，身上有软软的绒毛。'},
      {e:'Puppy',z:'小狗宝宝',i:'🐕',fact:'我还在长身体，会跟着妈妈学本领。'},
      {e:'Kitten',z:'小猫宝宝',i:'🐈',fact:'我爱追着会动的小东西跑，练习扑和抓。'},
      {e:'Ox',z:'耕牛',i:'🐂',fact:'我力气大，能拉着犁帮人翻地。'},
      {e:'Turkey',z:'火鸡',i:'🦃',fact:'我能把尾羽打开，像撑起一把大扇子。'},
      {e:'Dove',z:'鸽子',i:'🕊️',fact:'我会咕咕叫，飞起来时用尾羽帮忙转弯。'},
      {e:'Crow',z:'乌鸦',i:'🐦‍⬛',fact:'我能记住藏食物的地方，有些伙伴还会用小树枝找虫子。'},
      {e:'Polar bear',z:'北极熊',i:'🐻‍❄️',fact:'我的脚掌又大又宽，在水里能像船桨一样划水。'},
      {e:'Water buffalo',z:'水牛',i:'🐃',fact:'天气热的时候，我喜欢泡在水里降温。'},
      {e:'Orangutan',z:'红毛猩猩',i:'🦧',fact:'我的胳膊很长，能拉住树枝从一棵树爬到另一棵树。'},
      {e:'Otter',z:'水獭',i:'🦦',fact:'我的脚趾之间有蹼，像小船桨一样帮我游泳。'},
      {e:'Beaver',z:'河狸',i:'🦫',fact:'我用大门牙啃断树枝，把树枝堆成水坝。'},
      {e:'Blowfish',z:'河豚',i:'🐡',fact:'遇到危险时，我能吸进水，鼓得像一个球。'},
      {e:'Mosquito',z:'蚊子',i:'🦟',fact:'我飞的时候翅膀振得很快，会发出嗡嗡声。'},
      {e:'Fly',z:'苍蝇',i:'🪰',fact:'我的脚上有小小的黏垫，能停在玻璃窗上。'},
      {e:'Worm',z:'蚯蚓',i:'🪱',fact:'我在泥土里钻出小通道，让空气和水更容易进去。'},
      {e:'Cricket',z:'蟋蟀',i:'🦗',fact:'雄蟋蟀会摩擦两片前翅，发出唧唧声。'},
      {e:'Beetle',z:'甲虫',i:'🪲',fact:'我的前翅像两片硬盖子，保护着下面柔软的翅膀。'},
    ]
  },
  fruits:{
    label:'美味水果',
    words:[
      {e:'Apple',      z:'苹果',   p:'[ˈæpəl]',         i:'🍎'},
      {e:'Banana',     z:'香蕉',   p:'[bəˈnɑːnə]',      i:'🍌'},
      {e:'Orange',     z:'橘子',   p:'[ˈɔrɪndʒ]',       i:'🍊'},
      {e:'Grape',      z:'葡萄',   p:'[ɡreɪp]',         i:'🍇'},
      {e:'Strawberry', z:'草莓',   p:'[ˈstrɔːbɛri]',    i:'🍓'},
      {e:'Watermelon', z:'西瓜',   p:'[ˈwɔːtərˌmɛlən]', i:'🍉'},
      {e:'Peach',      z:'桃子',   p:'[piːtʃ]',         i:'🍑'},
      {e:'Mango',      z:'芒果',   p:'[ˈmæŋɡoʊ]',       i:'🥭'},
      {e:'Lemon',      z:'柠檬',   p:'[ˈlɛmən]',        i:'🍋'},
      {e:'Kiwi',       z:'猕猴桃', p:'[ˈkiːwiː]',       i:'🥝'},
      {e:'Cherry',     z:'樱桃',   p:'[ˈtʃɛri]',        i:'🍒'},
      {e:'Pineapple',  z:'菠萝',   p:'[ˈpaɪnæpəl]',     i:'🍍'},
      {e:'Pear',       z:'梨子',   p:'[pɛr]',           i:'🍐'},
      {e:'Coconut',    z:'椰子',   p:'[ˈkoʊkənʌt]',     i:'🥥'},
      {e:'Blueberry',  z:'蓝莓',   p:'[ˈbluːbɛri]',     i:'🫐'},
      {e:'Melon',      z:'哈密瓜', p:'[ˈmɛlən]',        i:'🍈'},
      {e:'Avocado',    z:'牛油果', p:'[ˌævəˈkɑːdoʊ]',   i:'🥑'},
      {e:'Tomato',     z:'番茄',   p:'[təˈmeɪtoʊ]',     i:'🍅'},
    ]
  },
  colors:{
    label:'美丽颜色',
    words:[
      {e:'Red',        z:'红色',   p:'[rɛd]',       i:'🔴'},
      {e:'Orange',     z:'橙色',   p:'[ˈɔrɪndʒ]',  i:'🟠'},
      {e:'Yellow',     z:'黄色',   p:'[ˈjɛloʊ]',   i:'🟡'},
      {e:'Green',      z:'绿色',   p:'[ɡriːn]',    i:'🟢'},
      {e:'Blue',       z:'蓝色',   p:'[bluː]',     i:'🔵'},
      {e:'Purple',     z:'紫色',   p:'[ˈpɜːrpəl]', i:'🟣'},
      {e:'Pink',       z:'粉色',   p:'[pɪŋk]',     i:'🩷'},
      {e:'Brown',      z:'棕色',   p:'[braʊn]',    i:'🟤'},
      {e:'Black',      z:'黑色',   p:'[blæk]',     i:'⚫'},
      {e:'White',      z:'白色',   p:'[waɪt]',     i:'⚪'},
      {e:'Grey',       z:'灰色',   p:'[ɡreɪ]',     i:'🩶'},
      {e:'Gold',       z:'金色',   p:'[ɡoʊld]',    i:'🥇'},
      {e:'Silver',     z:'银色',   p:'[ˈsɪlvər]',  i:'🥈'},
      {e:'Sky blue',   z:'天蓝色', p:'[skaɪ bluː]',i:'🩵'},
      {e:'Light green',z:'浅绿色', p:'[laɪt ɡriːn]',i:'💚'},
      {e:'Dark blue',  z:'深蓝色', p:'[dɑːrk bluː]',i:'🔷'},
      {e:'Rainbow',    z:'彩虹色', p:'[ˈreɪnboʊ]', i:'🌈'},
    ]
  },
  numbers:{
    label:'数字游戏',
    words:[
      {e:'One',        z:'一',   p:'[wʌn]',       i:'1️⃣'},
      {e:'Two',        z:'二',   p:'[tuː]',       i:'2️⃣'},
      {e:'Three',      z:'三',   p:'[θriː]',      i:'3️⃣'},
      {e:'Four',       z:'四',   p:'[fɔːr]',      i:'4️⃣'},
      {e:'Five',       z:'五',   p:'[faɪv]',      i:'5️⃣'},
      {e:'Six',        z:'六',   p:'[sɪks]',      i:'6️⃣'},
      {e:'Seven',      z:'七',   p:'[ˈsɛvən]',    i:'7️⃣'},
      {e:'Eight',      z:'八',   p:'[eɪt]',       i:'8️⃣'},
      {e:'Nine',       z:'九',   p:'[naɪn]',      i:'9️⃣'},
      {e:'Ten',        z:'十',   p:'[tɛn]',       i:'🔟'},
      {e:'Eleven',     z:'十一', p:'[ˈɪlɛvən]',   i:'1️⃣1️⃣'},
      {e:'Twelve',     z:'十二', p:'[twɛlv]',     i:'1️⃣2️⃣'},
      {e:'Twenty',     z:'二十', p:'[ˈtwɛnti]',   i:'2️⃣0️⃣'},
      {e:'Hundred',    z:'一百', p:'[ˈhʌndrəd]',  i:'💯'},
      {e:'First',      z:'第一', p:'[fɜːrst]',    i:'🥇'},
      {e:'Second',     z:'第二', p:'[ˈsɛkənd]',   i:'🥈'},
      {e:'Third',      z:'第三', p:'[θɜːrd]',     i:'🥉'},
      {e:'Big',        z:'大',   p:'[bɪɡ]',       i:'🐘'},
      {e:'Small',      z:'小',   p:'[smɔːl]',     i:'🐭'},
      {e:'Many',       z:'很多', p:'[ˈmɛni]',     i:'🍇'},
      {e:'Few',        z:'很少', p:'[fjuː]',      i:'🍒'},
    ]
  },
  body:{
    label:'我的身体',
    words:[
      {e:'Head',       z:'头',   p:'[hɛd]',       i:'👤'},
      {e:'Eyes',       z:'眼睛', p:'[aɪz]',       i:'👀'},
      {e:'Nose',       z:'鼻子', p:'[noʊz]',      i:'👃'},
      {e:'Mouth',      z:'嘴巴', p:'[maʊθ]',      i:'👄'},
      {e:'Ear',        z:'耳朵', p:'[ɪr]',        i:'👂'},
      {e:'Hand',       z:'手',   p:'[hænd]',      i:'🖐️'},
      {e:'Foot',       z:'脚',   p:'[fʊt]',       i:'🦶'},
      {e:'Arm',        z:'手臂', p:'[ɑːrm]',      i:'💪'},
      {e:'Leg',        z:'腿',   p:'[lɛɡ]',       i:'🦵'},
      {e:'Teeth',      z:'牙齿', p:'[tiːθ]',      i:'🦷'},
      {e:'Hair',       z:'头发', p:'[hɛr]',       i:'💇'},
      {e:'Face',       z:'脸',   p:'[feɪs]',      i:'🙂'},
      {e:'Finger',     z:'手指', p:'[ˈfɪŋɡər]',   i:'👆'},
      {e:'Thumb',      z:'大拇指',p:'[θʌm]',      i:'👍'},
      {e:'Back',       z:'背',   p:'[bæk]',       i:'🧍'},
      {e:'Belly',      z:'肚子', p:'[ˈbɛli]',     i:'🫃'},
      {e:'Shoulder',   z:'肩膀', p:'[ˈʃoʊldər]',  i:'🤷'},
      {e:'Knee',       z:'膝盖', p:'[niː]',       i:'🧎'},
      {e:'Tongue',     z:'舌头', p:'[tʌŋ]',       i:'👅'},
      {e:'Cheek',      z:'脸颊', p:'[tʃiːk]',     i:'😄'},
      {e:'Heart',      z:'心脏', p:'[hɑːrt]',     i:'❤️'},
    ]
  },
  family:{
    label:'我的家人',
    words:[
      {e:'Mama',       z:'妈妈',   p:'[ˈmɑːmə]',   i:'👩'},
      {e:'Dada',       z:'爸爸',   p:'[ˈdɑːdə]',   i:'👨'},
      {e:'Baby',       z:'宝宝',   p:'[ˈbeɪbi]',   i:'👶'},
      {e:'Grandma',    z:'奶奶',   p:'[ˈɡrænmɑː]', i:'👵'},
      {e:'Grandpa',    z:'爷爷',   p:'[ˈɡrænpɑː]', i:'👴'},
      {e:'Brother',    z:'哥哥',   p:'[ˈbrʌðər]',  i:'👦'},
      {e:'Sister',     z:'姐姐',   p:'[ˈsɪstər]',  i:'👧'},
      {e:'Family',     z:'家庭',   p:'[ˈfæmɪli]',  i:'👨‍👩‍👧'},
      {e:'Uncle',      z:'叔叔',   p:'[ˈʌŋkəl]',   i:'🧔'},
      {e:'Aunt',       z:'阿姨',   p:'[ænt]',      i:'👩‍🦰'},
      {e:'Cousin',     z:'表弟',   p:'[ˈkʌzən]',   i:'🧒'},
      {e:'Son',        z:'儿子',   p:'[sʌn]',      i:'👦‍'},
      {e:'Daughter',   z:'女儿',   p:'[ˈdɔːtər]',  i:'👨‍👧'},
      {e:'Boy',        z:'男孩',   p:'[bɔɪ]',      i:'🧑'},
      {e:'Girl',       z:'女孩',   p:'[ɡɜːrl]',    i:'👒'},
      {e:'Child',      z:'孩子',   p:'[tʃaɪld]',   i:'🧒'},
      {e:'Friend',     z:'朋友',   p:'[frɛnd]',    i:'🤝'},
      {e:'Teacher',    z:'老师',   p:'[ˈtiːtʃər]', i:'👩‍🏫'},
      {e:'Doctor',     z:'医生',   p:'[ˈdɒktər]',  i:'👨‍⚕️'},
      {e:'Home',       z:'家',     p:'[hoʊm]',     i:'🏠'},
    ]
  },
  vehicles:{
    label:'交通工具',
    words:[
      {e:'Car',          z:'小汽车',  p:'[kɑːr]',               i:'🚗', id:'car', job:'我带着一家人去郊游！'},
      {e:'School bus',   z:'校车',    p:'[skuːl bʌs]',          i:'🚍', id:'school', job:'我接小朋友上下学。'},
      {e:'Bus',          z:'公交车',  p:'[bʌs]',                i:'🚌', id:'bus', job:'我在站台停下，等大家上车。'},
      {e:'Truck',        z:'卡车',    p:'[trʌk]',               i:'🚚', id:'truck', job:'我用大货箱把成箱的货物从仓库运到商店。'},
      {e:'Fire truck',   z:'消防车',  p:'[ˈfaɪər trʌk]',        i:'🚒', id:'fire', job:'我带着水管和梯子去灭火。'},
      {e:'Ambulance',    z:'救护车',  p:'[ˈæmbjʊləns]',         i:'🚑', id:'ambulance', job:'我把生病或受伤的人送到医院。'},
      {e:'Police car',   z:'警察车',  p:'[pəˈliːs kɑːr]',       i:'🚓', id:'police', job:'警察开着我去巡逻。'},
      {e:'Train',        z:'火车',    p:'[treɪn]',              i:'🚂'},
      {e:'Bicycle',      z:'自行车',  p:'[ˈbaɪsɪkəl]',          i:'🚲'},
      {e:'Motorcycle',   z:'摩托车',  p:'[ˈmoʊtərˌsaɪkəl]',    i:'🏍️'},
      {e:'Helicopter',   z:'直升机',  p:'[ˈhɛlɪˌkɑːptər]',     i:'🚁'},
      {e:'Airplane',     z:'飞机',    p:'[ˈɛrpleɪn]',           i:'✈️'},
      {e:'Rocket',       z:'火箭',    p:'[ˈrɒkɪt]',             i:'🚀'},
      {e:'Ship',         z:'轮船',    p:'[ʃɪp]',                i:'🚢'},
      {e:'Submarine',    z:'潜水艇',  p:'[ˈsʌbməriːn]',         i:'🌊'},
      {e:'Taxi',         z:'出租车',  p:'[ˈtæksi]',             i:'🚕', id:'taxi', job:'告诉我地址，我送你去那里。'},
      {e:'Van',          z:'面包车',  p:'[væn]',                i:'🚐', id:'van', job:'拉开侧门就能搬进大箱子，我能给商店送货。'},
      {e:'Garbage truck',z:'垃圾车',  p:'[ˈɡɑːrbɪdʒ trʌk]',   i:'🚛', id:'garbage', job:'我收走垃圾，让街道干干净净。'},
      {e:'Scooter',      z:'滑板车',  p:'[ˈskuːtər]',           i:'🛴'},
      {e:'Cable car',    z:'缆车',    p:'[ˈkeɪbəl kɑːr]',       i:'🚡'},
      {e:'Sailboat',     z:'帆船',    p:'[ˈseɪlboʊt]',          i:'⛵'},
      {e:'Hot air balloon',  z:'热气球',  p:'[hɑːt ɛr bəˈluːn]',        i:'🎈'},
      ...constructionVehicles,
      {e:'Race car', z:'赛车', p:'[reɪs kɑːr]', i:'🏎️', id:'race', job:'我在赛道上飞快地跑。'},
      {e:'SUV', z:'运动型多用途车', p:'[ˌɛs juː ˈviː]', i:'🚙', id:'suv', job:'我的车身高，后备箱能装下露营装备。'},
      {id:'convertible', e:'Convertible', z:'敞篷车', i:'🚗', job:'打开车顶，坐在车里也能看见蓝天。'},
      {id:'pickup', e:'Pickup truck', z:'皮卡车', i:'🛻', job:'我用后面的敞口货斗运工具和农产品。'},
      {id:'camper', e:'Motorhome', z:'房车', i:'🚐', job:'我的车厢里有床，旅行时也能在里面睡觉。'},
      {id:'double', e:'Double-decker bus', z:'双层巴士', i:'🚌', job:'上下两层都能坐人，一趟能载更多乘客。'},
      {id:'coach', e:'Coach', z:'长途客车', i:'🚍', job:'我带大家去远方，肚子下面能放大行李箱。'},
      {id:'tow', e:'Tow truck', z:'拖车', i:'🛻', job:'小汽车抛锚了，我把它拖到修理厂。'},
      {id:'sweeper', e:'Street sweeper', z:'扫路车', i:'🧹', job:'我的圆刷子转呀转，把路边的灰尘扫起来。'},
      {id:'tanker', e:'Tanker truck', z:'罐车', i:'🚛', job:'我有一个圆滚滚的大罐子，能运送液体。'},
      {id:'mail', e:'Mail truck', z:'邮车', i:'✉️', job:'我把信件和包裹送到各个邮局。'},
      {id:'icecream', e:'Ice cream truck', z:'冰淇淋车', i:'🍦', job:'我的车顶有个大甜筒，车里卖冰凉的冰淇淋。'},
      {id:'carrier', e:'Car transporter', z:'运车卡车', i:'🚚', job:'我的车身像一座小停车场，能带好多汽车一起走。'},
      {id:'food', e:'Food truck', z:'餐车', i:'🍔', job:'我的车里有个小厨房，打开窗户就能卖午餐。'},
      {id:'electric',e:'Electric car',z:'电动汽车',i:'🔋',job:'充电后，电池给电机供电，电机带着车轮转起来。'},
      {id:'sedan',e:'Sedan',z:'三厢轿车',i:'🚘',job:'我的座位后面有个单独的行李厢，可以放旅行箱。'},
      {id:'hatchback',e:'Hatchback',z:'两厢车',i:'🚙',job:'我个头小，停车方便，打开后门就能放购物袋。'},
      {id:'minivan',e:'Minivan',z:'家用多座车',i:'🚐',job:'我有好几排座位，一大家人出游可以坐在一起。'},
      {id:'offroad',e:'Off-road vehicle',z:'越野车',i:'🛞',job:'我的车底高，走过坑坑洼洼的路时不容易碰到底。'},
      {id:'sports',e:'Sports car',z:'跑车',i:'🏎️',job:'我趴得低，转弯时车身不容易向旁边歪。'},
      {id:'minibus',e:'Minibus',z:'小巴车',i:'🚐',job:'我能接送一小队乘客，穿过比较窄的街道。'},
      {id:'shuttle',e:'Sightseeing bus',z:'观光车',i:'🚌',job:'我开得慢，带大家在公园里看风景。'},
      {id:'cold',e:'Refrigerated truck',z:'冷藏车',i:'❄️',job:'我的货厢像大冰箱，一路给牛奶和水果保冷。'},
      {id:'courier',e:'Delivery van',z:'快递车',i:'📦',job:'我把包裹从快递站送到一座座小区。'},
      {id:'moving',e:'Moving truck',z:'搬家车',i:'🛋️',job:'我有高高的大货厢，能把沙发和柜子送到新家。'},
      {id:'ladder',e:'Ladder truck',z:'云梯消防车',i:'🪜',job:'我的长梯能伸到高处，帮消防员救人。'},
    ]
  },
  greetings:{
    label:'打招呼',
    words:[
      {e:'Hello',          z:'你好',     p:'[həˈloʊ]',         i:'👋'},
      {e:'Good morning',   z:'早上好',   p:'[ɡʊd ˈmɔːrnɪŋ]',  i:'🌅'},
      {e:'Good afternoon', z:'下午好',   p:'[ɡʊd ˌæftərˈnuːn]',i:'☀️'},
      {e:'Good evening',   z:'晚上好',   p:'[ɡʊd ˈiːvnɪŋ]',   i:'🌆'},
      {e:'Good night',     z:'晚安',     p:'[ɡʊd naɪt]',      i:'🌙'},
      {e:'Thank you',      z:'谢谢你',   p:'[θæŋk juː]',      i:'🙏'},
      {e:'Please',         z:'请',       p:'[pliːz]',         i:'🤲'},
      {e:'I love you',     z:'我爱你',   p:'[aɪ lʌv juː]',    i:'🥰'},
      {e:'Bye bye',        z:'再见',     p:'[baɪ baɪ]',       i:'🙌'},
      {e:'Very good',      z:'非常好',   p:'[ˈvɛri ɡʊd]',     i:'👍'},
      {e:'Sorry',          z:'对不起',   p:'[ˈsɒri]',         i:'😔'},
      {e:'No problem',     z:'没问题',   p:'[noʊ ˈprɒbləm]',  i:'😄'},
      {e:'Come on',        z:'加油',     p:'[kʌm ɒn]',        i:'💪'},
      {e:'Wow',            z:'哇',       p:'[waʊ]',           i:'😲'},
      {e:'Happy',          z:'开心',     p:'[ˈhæpi]',         i:'😊'},
      {e:'I am hungry',    z:'我饿了',   p:'[aɪ æm ˈhʌŋɡri]', i:'😋'},
      {e:'I am tired',     z:'我累了',   p:'[aɪ æm ˈtaɪərd]', i:'😴'},
      {e:'Help me',        z:'帮帮我',   p:'[hɛlp miː]',      i:'🆘'},
      {e:'Let us go',      z:'走吧',     p:'[lɛt ʌs ɡoʊ]',   i:'🏃'},
      {e:'Very cute',      z:'好可爱',   p:'[ˈvɛri kjuːt]',   i:'🥹'},
    ]
  }
};

// Append only. These indices are stored in learning histories.
const grades = ['幼儿园小班','幼儿园中班','幼儿园大班','一年级','二年级','三年级','四年级','五年级',
  '六年级','初一','初二','初三','高一','高二','高三'];
const listening = [
  ['身边的东西','Milk 牛奶 🥛|Water 水 💧|Bread 面包 🍞|Egg 鸡蛋 🥚|Rice 米饭 🍚|Ball 球 ⚽|Book 书 📖|Shoes 鞋子 👟|Hat 帽子 🧢|Bed 床 🛏️'],
  ['动起来','Run 跑步 🏃|Swim 游泳 🏊|Dance 跳舞 💃|Sleep 睡觉 😴|Eat 吃 🍽️|Sing 唱歌 🎤|Clap 拍手 👏|Read 阅读 📖|Wash your hands 洗手 🧼|Ride a bike 骑车 🚴'],
  ['天气与心情','Sunny 晴天 ☀️|Rainy 雨天 🌧️|Cloudy 多云 ☁️|Snowy 下雪 🌨️|Windy 刮风 🌬️|Hot 热 🥵|Cold 冷 🥶|Sad 伤心 😢|Angry 生气 😡|Scared 害怕 😨'],
  ['我的教室','Pencil 铅笔 ✏️|School 学校 🏫|Backpack 书包 🎒|Chair 椅子 🪑|Clock 钟 🕰️|Ruler 尺子 📏|Scissors 剪刀 ✂️|Crayon 蜡笔 🖍️|Notebook 笔记本 📒|Door 门 🚪'],
  ['周末活动','Play football 踢足球 ⚽|Play the piano 弹钢琴 🎹|Go fishing 钓鱼 🎣|Fly a kite 放风筝 🪁|Draw a picture 画画 🎨|Take a photo 拍照 📷|Water the plants 浇花 🪴|Make a cake 做蛋糕 🎂|Walk the dog 遛狗 🦮|Go camping 露营 ⛺'],
  ['城市之旅','Hospital 医院 🏥|Bank 银行 🏦|Post office 邮局 🏣|Hotel 酒店 🏨|Station 车站 🚉|Airport 机场 🛫|Bridge 桥 🌉|Castle 城堡 🏰|Theater 剧院 🎭|Stadium 体育场 🏟️'],
  ['探索自然','Mountain 高山 ⛰️|Forest 森林 🌲|Ocean 海洋 🌊|Desert 沙漠 🏜️|Island 岛屿 🏝️|Volcano 火山 🌋|Earth 地球 🌏|Moon 月亮 🌙|Star 星星 ⭐|Lightning 闪电 ⚡'],
  ['听懂句子','The sun is rising. 太阳升起来了 🌅|The plane is landing. 飞机正在降落 🛬|The baby is crying. 宝宝在哭 😭|It is raining. 正在下雨 🌧️|The flowers are blooming. 花开了 🌸|The train is leaving. 火车要开了 🚆|The leaves are falling. 树叶落下来了 🍂|It is half past six. 六点半了 🕡|The birds are flying. 鸟儿在飞 🕊️|We built a snowman. 我们堆了雪人 ⛄']
];
function parseSet(text) {
  return text.split('|').map(part=>{
    const bits=part.split(' ');
    const i=bits.pop(), z=bits.pop();
    return {e:bits.join(' '),z,i};
  });
}
listening.push(
  ['实验室英语','Measure 测量 📏|Compare 比较 ⚖️|Record 记录 📝|Predict 预测 💭|Observe 观察 🔎|Repeat 重复 🔁'],
  ['数据与图表','Average 平均值 📊|Range 极差 ↔️|Increase 增加 📈|Decrease 减少 📉|Ratio 比率 🥧|Sample 样本 🧺'],
  ['力与能量','Friction 摩擦力 🛞|Gravity 重力 🍎|Velocity 速度 🏎️|Inertia 惯性 🛹|Energy 能量 🔋|Pressure 压强 📌'],
  ['生态系统','Habitat 栖息地 🌳|Predator 捕食者 🦅|Prey 猎物 🐇|Migration 迁徙 🪿|Adaptation 适应 🌵|Diversity 多样性 🦋'],
  ['研究设计','Hypothesis 假设 💡|Variable 变量 🎚️|Control group 对照组 🧑‍🤝‍🧑|Trial 试验 🧪|Correlation 相关性 📊|Causation 因果关系 🔗'],
  ['论证与质疑','Claim 论点 📣|Evidence 证据 🔎|Assumption 假定 💭|Counterexample 反例 🚫|Bias 偏差 ⚖️|Inference 推论 🧠'],
  ['工程与决策','Constraint 约束 ⛔|Prototype 原型 🛠️|Trade-off 权衡 ⚖️|Reliability 可靠性 🛡️|Uncertainty 不确定性 🎲|Optimization 优化 📈']
);
listening.forEach(([label,text],n)=>CATEGORIES['level'+n]={label,words:parseSet(text)});
const chineseSets = [
  ['身体和家人','人 人 👤|口 嘴巴 👄|手 手 ✋|足 脚 🦶|耳 耳朵 👂|目 眼睛 👁️|爸 爸爸 👨|妈 妈妈 👩|牙 牙齿 🦷|心 爱心 ❤️'],
  ['看图认字','日 太阳 ☀️|月 月亮 🌙|山 大山 ⛰️|水 水滴 💧|火 火焰 🔥|木 木头 🪵|花 花朵 🌷|云 白云 ☁️|雨 下雨 🌧️|星 星星 ⭐'],
  ['动物识字','马 小马 🐴|牛 黄牛 🐮|羊 绵羊 🐑|鱼 小鱼 🐟|鸟 小鸟 🐦|虫 毛毛虫 🐛|兔 兔子 🐰|狗 小狗 🐶|猫 小猫 🐱|象 大象 🐘'],
  ['拼音小屋','车 chē 🚗|树 shù 🌳|书 shū 📖|鸟 niǎo 🐦|米 mǐ 🍚|船 chuán ⛵|伞 sǎn ☂️|瓜 guā 🍉|门 mén 🚪|灯 dēng 💡'],
  ['量词搭配','一辆 汽车 🚗|一匹 马 🐴|一条 鱼 🐟|一本 书 📕|一棵 树 🌳|一把 伞 ☂️|一双 鞋 👟|一朵 花 🌷|一座 山 ⛰️|一头 牛 🐮'],
  ['词语搭配','清澈的 河水 💧|灿烂的 阳光 ☀️|蔚蓝的 天空 🌤️|弯弯的 月牙 🌙|茂密的 森林 🌲|香甜的 桃子 🍑|洁白的 雪花 ❄️|鲜艳的 花朵 🌺|陡峭的 山峰 ⛰️|可爱的 小猫 🐱'],
  ['成语中的动物','守株待兔 树桩旁等兔子 🐇|画蛇添足 多此一举 🐍|对牛弹琴 说话不看对象 🐮|井底之蛙 见识有限 🐸|一马当先 走在最前面 🐴|亡羊补牢 出错后及时补救 🐑'],
  ['古诗接句','举头望明月 低头思故乡 🌕|欲穷千里目 更上一层楼 🏯|春眠不觉晓 处处闻啼鸟 🐦|孤舟蓑笠翁 独钓寒江雪 🎣|野火烧不尽 春风吹又生 🌱|两岸猿声啼不住 轻舟已过万重山 ⛵']
];
chineseSets.push(
  ['说明方法','列数字 精确呈现数量 🔢|举例子 用具体事例解释 📚|打比方 借相似事物说明 🌉|作比较 对照两者特点 ⚖️|分类别 按标准分组 🗂️|下定义 揭示本质特征 📖'],
  ['叙事视角','第一人称 以我自述 🙋|第二人称 直接称呼你 👉|第三人称 讲述他人经历 👥|插叙 中途穿插往事 🎞️|倒叙 从结局或后事写起 ⏪|顺叙 按时间先后展开 ⏩'],
  ['古文实词','走 奔跑 🏃|顾 回头看 👀|汤 热水 ♨️|兵 兵器 ⚔️|闻 听见 👂|书 书信 ✉️'],
  ['议论与推理','论点 作者的主张 📢|论据 支撑主张的材料 📜|论证 说明理由如何支撑观点 🧩|反驳 指出对方观点的不足 🔍|归纳 从个例概括规律 📊|演绎 从一般推到个别 🔻'],
  ['诗歌鉴赏','借景抒情 寄情于景 🌙|托物言志 借物表达志向 🎋|用典 引用古事古语 📖|对偶 字数相等结构相称 ⚖️|以动衬静 用动态突出宁静 🍃|虚实结合 想象和实景交织 💭'],
  ['逻辑辨析','以偏概全 由少数推出全体 🧺|偷换概念 中途改变词义 🔀|循环论证 用结论本身作理由 🔁|非黑即白 忽略其他可能 ⚫|诉诸人身 攻击发言者而非观点 👤|因果倒置 颠倒原因与结果 ↩️'],
  ['研究与写作','引述 标明出处引用原话 📜|转述 用自己的话复述来源 🗣️|综述 综合梳理已有研究 🗂️|限定 标明结论适用范围 📐|让步 承认对方部分合理 🤝|反证 从相反假设推出矛盾 🔄']
);
const topics={...CATEGORIES};
chineseSets.forEach(([label,text],n)=>topics['zh'+n]={label,words:parseSet(text)});
for (const [topic,group] of Object.entries(topics)) {
  group.words.forEach(word=>{
    word.subject=topic.startsWith('zh')?'zh':'en';
    word.topic=topic;
    word.key=topic+':'+word.e;
    word.label=word.e+' · '+word.z;
  });
}
// Collect canonical words before adding themed views that share the same records.
const vocabulary=Object.values(topics).flatMap(t=>t.words);
topics.construction={label:'工程车',words:constructionVehicles};
const roadVehicles=topics.vehicles.words.filter(w=>w.id && !constructionVehicles.includes(w));
topics.cars={label:'小汽车',words:roadVehicles};
const playgrounds={
  construction:{title:'工程车乐园',scene:'work',list:'我的车库',action:'🛠 做什么',quiz:'找车'},
  cars:{title:'小汽车乐园',scene:'road',list:'我的车队',action:'🚦 做什么',quiz:'找车'},
  animals:{title:'动物乐园',scene:'forest',list:'动物朋友',action:'🐾 小秘密',quiz:'找动物'}
};
const byKey=new Map(vocabulary.map(w=>[w.key,w]));
function allViews() {
  const views=Progress.views();
  for(const old of Progress.read('babyEnglishLog_v2',[])) {
    const word=vocabulary.find(w=>w.subject==='en' && w.z===old.zh &&
      (w.e===old.en || (old.en==='Hot balloon' && w.e==='Hot air balloon')));
    if(word && !views[word.key]) views[word.key]={label:word.label,at:Date.parse(old.date+'T12:00')||0,count:1};
  }
  return views;
}

// A group is a view of existing words, so a quiz never creates a second progress key.
const collections={
  cars:{
    family:['🚗 出游','car suv pickup convertible camper race'],
    street:['🅿️ 常见车型','electric sedan hatchback minivan offroad sports'],
    ride:['🚌 载客','bus school double coach taxi van minibus shuttle'],
    help:['🚒 服务','police fire ambulance tow sweeper garbage ladder'],
    delivery:['📦 运送','truck tanker mail icecream food carrier cold courier moving']
  },
  construction:{
    dig:['⛏️ 挖土','excavator dozer loader drill backhoe breaker tractor mini wheeled skid'],
    road:['🛣️ 修路','roller paver grader milling water liner saw plow fog'],
    build:['🏗️ 建楼','crane tower scissor bucket pump pile crawler'],
    haul:['📦 搬运','dump mixer forklift flatbed log tele grab knuckle']
  },
  animals:{
    farm:['🐮 身边','Cat Dog Rabbit Duck Pig Cow Horse Sheep Hamster Mouse Goat Chicken Rooster Goose Donkey Chick Puppy Kitten Ox Water_buffalo'],
    wild:['🦁 大个子','Lion Elephant Tiger Giraffe Zebra Rhino Hippo Camel Kangaroo Gorilla Leopard Bear Polar_bear Orangutan'],
    woods:['🌳 林间','Monkey Panda Fox Wolf Deer Koala Squirrel Hedgehog Bat Snake Lizard'],
    water:['🐬 水边','Frog Fish Crocodile Turtle Crab Whale Dolphin Shark Octopus Squid Seal Jellyfish Lobster Shrimp Otter Beaver Blowfish'],
    birds:['🦉 鸟类','Bird Penguin Owl Eagle Parrot Peacock Flamingo Swan Turkey Dove Crow'],
    tiny:['🐝 小不点','Butterfly Bee Snail Ant Ladybug Spider Mosquito Fly Worm Cricket Beetle']
  }
};
function collection(topic,group){
  const {words,label}=topics[topic];
  const groups=collections[topic];
  if(!groups || !Object.hasOwn(groups,group)) return {words,label,group:''};
  const [name,ids]=groups[group];
  const members=new Set(ids.split(' ').map(s=>s.replaceAll('_',' ')));
  return {words:words.filter(w=>members.has(w.id||w.e)),label:label+' · '+name,group};
}
