// Base-form phrases double as listening prompts and clues. Keys match the existing word bank.
const actions={
  Cat:'purr when I feel happy', Dog:'bark and follow a smell', Bear:'catch fish with my big paws',
  Rabbit:'hop and wiggle my long ears', Frog:'jump from a leaf into a pond', Lion:'roar like a king',
  Elephant:'pick up a branch with my trunk', Duck:'quack and paddle across a pond',
  Fish:'breathe through my gills under water', Penguin:'slide on my belly on the ice',
  Pig:'dig in the mud with my round nose', Cow:'say moo and give milk', Horse:'carry a rider on my back',
  Sheep:'grow a thick coat of wool', Monkey:'swing from branch to branch',
  Tiger:'hide my stripes in tall grass', Panda:'hold bamboo in my black paws',
  Giraffe:'reach leaves with my very long neck', Crocodile:'float like a log with my eyes above water',
  Turtle:'hide inside my hard shell', Bird:'build a nest with twigs', Butterfly:'open my colorful wings after growing from a caterpillar',
  Bee:'buzz from flower to flower to collect nectar', Snail:'carry my spiral shell on my back',
  Crab:'walk sideways and wave my claws', Whale:'blow a tall cloud of mist through my blowhole',
  Fox:'wrap my bushy red tail around me', Wolf:'howl to call my pack', Deer:'run through the woods on slender legs',
  Koala:'sleep in a tree and eat eucalyptus leaves', Hamster:'store food in my cheeks', Mouse:'squeeze through tiny holes with my long tail behind me',
  Goat:'climb rocky hills on my hooves', Chicken:'scratch the ground and lay eggs', Rooster:'crow to wake up the farm',
  Goose:'honk and fly in a V', Donkey:'bray and move my long ears', Zebra:'run with a herd in my black and white stripes',
  Rhino:'dig in the ground with the horn on my nose', Hippo:'open my huge mouth while resting in a river',
  Camel:'cross a desert with a hump on my back', Kangaroo:'carry my baby in a pouch and hop',
  Gorilla:'walk on my knuckles', Leopard:'carry food up a tree in my spotted coat', Squirrel:'hide nuts and leap between trees',
  Hedgehog:'roll up into a spiky ball', Bat:'fly at night and sleep upside down', Snake:'slide along without legs',
  Lizard:'run on four short legs and bask on a rock', Owl:'turn my head far around and hunt at night',
  Eagle:'soar high and spot prey far below', Parrot:'copy words with my curved beak', Peacock:'open my tail like a colorful fan',
  Flamingo:'stand on one long leg in my pink feathers', Swan:'glide across a lake with my long curved neck',
  Dolphin:'click to find food and leap out of the sea', Shark:'grow new rows of sharp teeth', Octopus:'grip rocks with eight arms',
  Squid:'shoot through the water with two long tentacles trailing behind', Seal:'feel the water move with my whiskers',
  Jellyfish:'drift like a tiny umbrella in the sea', Lobster:'shed my hard shell as I grow bigger claws',
  Shrimp:'flick my small curved body backward', Ant:'march in a line to carry crumbs',
  Ladybug:'hide my wings under a red spotted cover', Spider:'spin silk with my eight legs around me',
  car:'take a family for a drive', school:'pick up children for school', bus:'carry many people from stop to stop',
  truck:'deliver boxes in my large cargo box', fire:'bring hoses and ladders to a fire', ambulance:'take sick people to the hospital',
  police:'carry officers on patrol', taxi:'take a passenger to an address for a fare', van:'carry boxes behind sliding doors',
  garbage:'empty bins and collect trash', race:'race around a track', suv:'carry camping gear in my tall body',
  convertible:'open my roof on a sunny day', pickup:'carry tools in an open bed behind my cab',
  camper:'give travelers a bed and a kitchen', double:'carry passengers on two floors',
  coach:'carry travelers and luggage between cities', tow:'pull a broken car to a garage', sweeper:'clean the street with spinning brushes',
  tanker:'carry liquids inside a round tank', mail:'collect letters from mailboxes', icecream:'sell frozen treats in cones',
  carrier:'carry cars on two decks', food:'cook and sell hot meals through my window',
  excavator:'dig a deep hole with my long arm', dump:'tip my bed to unload rocks', mixer:'turn my drum to mix concrete',
  dozer:'push soil with a wide blade in front', crane:'lift heavy beams with a hook on my boom',
  roller:'press a new road flat with my heavy drum', loader:'scoop sand into a truck with my front bucket',
  forklift:'lift boxes on two metal forks', drill:'turn a drill to make deep holes', tower:'lift materials above a building from a tall tower',
  backhoe:'dig at the back and load at the front', breaker:'break rocks with my pointed hammer',
  paver:'spread hot asphalt across a road', grader:'level the soil with a blade under my belly',
  milling:'cut away an old road surface with my toothed drum', water:'spray water to keep dust down',
  liner:'paint traffic lines on the road', scissor:'raise a platform on crossed metal bars',
  bucket:'lift a worker in a basket to fix a streetlight', pump:'send concrete through a long folding pipe',
  pile:'drive long posts into the ground', flatbed:'carry machines on a long flat deck', log:'hold logs between tall posts',
  tele:'reach high shelves with forks on a long arm',
  Chick:'peck my way out of an egg on the farm',Puppy:'grow into a dog',Kitten:'grow into a cat',Ox:'pull a plow with my strong shoulders',
  Turkey:'spread my tail and gobble',Dove:'coo and flap my wings',Crow:'hide food with my black beak',
  'Polar bear':'swim between sheets of ice with my big paws','Water buffalo':'cool off in a muddy pond with my wide horns',
  Orangutan:'swing my long orange arms in the trees',Otter:'paddle with my webbed feet',Beaver:'build a dam with branches',
  Blowfish:'puff up like a ball',Mosquito:'buzz near your ear with my long thin legs',Fly:'walk on a window with my sticky feet',
  Worm:'make tunnels through the soil',Cricket:'rub my wings together to chirp',Beetle:'protect my wings under hard covers',
  mini:'dig in narrow gardens',wheeled:'drive on tires and dig trenches',grab:'grab logs with a big claw',
  crawler:'lift heavy beams from a base with tracks',knuckle:'load my own bed with a folding crane',skid:'turn in a tight spot with my little bucket',
  saw:'cut pavement with a round blade',plow:'push snow off a road',fog:'spray a mist to settle dust',
  electric:'use a battery and a motor to drive',sedan:'carry bags in a separate trunk',hatchback:'lift my rear door to load shopping bags',
  minivan:'take a large family on a trip',offroad:'drive over rocks with my high wheels',sports:'turn around a bend with a low body',
  minibus:'carry a small group through narrow streets',shuttle:'take visitors around a park',
  cold:'keep milk cool on the road',courier:'deliver parcels to homes',moving:'move a sofa to a new home',ladder:'extend a tall ladder for firefighters',
  tractor:'pull a plow on a farm', Train:'carry passengers in cars along tracks', Bicycle:'roll on two wheels when you pedal',
  Motorcycle:'use an engine to travel on two wheels', Helicopter:'hover in the air with spinning blades',
  Airplane:'fly high with two long wings', Rocket:'carry astronauts into space', Ship:'carry cargo across the ocean',
  Submarine:'travel deep under the sea', Scooter:'roll forward when you push with one foot',
  'Cable car':'hang from a cable above a valley', Sailboat:'catch wind in my sails', 'Hot air balloon':'rise with hot air inside my colorful balloon'
};

const levelNames=['听词认图','听词跟读','听指令','简单句','情景问答','线索推理','语境填空','短文理解'];
const levelGoals=['听一听，指认图片','看图说出单词','听指令，找到图片','跟读一句完整的话','听问题，用短句回答','根据特征找答案','联系前后句补全表达','读短文，提取信息并推断'];
levelNames.push('释义匹配','对比辨析','语境推断','纠正误读','条件推理','证据评估','论证边界');
levelGoals.push('根据英文释义识别概念','比较两组信息','联系现象推断含义','识别并修正错误解释','辨明假设与条件','评价证据和反例','论证取舍与局限');
const definitions=[
  ['Use a ruler to find the length.','Look for similarities and differences.','Write down what happened.','Say what may happen before testing.','Watch carefully for a change.','Do the same test again.'],
  ['Add the values and divide by their number.','Subtract the smallest value from the largest.','The value rises from 4 to 7.','The value falls from 9 to 2.','For every two red cars there are three blue ones.','We select a small group to study a larger one.'],
  ['This force resists sliding between two surfaces.','This attraction pulls a falling ball toward Earth.','This quantity specifies both speed and direction.','Objects resist changes in their motion.','This can be transferred as work or heat.','Divide the normal force by the area it acts on.'],
  ['The place where an organism lives.','An animal that hunts another for food.','An animal hunted for food.','Seasonal movement between regions.','A trait that helps survival or reproduction in a particular environment.','The variety of life within an ecosystem.'],
  ['A proposed explanation that can be tested.','A factor that can take different values.','The comparison group that does not receive the treatment being studied.','One run of an experiment.','Two quantities vary together, possibly due to a third factor.','A change in one factor actually produces a change in another.'],
  ['A position an author seeks to defend.','Measurements used to support or refute a position.','A premise taken for granted.','One case that disproves a universal statement.','A systematic distortion in how information is gathered.','A conclusion drawn from observations.'],
  ['A limit such as a fixed budget.','An early working version built for testing.','Improving one goal at the expense of another.','The ability to perform consistently under specified conditions.','The remaining doubt about the true value of an estimate.','Finding the best feasible solution for a defined objective.']
];
const places={
  Pencil:'write and draw with it',School:'go there to learn',Backpack:'carry books in it',Chair:'sit on it',
  Clock:'look at it to tell the time',Ruler:'measure a line with it',Scissors:'cut paper with them',
  Crayon:'color a picture with it',Notebook:'write notes in it',Door:'open it to enter a room',
  Hospital:'visit a doctor there',Bank:'save money there','Post office':'send a letter there',
  Hotel:'stay there on a trip',Station:'catch a train there',Airport:'board a plane there',
  Bridge:'cross a river on it',Castle:'see its towers and thick walls',Theater:'watch a play there',Stadium:'watch a football match there',
  Mountain:'climb to the top',Forest:'walk among the trees',Ocean:'sail across the waves',
  Desert:'see stretches of dry sand',Island:'see water on every side',Volcano:'see lava during an eruption',
  Earth:'live on this planet',Moon:'see it reflect sunlight at night',Star:'watch it twinkle at night',
  Lightning:'see a flash before hearing thunder'
};
const fruitClues=['has a core and can be red or green','has a yellow peel and a curved shape','has a thick orange peel and juicy sections',
 'grows in bunches on a vine','has tiny seeds on its red skin','has a thick green rind and juicy red flesh',
 'has fuzzy skin and a large stone','has sweet yellow flesh around a flat stone','is yellow and tastes sour',
 'has brown skin and green flesh with tiny black seeds','is small and red with a stone and a long stem',
 'has a spiky crown and rough skin','is wider at the bottom than at the top','has a hard brown shell with liquid inside',
 'is a tiny round blue fruit','has sweet pale flesh and seeds in the middle','has creamy green flesh and a large pit',
 'is often red and used to make pasta sauce'];
const colorObjects=['a ripe strawberry','a pumpkin','a banana','fresh grass','a clear sea','a bunch of purple grapes','a flamingo',
 'chocolate','a crow','fresh snow','a rain cloud','a gold medal','a silver coin','a clear morning sky','a young leaf','the deep sea','a rainbow'];
function article(noun){return (/^[aeiou]/i.test(noun)||noun==='SUV'?'an ':'a ')+noun;}
function lesson(w,g){
  if(w.subject!=='en'||g<2) return {line:w.e};
  const noun=w.e==='SUV'?'SUV':w.e.toLowerCase();
  const action=actions[w.id||w.e];
  const index=topics[w.topic].words.indexOf(w);
  let short,question,answer,clue,context;
  const definition=definitions[Number(w.topic.slice(5))-8]?.[index];
  if(definition){
    short=definition;question='What does this term mean?';answer=definition;clue=definition;context=w.e+'. '+definition;
  }else if(action){
    short='I see '+article(noun)+'.';
    question='What can '+article(noun)+' do?';
    answer='It can '+action.replace(/\bmy\b/g,'its').replace(/\bme\b/g,'it').replace('I feel','it feels').replace('I grow','it grows')+'.';
    clue='I can '+action+'.';
    context='Look at the '+noun+'. '+answer;
  }else if(places[w.e]){
    const item=['Earth','Moon'].includes(w.e)?'the '+noun:['Scissors','Lightning'].includes(w.e)?noun:article(noun);
    short='I see '+item+'.';question='What do you see?';answer=short;
    clue='You can '+places[w.e]+'.';context=short+' '+clue;
  }else if(w.topic==='fruits'){
    short='I have '+article(noun)+'.';question='What do you have?';answer=short;
    clue='This fruit '+fruitClues[index]+'.';context=short+' It '+fruitClues[index]+'.';
  }else if(w.topic==='colors'){
    short=w.e==='Rainbow'?'I see a rainbow.':'It is '+noun+'.';question=w.e==='Rainbow'?'What do you see?':'What color is it?';answer=short;
    clue='Think of '+colorObjects[index]+'.';context=clue+' '+short;
  }else if(w.topic==='numbers'){
    const number=noun==='hundred'?'one hundred':noun;
    const ordinal=['first','second','third'].includes(noun),size=['big','small'].includes(noun);
    const quantity=['many','few'].includes(noun);
    short=ordinal?'I came '+noun+' in the race.':size?'The ball is '+noun+'.':
      quantity?'I see '+noun+' stars.':'I see '+number+(noun==='one'?' duck.':' ducks.');
    question=ordinal?'How did you finish?':size?'How big is the ball?':quantity?'What do you see?':'How many ducks are there?';
    answer=short;clue=short;context=question+' '+short;
  }else if(w.topic==='body'){
    short='Point to your '+noun+'.';question='What should I point to?';answer=short;
    clue='Find your '+noun+' in the picture.';context='We are playing a game. '+short;
  }else if(w.topic==='family'){
    short='This is my '+noun+'.';if(['Child','Boy','Girl','Baby'].includes(w.e))short='I see '+article(noun)+'.';
    question='What do you see in the photo?';answer=short;clue=short;context='Look at this photo. '+short;
  }else if(['level1','level4'].includes(w.topic)){
    const activity=noun.replace('your hands','my hands');
    short='I can '+activity+'.';question='What can you do?';answer=short;
    clue='I want to '+activity+'.';context=clue+' '+short;
  }else if(w.topic==='level2'){
    short=(index<5?'It is ':'I am ')+noun+'.';question=index<5?'How is the weather?':'How do you feel?';answer=short;
    clue=short;context=question+' '+short;
  }else if(w.topic==='level0'){
    short='I see '+(['Milk','Water','Bread','Rice','Shoes'].includes(w.e)?noun:article(noun))+'.';
    question='What do you see?';answer=short;clue=short;context=question+' '+short;
  }else{
    short=w.topic==='greetings'?'I say, “'+w.e+'!”':w.e;
    question='What does Sam say?';answer=short;clue=short;context='Listen to Sam. '+short;
  }
  let passage;
  if(action){
    const plural=w.topic==='animals'?'animals':'vehicles';
    passage='Our class is making a book about '+plural+'. My page shows '+article(noun)+'. '+answer+' What title would you give this page?';
  }else passage='Here is a clue from Sam. '+context+' Which picture matches the clue?';
  const line=[w.e,w.e,'Find the picture for “'+w.e+'”.',short,question+' '+answer,context,context+' What clues helped you?',passage,
    context+' Explain this in your own words.',context+' Compare it with another example.',
    context+' Describe a situation where this matters.',context+' What detail might someone misunderstand?',
    context+' Under what conditions would this example apply?',context+' What evidence could support your interpretation?',
    context+' Construct an argument using this expression, then state one limitation.'][g];
  return {line,short,question,answer,clue,context};
}

// For older children the prompt changes with the task, not just the number of choices.
function actionGap(word){
  if(word.topic==='animals') return 'Which animal am I? ____';
  if(word.topic==='vehicles') return 'Which machine am I? ____';
  if(word.topic==='fruits') return 'The fruit is ____.';
  return places[word.e]?'Which word fits? ____':'____';
}
function englishTask(word,choices,text,g){
  const l=lesson(word,g);
  const option=w=>({label:w.label,html:illustration(w)+(g<5?'<small>'+w.z+'</small>':'')});
  const words=()=>choices.map(w=>({label:w.label,html:w.e}));
  if(g>=8 || Number(word.topic.slice(5))>=8){
    if(text) return {prompt:word.e,instruction:'选择对应的英文描述',audio:[word.e],
      options:choices.map(w=>({label:w.label,html:lesson(w,g).clue}))};
    const other=lesson(choices[1],g);
    const cue=[l.clue,'A: '+other.clue+' B: '+l.clue+' Identify B.',
      'A field note reads: “'+l.clue+'” What does it describe?',
      'A label was attached to this note by mistake: “'+other.clue+'” The correct note is “'+l.clue+'” Which label fits the correction?',
      'Include an entry only if it matches the following description: “'+l.clue+'” Which entry qualifies?',
      'Source A: “'+l.clue+'” Source B: “'+other.clue+'” Which entry is supported by A rather than B?',
      'An editor rejects this description: “'+other.clue+'” and retains this one: “'+l.clue+'” Which heading is justified by the retained evidence?'][Math.max(0,g-8)];
    return {prompt:cue,instruction:'根据描述选词或句子',audio:[cue],options:words()};
  }
  if(text&&g===2) return {prompt:illustration(word),instruction:'看图选词',audio:['选出对应的词'],options:words()};
  if(text){
    return {prompt:illustration(word),audio:['选择描述图片的句子'],instruction:'看图选句',
      options:choices.map(w=>({label:w.label,html:lesson(w,g).short}))};
  }
  if(g===4){
    return {prompt:l.question+' '+l.answer,instruction:'听对话，找图片',audio:[l.question,l.answer],options:choices.map(option)};
  }
  if(g===5) return {prompt:l.clue,instruction:'听线索，找图片',audio:[l.clue],options:choices.map(option)};
  if(g===6){
    const detail=actions[word.id||word.e]||places[word.e]||word.topic==='fruits';
    const clue=detail?l.clue:'Look at the picture. Choose the missing words.';
    const gap=actionGap(word);
    return {prompt:(detail?'':illustration(word))+clue+' '+gap,
      instruction:'联系上下文，补全句子',audio:[clue],options:detail?words():choices.map(w=>({label:w.label,html:lesson(w,g).short}))};
  }
  if(g===7){
    const [other]=shuffled(choices.slice(1));
    const second=lesson(other,g);
    const first=Math.random()<.5;
    const pair=first?[l,second]:[second,l];
    const story='Mia says, “'+pair[0].clue+'” Ben says, “'+pair[1].clue+'”';
    const ask=first?'What is Mia describing?':'What is Ben describing?';
    return {prompt:story+' '+ask,instruction:'读短文，判断线索对应的内容',audio:[story,ask],options:words()};
  }
  return {prompt:l.line,audio:[l.line],instruction:g===3?'听句子，选图片':'听一听，找一找',options:choices.map(option)};
}

// A short, self-contained passage for each school year in each themed world.
// Each row is a passage followed by three questions and their alternatives.
const readers={
  en:[
    ['Hi! I am May. This is my bag. It is red.',['Who is speaking?','May','Ben'],['What is red?','A bag','A pen'],['What color is the bag?','Red','Blue']],
    ['“Can you play ball, Leo?” “Yes, but I have no ball.” “Here is mine. Let’s play!”',['Who needs a ball?','Leo','His friend'],['Can Leo play?','Yes','No'],['What does his friend share?','A ball','A book']],
    ['Ming walks to school with Lin. They stop at a shop to buy two pencils. Lin gives one to Ming before class.',['Where are they going?','School','Home','A zoo'],['What do they buy?','Pencils','Books','Bags'],['How many pencils does Lin keep?','One','Two','Three']],
    ['At noon, dark clouds covered the playground. We moved our picnic into the classroom. A few minutes later, rain hit the windows. We ate our sandwiches and watched the drops race down the glass.',['Why did they move?','It looked like rain.','It was too hot.','They lost the food.'],['What happened first?','Clouds appeared.','Rain hit the glass.','They ate inside.'],['What did they watch?','Raindrops','A running race','Clouds of dust']],
    ['On Monday, Lin borrowed a book about the moon. She had seven days to return it. On Friday, her friend asked to borrow it for a week. Lin suggested that they read it together that afternoon instead.',['Why read together?','The book was due soon.','The book had no pictures.','The library was closed.'],['Who owns the book?','The lender','Lin','Her friend'],['What can we learn about Lin?','She wants to share and keep a promise.','She dislikes reading.','She has lost the book.']]
  ],
  animals:[
    ['I see a cat. It is small. It can jump.',['What do I see?','A cat','A pig'],['Is it big?','No','Yes'],['What can it do?','Jump','Fly']],
    ['“Where is my rabbit?” “Look under the chair!” “Oh, there it is. It has a carrot.”',['What is missing?','A rabbit','A toy'],['Where is it?','Under a chair','On a bed'],['What does it have?','A carrot','A fish']],
    ['A frog sits on a leaf. A fly lands nearby. The frog catches it with its tongue and jumps into the pond.',['What lands nearby?','A fly','A fish','A duck'],['What does “it” mean?','The fly','The pond','The leaf'],['Where does the frog go last?','Into the pond','Up a tree','Under a rock']],
    ['A penguin has wings, but it does not fly through the air. It uses its wings to move through water. When a fish swims past, the penguin dives after it.',['What helps it swim?','Its wings','Its beak','Its eyes'],['Why does it dive?','To catch food','To fly','To sleep'],['Which title fits?','Wings under Water','A Flying Fish','A Nest in a Tree']],
    ['At sunset, we saw bats leave a cave. A guide explained that many bats send out high sounds. When a sound hits an insect, it travels back to the bat. The shorter the wait, the closer the insect is.',['What comes back?','A sound','Light','A feather'],['Which insect is nearer?','The one with an earlier echo','The one with a later echo','Both must be far away'],['Why is this useful at night?','Bats can locate food in the dark.','Bats can make daylight.','Bats can grow wings.']]
  ],
  cars:[
    ['This is a bus. It is yellow. I go to school by bus.',['What do I see?','A bus','A van'],['What color is it?','Yellow','Green'],['Where do I go?','School','A farm']],
    ['“Where is our taxi?” “It is next to the bus.” “Can it take us home?” “Yes!”',['What are we waiting for?','A taxi','A train'],['Where is it?','Next to the bus','Behind a tree'],['Where are we going?','Home','School']],
    ['A blue car stops on a hill. Its engine will not start. A tow truck pulls it to a garage. The driver calls a taxi.',['What has stopped?','A blue car','A bus','A bike'],['Who moves the car?','A tow truck','A taxi','A van'],['What happens last?','The driver calls a taxi.','The engine stops.','The car goes uphill.']],
    ['A street sweeper cleans our street before breakfast. Later, a garbage truck empties the bins. Both keep our town clean, but only one uses spinning brushes on the road.',['Which comes first?','The sweeper','The garbage truck','A taxi'],['What do both do?','Keep the town clean','Carry people','Collect letters'],['Which uses brushes?','The sweeper','The garbage truck','Both']],
    ['Two buses leave the station at nine. The express bus takes twenty minutes and stops only at the museum. The local bus takes thirty minutes to get there, but it stops at the library first. Jo needs a book before meeting Kim at the museum.',['Which should Jo take?','The local bus','The express bus','Neither stops at the library'],['When does the express bus arrive?','9:20','9:30','9:50'],['What is the trade-off?','More stops but a longer trip','More stops and a shorter trip','No change in travel time']]
  ],
  construction:[
    ['This is an excavator. It has a long arm. It can dig.',['Which machine is it?','An excavator','A roller'],['Is the arm long?','Yes','No'],['What can it do?','Dig','Fly']],
    ['“What is in the dump truck?” “Sand.” “Where will it go?” “To the building site.”',['Which truck?','A dump truck','A fire truck'],['What does it carry?','Sand','Milk'],['Where is it going?','A building site','A school']],
    ['First, a loader fills a truck with sand. Next, the truck drives to the park. Finally, it tips its bed to empty the sand beside a new slide.',['Who fills the truck?','A loader','A roller','A crane'],['Where is the sand needed?','At the park','At the airport','At the shop'],['How does the truck unload?','It tips its bed.','It spins a drum.','It lifts a hook.']],
    ['The crew needs a smooth road. A paver spreads hot asphalt. A roller follows to press it flat. The crew waits until the road is ready before painting white lines.',['What goes before the roller?','The paver','The paint truck','A school bus'],['What does “it” refer to?','Asphalt','A wheel','Paint'],['What comes last?','Painting lines','Spreading asphalt','Pressing the surface']],
    ['A crew needs concrete on the third floor. A mixer brings it to the site, but the truck cannot drive upstairs. A pump sends the concrete through a pipe. When the pipe is too short, the crew adds another section before work continues.',['Why are two trucks needed?','They do different jobs.','They carry people.','One has no wheels.'],['What problem delays the work?','The pipe cannot reach.','The mixer is empty.','The road is closed.'],['What would a longer pipe change?','How far the concrete can travel','The color of the concrete','The height of the building']]
  ]
};
function reader(section){
  if(grade<3||!Object.hasOwn(readers,section)) return home();
  const [story,...rows]=readers[section][grade-3];
  const questions=rows.map(([ask,...choices],i)=>({
    subject:'en',key:'reader:'+section+':'+grade+':'+i,label:ask,expected:choices[0],
    prompt:story+' '+ask,instruction:grade<=4?'听故事，选答案':'阅读理解',audio:[story,ask],
    options:choices.map(label=>({label,html:label}))
  }));
  runPractice((playgrounds[section]?.title||'英语')+(grade<8?' · 小故事':' · 研读'),'语篇理解',questions,section);
}
