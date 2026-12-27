/* Sentence builder for the hiragana quiz.
   Each pattern picks words from the lists below, so new words added to a list show up in new sentences.
   In kana strings, "|" separates a word from its particle: "みず|を". Particles は/へ/を read wa/e/o. */
const HS=(()=>{
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let x=a.length-1;x>0;x--){const y=rnd(x+1);[a[x],a[y]]=[a[y],a[x]]}return a};

/* ---------- words ---------- */
const people=[['わたし','I'],['ともだち','my friend'],['せんせい','the teacher'],['はは','my mother'],['ちち','my father'],['いもうと','my younger sister'],['おとうと','my younger brother'],['あね','my older sister'],['あに','my older brother']];
const food=[['ごはん','rice'],['さかな','fish'],['りんご','an apple'],['たまご','an egg'],['やさい','vegetables'],['おにぎり','a rice ball'],['みかん','a mandarin orange'],['おかし','sweets']];
const drink=[['みず','water'],['おちゃ','tea'],['ぎゅうにゅう','milk'],['おさけ','sake']];
const goods=[['くつ','shoes'],['ぼうし','a hat'],['かばん','a bag'],['きっぷ','a ticket'],['はな','flowers'],['かさ','an umbrella'],['じしょ','a dictionary'],['とけい','a watch']];
const home=['いえ','at home'],park=['こうえん','in the park'],school=['がっこう','at school'],lib=['としょかん','at the library'];
/* stem, base, -s, past, objects, places where it makes sense */
const verbs=[
 ['たべ','eat','eats','ate',food,[home,park,school]],
 ['のみ','drink','drinks','drank',drink,[home,park,school]],
 ['よみ','read','reads','read',[['ほん','a book'],['しんぶん','the newspaper'],['ざっし','a magazine'],['てがみ','a letter']],[home,park,school,lib]],
 ['かき','write','writes','wrote',[['てがみ','a letter'],['にっき','a diary entry'],['かんじ','kanji']],[home,school,lib]],
 ['かい','buy','buys','bought',goods,[['みせ','at a shop'],['えき','at the station'],['くうこう','at the airport']]],
 ['つくり','make','makes','made',[['ゆうはん','dinner'],['おにぎり','a rice ball'],['おべんとう','a boxed lunch']],[home,school]],
 ['きき','listen to','listens to','listened to',[['おんがく','music'],['うた','a song']],[home,park,school]],
 ['み','watch','watches','watched',[['えいが','a movie'],['はなび','fireworks']],null],
 ['ならい','learn','learns','learned',[['にほんご','Japanese'],['えいご','English'],['かんじ','kanji']],[school,lib]]
];
const near=[['がっこう','to school'],['びょういん','to the hospital'],['えき','to the station'],['うみ','to the sea'],['やま','to the mountains'],['こうえん','to the park'],['としょかん','to the library'],['ぎんこう','to the bank'],['くうこう','to the airport'],['ほんや','to the bookstore']];
const far=[['にほん','to Japan'],['とうきょう','to Tokyo'],['きょうと','to Kyoto'],['ほっかいどう','to Hokkaido']];
const rides=[['でんしゃ','by train'],['じてんしゃ','by bicycle'],['くるま','by car'],['ちかてつ','by subway']];
const farRides=[['しんかんせん','by bullet train'],['ひこうき','by plane']];
const past=[['きのう','yesterday'],['せんしゅう','last week']];
const future=[['あした','tomorrow'],['こんばん','tonight'],['らいしゅう','next week']];
const habit=[['まいにち','every day'],['まいあさ','every morning'],['まいしゅう','every week']];
const days=[['げつようび','Monday'],['かようび','Tuesday'],['すいようび','Wednesday'],['もくようび','Thursday'],['きんようび','Friday'],['どようび','Saturday'],['にちようび','Sunday']];
const months=[['いちがつ','January'],['にがつ','February'],['さんがつ','March'],['しがつ','April'],['ごがつ','May'],['ろくがつ','June'],['しちがつ','July'],['はちがつ','August'],['くがつ','September'],['じゅうがつ','October'],['じゅういちがつ','November'],['じゅうにがつ','December']];
const animals=[['ねこ','cat'],['いぬ','dog'],['とり','bird'],['うさぎ','rabbit'],['さる','monkey']];
const things=[['かぎ','key'],['さいふ','wallet'],['でんわ','phone'],['じしょ','dictionary'],['とけい','watch'],['ぼうし','hat']];
const spots=[['つくえ|の','うえ|に','on the desk'],['かばん|の','なか|に','in the bag'],['いす|の','した|に','under the chair'],['はこ|の','なか|に','in the box'],['まど|の','ちかく|に','near the window'],['つくえ|の','した|に','under the desk']];
const A={red:['あかい','red'],blue:['あおい','blue'],nw:['あたらしい','new'],old:['ふるい','old'],big:['おおきい','big'],small:['ちいさい','small'],exp:['たかい','expensive'],cheap:['やすい','cheap'],heavy:['おもい','heavy'],fun:['おもしろい','interesting'],hard:['むずかしい','difficult'],wide:['ひろい','spacious'],lit:['あかるい','bright'],quiet:['しずか','quiet'],pretty:['きれい','beautiful'],busy:['にぎやか','lively'],yum:['おいしい','delicious'],sweet:['あまい','sweet'],cute:['かわいい','cute'],famous:['ゆうめい','famous']};
const described=[
 ['くるま','car',[A.red,A.blue,A.nw,A.old,A.exp,A.small]],['かばん','bag',[A.heavy,A.nw,A.exp,A.cheap,A.big]],['ほん','book',[A.fun,A.hard,A.nw,A.old,A.heavy]],
 ['へや','room',[A.wide,A.lit,A.quiet,A.small]],['まち','town',[A.quiet,A.pretty,A.busy,A.famous,A.old]],['りんご','apple',[A.yum,A.sweet,A.red,A.big]],
 ['はな','flower',[A.pretty,A.red,A.small]],['いぬ','dog',[A.cute,A.big,A.small]],['やま','mountain',[A.famous,A.pretty,A.big]],['えいが','movie',[A.fun,A.famous,A.nw,A.old]],['おてら','temple',[A.old,A.famous,A.quiet,A.pretty]]];
const which=[['この','this',''],['その','that',''],['あの','that',' over there']];
const likes=[['ねこ','cats'],['いぬ','dogs'],['おんがく','music'],['えいが','movies'],['りょこう','travel'],['さかな','fish'],['おちゃ','tea'],['うみ','the sea'],['はな','flowers'],['でんしゃ','trains']];
const wants=[['くつ','shoes'],['かばん','bag','a'],['ぼうし','hat','a'],['とけい','watch','a'],['じてんしゃ','bicycle','a'],['くるま','car','a'],['じしょ','dictionary','a']];

/* ---------- patterns: p(slot,list) picks a word ---------- */
const cap=s=>s[0].toUpperCase()+s.slice(1);
const isI=w=>w[1]==='I';
function tense(p,who,v){ /* v: [stem,base,-s,past]; returns time chunk, verb kana, English parts */
  const t=p('tense',['plain','plain','not','past','past','future','future','habit']);
  const tm=t==='past'?p('time',past):t==='future'?p('time',future):t==='habit'?p('time',habit):null;
  const en=t==='past'?v[3]:t==='future'?'will '+v[1]:t==='not'?(isI(who)?"don't ":"doesn't ")+v[1]:isI(who)?v[1]:v[2];
  return{tm,kana:v[0]+(t==='past'?'ました':t==='not'?'ません':'ます'),en,end:tm?' '+tm[1]:''};
}
const go=['いき','go','goes','went'];
const patterns=[
 p=>{const who=p('who',people),v=p('verb',verbs),o=p('obj',v[4]),t=tense(p,who,v);
   return[[t.tm&&t.tm[0],who[0]+'|は',o[0]+'|を',t.kana],`${who[1]} ${t.en} ${o[1]}${t.end}.`]},
 p=>{const v=p('verb',verbs.filter(x=>x[5])),o=p('obj',v[4]),pl=p('place',v[5]),t=tense(p,people[0],v);
   return[[t.tm&&t.tm[0],pl[0]+'|で',o[0]+'|を',t.kana],`I ${t.en} ${o[1]} ${pl[1]}${t.end}.`]},
 p=>{const who=p('who',people),pl=p('place',near.concat(far)),t=tense(p,who,go);
   return[[t.tm&&t.tm[0],who[0]+'|は',pl[0]+'|へ',t.kana],`${who[1]} ${t.en} ${pl[1]}${t.end}.`]},
 p=>{const f=p('far',[0,0,1]),r=p('ride',f?farRides:rides),pl=p('place',f?[far[1],far[3]]:near.slice(0,8)),t=tense(p,people[0],go);
   return[[t.tm&&t.tm[0],r[0]+'|で',pl[0]+'|へ',t.kana],`I ${t.en} ${pl[1]} ${r[1]}${t.end}.`]},
 p=>{const d=p('day',days),who=p('who',people.slice(1)),pl=p('place',near.concat(far));
   return[[d[0]+'|に',who[0]+'|と',pl[0]+'|へ','いきます'],`I will go ${pl[1]} with ${who[1]} on ${d[1]}.`]},
 p=>{const a=p('animal',animals),pl=p('place',[['にわ','in the garden'],['いえ','in the house'],['こうえん','in the park'],['やま','in the mountains']]);
   return[[a[0]+'|は',pl[0]+'|に','います'],`The ${a[1]} is ${pl[1]}.`]},
 p=>{const a=p('thing',things),s=p('spot',spots);
   return[[a[0]+'|は',s[0],s[1],'あります'],`The ${a[1]} is ${s[2]}.`]},
 p=>{const w=p('which',which),n=p('noun',described),a=p('adj',n[2]),q=p('ask',[0,0,1]);
   return[[w[0],n[0]+'|は',a[0]+'|です'+(q?'|か':'')],q?`Is ${w[1]} ${n[1]}${w[2]} ${a[1]}?`:`${w[1]} ${n[1]}${w[2]} is ${a[1]}.`]},
 p=>{const who=p('who',people),x=p('like',likes);
   return[[who[0]+'|は',x[0]+'|が','すき|です'],`${who[1]} ${isI(who)?'like':'likes'} ${x[1]}.`]},
 p=>{const a=p('adj',[A.nw,A.red,A.blue,A.big,A.small]),x=p('want',wants);
   return[[a[0],x[0]+'|が','ほしい|です'],`I want ${x[2]?x[2]+' ':''}${a[1]} ${x[1]}.`]},
 p=>{const pl=p('place',near.concat(far)),who=p('who',people.slice(1));
   return[[who[0]+'|と',pl[0]+'|へ','いきたい|です'],`I want to go ${pl[1]} with ${who[1]}.`]},
 p=>{const v=p('verb',verbs),o=p('obj',v[4]),pl=v[5]&&p('withPlace',[0,1])?p('place',v[5]):null;
   return[['いっしょに',pl&&pl[0]+'|で',o[0]+'|を',v[0]+'ましょう'],`Let's ${v[1]} ${o[1]} together${pl?' '+pl[1]:''}.`]},
 p=>{const who=p('who',people),m=p('month',months);
   return[[who[0]+'|の','たんじょうび|は',m[0]+'|です'],`${isI(who)?'my':who[1]+"'s"} birthday is in ${m[1]}.`]}
];
function run(k,fixed,redo){
  const picks={},p=(slot,list)=>{
    let v;
    if(slot in fixed&&list.includes(fixed[slot])&&!redo.includes(slot))v=fixed[slot];
    else{const other=slot in fixed?list.filter(x=>x!==fixed[slot]):list;v=(other.length?other:list)[rnd((other.length?other:list).length)]}
    return picks[slot]=v};
  const[c,en]=patterns[k](p),chunks=c.filter(Boolean);
  return{k,picks,chunks,kana:chunks.map(text).join(' ')+'。',ro:line(chunks.map(romaji)),en:cap(en)};
}
const make=k=>run(k===undefined?rnd(patterns.length):k,{},[]);

/* ---------- kana to romaji ---------- */
const R={};
[['','あいうえお','a i u e o'],['','かきくけこ','ka ki ku ke ko'],['','さしすせそ','sa shi su se so'],['','たちつてと','ta chi tsu te to'],['','なにぬねの','na ni nu ne no'],['','はひふへほ','ha hi fu he ho'],['','まみむめも','ma mi mu me mo'],['','やゆよ','ya yu yo'],['','らりるれろ','ra ri ru re ro'],['','わをん','wa o n'],['','がぎぐげご','ga gi gu ge go'],['','ざじずぜぞ','za ji zu ze zo'],['','だぢづでど','da ji zu de do'],['','ばびぶべぼ','ba bi bu be bo'],['','ぱぴぷぺぽ','pa pi pu pe po']].forEach(([,k,r])=>r.split(' ').forEach((x,j)=>R[k[j]]=x));
const small={ゃ:'a',ゅ:'u',ょ:'o'};
function word(k){
  let o='',dbl=false;
  for(let j=0;j<k.length;j++){
    if(k[j]==='っ'){dbl=true;continue}
    let r=R[k[j]];const s=small[k[j+1]];
    if(s){r=/^(shi|chi|ji)$/.test(r)?r.slice(0,-1)+s:r.slice(0,-1)+'y'+s;j++}
    if(dbl){r=(r.startsWith('ch')?'t':r[0])+r;dbl=false}
    if(k[j]==='ん'&&/[あいうえおやゆよ]/.test(k[j+1]||''))r="n'";
    if(r==='u'&&/[ou]$/.test(o)){o=o.slice(0,-1)+(o.endsWith('o')?'ō':'ū');continue}
    if(r==='o'&&o.endsWith('o')){o=o.slice(0,-1)+'ō';continue}
    o+=r;
  }
  return o;
}
const part={は:'wa',へ:'e',を:'o'};
const text=c=>c.replace(/[|!]/g,'');
/* "!" marks a particle that is misread by its letter sound, used only in wrong answers */
const romaji=c=>c.split('|').map((s,j)=>s[0]==='!'?({は:'ha',へ:'he'})[s[1]]:j&&part[s]||word(s)).join(' ');
const line=a=>cap(a.join(' '))+'.';

/* ---------- wrong answers ---------- */
const alike={さ:'きち',き:'さ',ち:'さ',ね:'れわ',れ:'ね',わ:'ね',ぬ:'め',め:'ぬ',る:'ろ',ろ:'る',は:'ほ',ほ:'は',い:'り',り:'い',こ:'に',に:'こ',う:'ら',ら:'う',し:'つ',つ:'し',た:'な',な:'た',ま:'も',も:'ま',あ:'お',お:'あ',ぎ:'ざ',ざ:'ぎ',ば:'ぼぱ',ぱ:'ば',び:'ぴ',ぴ:'び',ぶ:'ぷ',ぷ:'ぶ',べ:'ぺ',ぼ:'ば',か:'が',が:'か',く:'ぐ',け:'げ',ご:'こ',じ:'し',で:'て',て:'で',ど:'と',と:'ど',げ:'け',す:'ず',ず:'す',ゃ:'ょ',ゅ:'ょ',ょ:'ゅ',や:'ゆ',よ:'ま',ひ:'び',せ:'ぜ',そ:'ぞ',み:'め',ん:''};
function slips(chunks){ /* every single-spot misreading as [chunk, position, length, replacement] */
  const out=[];
  chunks.forEach((c,x)=>{
    if(/^(です|か)$/.test(c))return;
    const stem=c.split('|')[0];
    [...stem].forEach((ch,j)=>{
      const n=stem[j+1];
      if(ch==='っ'){out.push([x,j,1,'']);return}
      if('ゃゅょ'.includes(n)&&n)return;
      if(/(ます|ました|ません|ましょう)$/.test(stem)&&j>=stem.search(/(ます|ました|ません|ましょう)$/))return;
      if(ch==='う'&&j&&/[おこそとのほもよろごぞどぼぽょくすつぬふむゆるぐずぶぷゅ]/.test(stem[j-1])){out.push([x,j,1,'']);return}
      [...(alike[ch]||'')].forEach(a=>out.push([x,j,1,a]));
    });
    const m=c.match(/\|(は|へ)$/);if(m)out.push([x,c.length-1,1,'!'+m[1]]);
  });
  return out;
}
const apply=(chunks,edits)=>{const a=chunks.slice();
  edits.slice().sort((p,q)=>q[1]-p[1]).forEach(([x,j,l,r])=>a[x]=a[x].slice(0,j)+r+a[x].slice(j+l));return line(a.map(romaji))};
/* Two slips give three wrong answers: first, second, both. Each spot is then right in half the options, so you can't spot the answer by comparing them. */
function misread(s){
  const all=shuffle(slips(s.chunks));
  for(const a of all)for(const b of all){
    if(a[0]===b[0]&&Math.abs(a[1]-b[1])<2)continue;
    const o=[apply(s.chunks,[a]),apply(s.chunks,[b]),apply(s.chunks,[a,b])];
    if(new Set([s.ro,...o]).size===4)return o;
  }
  throw Error('no misreadings for '+s.kana);
}
function mismean(s){
  const slots=Object.keys(s.picks),got=new Set([s.en]);
  for(let t=0;got.size<4&&t<500;t++){
    const n=t%3===2?2:1;got.add(run(s.k,s.picks,shuffle(slots).slice(0,n)).en);
  }
  got.delete(s.en);return[...got];
}
return{patterns,make,misread,mismean,romaji,text,shuffle};
})();
if(typeof module!=='undefined')module.exports=HS;
