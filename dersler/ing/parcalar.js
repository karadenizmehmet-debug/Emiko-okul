/* Ders Rotası 6 · Hazırlayan: Mehmet Karadeniz, 2026-2027 */
/* ====================== İNGİLİZCE · ETKİLEŞİMLİ PARÇALAR ====================== */

/* Ortak: çoktan seçmeli kart dizisi [soru, seçenekler, doğru, açıklama] */
const ingKartlar=(el,K,bas)=>{
  let i=0,dogru=0;
  const ciz=()=>{
    if(i>=K.length){el.innerHTML=`<p><b>${dogru} / ${K.length}</b> doğru. ${dogru===K.length?"Great job! Hepsini bildin.":"Yanlışlarını tekrar dene."}</p><div class="ctrls"><button class="btn" data-r>Baştan başla</button></div>`;
      $("[data-r]",el).onclick=()=>{i=0;dogru=0;ciz()};return}
    const k=K[i];
    el.innerHTML=`<div class="meta"><span>${bas} · ${i+1} / ${K.length}</span></div><p style="font-size:1.05rem">${k[0]}</p>
    <div class="bank">${k[1].map((o,n)=>`<button class="chip" data-n="${n}">${o}</button>`).join("")}</div><p class="ingSonuc" aria-live="polite"></p>`;
    $$("[data-n]",el).forEach(b=>b.onclick=()=>{
      const n=+b.dataset.n,ok=n===k[2];if(ok)dogru++;
      $$("[data-n]",el).forEach(x=>{x.disabled=true;if(+x.dataset.n===k[2])x.style.borderWidth="3px"});
      b.style.background=ok?"var(--good,#2e8b57)":"var(--bad,#c0392b)";b.style.color="#fff";
      $(".ingSonuc",el).innerHTML=`<b>${ok?"Correct!":"Olmadı."}</b> ${k[3]} <button class="btn" data-s style="margin-left:8px">Sonraki →</button>`;
      $("[data-s]",el).onclick=()=>{i++;ciz()}});
  };ciz();
};

/* 1) Okuldaki görevler */
W.ingGorev=el=>ingKartlar(el,[
  ["I feel sick. Who helps me?",["the librarian","the school nurse","the principal"],1,"Hasta öğrenciye school nurse yardım eder."],
  ["Who manages the school?",["the principal","the caretaker","the class president"],0,"Okulu yöneten kişi principal'dır."],
  ["Who takes care of the books?",["the counsellor","the librarian","the student on duty"],1,"Kitaplardan librarian sorumludur."],
  ["Who keeps the school clean and safe?",["the caretaker","the nurse","the counsellor"],0,"Okulu temiz ve güvenli tutan caretaker'dır."],
  ["I have a problem with my friend. Who gives me advice?",["the school counsellor","the librarian","the caretaker"],0,"Rehber öğretmen (counsellor) dinler ve tavsiye verir."],
  ["Who speaks for the class at meetings?",["the class president","the principal","the nurse"],0,"Sınıfı temsil eden class president'tır."]
],"Who is it?");

/* 2) at / on / in */
W.ingEdat=el=>ingKartlar(el,[
  ["Lessons start ___ 8.30.",["at","on","in"],0,"Saatlerden önce at."],
  ["We have a flag ceremony ___ Mondays.",["at","on","in"],1,"Günlerden önce on."],
  ["I do my homework ___ the evening.",["at","on","in"],2,"Günün bölümlerinden önce in."],
  ["We celebrate Republic Day ___ 29th October.",["at","on","in"],1,"Tarihlerden önce on."],
  ["We have lunch ___ noon.",["at","on","in"],0,"at noon, at night kalıptır."],
  ["Teachers' Day is ___ November.",["at","on","in"],2,"Aylardan önce in."]
],"Edatı seç");

/* 3) Millî günler */
W.ingGunler=el=>ingKartlar(el,[
  ["29th October",["Victory Day","Republic Day","Teachers' Day"],1,"29 Ekim Cumhuriyet Bayramı: Republic Day."],
  ["23rd April",["National Sovereignty and Children's Day","Youth and Sports Day","Victory Day"],0,"23 Nisan Ulusal Egemenlik ve Çocuk Bayramı."],
  ["10th November",["Republic Day","Atatürk Commemoration Day","Children's Day"],1,"10 Kasım Atatürk'ü anma günüdür."],
  ["30th August",["Victory Day","Teachers' Day","Republic Day"],0,"30 Ağustos Zafer Bayramı: Victory Day."],
  ["24th November",["Children's Day","Victory Day","Teachers' Day"],2,"24 Kasım Öğretmenler Günü."],
  ["19th May",["Commemoration of Atatürk, Youth and Sports Day","Democracy Day","Republic Day"],0,"19 Mayıs Atatürk'ü Anma, Gençlik ve Spor Bayramı."]
],"Which day is it?");

/* 4) -s / -es / -ies */
W.ingSEki=el=>ingKartlar(el,[
  ["She ___ to school by bus. (go)",["go","goes","gos"],1,"-o ile biten fiil -es alır: goes."],
  ["My brother ___ English every day. (study)",["studys","studies","study"],1,"Sessiz harf + y → ies: studies."],
  ["They ___ football after school. (play)",["play","plays","playes"],0,"They ile fiil yalın kalır."],
  ["The caretaker ___ the doors. (fix)",["fixs","fix","fixes"],2,"-x ile biten fiil -es alır."],
  ["Ali ___ lunch at 12.10. (have)",["haves","has","have"],1,"He ile have → has."],
  ["Elif doesn't ___ the board. (clean)",["cleans","clean","cleaning"],1,"doesn't'tan sonra fiil yalın kalır."],
  ["___ your teacher give homework? (do / does)",["Do","Does","Is"],1,"He / she / it sorusu Does ile kurulur."]
],"Present simple");

/* 5) Sıklık ölçer: zarfı seç, cümle ve yüzde değişsin */
W.ingSiklik=el=>{
  const Z=[["always",100,"her zaman"],["usually",90,"genellikle"],["often",70,"sık sık"],["sometimes",50,"bazen"],["rarely",10,"nadiren"],["never",0,"asla"]];
  const C=[["I","pack my bag at night.",false],["Elif","waters the plants.",false],["We","go to the library.",false],["Kerem","is late for school.",true]];
  let z=0,c=0;
  const ciz=()=>{
    const [ad,yuzde,tr]=Z[z],[o,devam,be]=C[c];
    const cumle=be?`${o} ${devam.split(" ")[0]} <b>${ad}</b> ${devam.split(" ").slice(1).join(" ")}`:`${o} <b>${ad}</b> ${devam}`;
    el.innerHTML=`<div class="bank">${C.map((x,n)=>`<button class="chip" data-c="${n}" ${n===c?'style="border-width:3px"':""}>${x[0]} …</button>`).join("")}</div>
    <div class="bank" style="margin-top:8px">${Z.map((x,n)=>`<button class="chip" data-z="${n}" ${n===z?'style="border-width:3px"':""}>${x[0]}</button>`).join("")}</div>
    <div style="margin:14px 0 6px;height:14px;border-radius:8px;background:var(--surface2);overflow:hidden"><i style="display:block;height:100%;width:${Math.max(yuzde,2)}%;background:var(--d-ing);transition:width .3s"></i></div>
    <p style="font-size:1.15rem">${cumle}</p><p style="color:var(--muted)">${yuzde}% · ${tr}${be?" · <b>is</b> (be) fiilinden sonra geldi.":" · ana fiilden önce geldi."}</p>`;
    $$("[data-z]",el).forEach(b=>b.onclick=()=>{z=+b.dataset.z;ciz()});
    $$("[data-c]",el).forEach(b=>b.onclick=()=>{c=+b.dataset.c;ciz()});
  };ciz();
};

/* 6) Nesne zamirleri */
W.ingZamir=el=>ingKartlar(el,[
  ["The teacher helps <u>the students</u>.",["them","they","it"],0,"Çoğul → them."],
  ["I like <u>Ayşe</u>.",["she","her","him"],1,"Kız → her."],
  ["We greet <u>Mr Kaya</u>.",["him","he","his"],0,"Erkek → him."],
  ["Please clean <u>the board</u>.",["them","it","her"],1,"Tek nesne → it."],
  ["The counsellor listens to <u>my friends and me</u>.",["we","us","them"],1,"Ben + başkası → us."],
  ["Can you help <u>me</u>? → Yes, I can help ___.",["you","me","your"],0,"Karşıdaki kişi → you."]
],"Object pronoun");

/* 7) Göz gezdir: metin türü ve amacı */
W.ingGozGezdir=el=>ingKartlar(el,[
  ["<b>BOOK FAIR!</b> School Library · Friday 10.00 · Bring a book, take a book!",["a poster: announces an event","a diary: tells a day","a timetable: shows lessons"],0,"Başlık, yer ve saat afiş (poster) olduğunu gösterir."],
  ["<i>Dear diary, today we celebrated Republic Day. I recited a poem and I was so happy!</i>",["an e-mail","a diary","a poster"],1,"“Dear diary” ve kişisel duygular günlüğü gösterir."],
  ["Monday 08.30 Maths · 09.20 English · 10.10 Science …",["a timetable","a story","a letter"],0,"Gün ve saatler ders programıdır."],
  ["<i>Hi Tom, our school has a new library. Come and see it! Best wishes, Emir</i>",["a diary","an e-mail","a poster"],1,"Hi … Best wishes kalıbı e-posta / mektuptur."],
  ["<b>CLASS ELECTION</b> · Vote for your class president · 3rd October",["Purpose: to invite students to vote","Purpose: to tell a story","Purpose: to give a recipe"],0,"Afiş öğrencileri oy vermeye çağırıyor."]
],"Skimming");

/* 8) Cümle kurucu: özne + zarf + fiil (otomatik -s) */
W.ingCumle=el=>{
  const O=["I","You","We","They","He","She","My friend","The librarian"],Z=["always","usually","often","sometimes","rarely","never"];
  const F=[["go","goes","to the art club"],["clean","cleans","the board"],["water","waters","the plants"],["study","studies","English"],["help","helps","my classmates"],["have","has","lunch at noon"],["watch","watches","the school show"]];
  let o=0,z=0,f=0;
  const tekil=n=>n>=4;
  const ciz=()=>{
    const fiil=tekil(o)?F[f][1]:F[f][0],nes=F[f][2].replace("my classmates",tekil(o)?(o===4?"his classmates":o===5?"her classmates":"the classmates"):(o===0?"my classmates":o===1?"your classmates":"our classmates"));
    const sel=(arr,cur,key)=>`<div class="bank" style="margin-top:6px">${arr.map((x,n)=>`<button class="chip" data-${key}="${n}" ${n===cur?'style="border-width:3px"':""}>${x}</button>`).join("")}</div>`;
    el.innerHTML=`<p style="color:var(--muted);margin:0">Özne</p>${sel(O,o,"o")}<p style="color:var(--muted);margin:8px 0 0">Sıklık</p>${sel(Z,z,"z")}<p style="color:var(--muted);margin:8px 0 0">Fiil</p>${sel(F.map(x=>x[0]),f,"f")}
    <p style="font-size:1.2rem;margin-top:14px">${O[o]} <b>${Z[z]}</b> <b style="color:var(--d-ing)">${fiil}</b> ${nes}.</p>
    <p style="color:var(--muted)">${tekil(o)?`He / she / it gibi tekil özne: fiil <b>${F[f][0]} → ${fiil}</b> oldu.`:"Bu özneyle fiil yalın kalır."}</p>`;
    $$("[data-o]",el).forEach(b=>b.onclick=()=>{o=+b.dataset.o;ciz()});
    $$("[data-z]",el).forEach(b=>b.onclick=()=>{z=+b.dataset.z;ciz()});
    $$("[data-f]",el).forEach(b=>b.onclick=()=>{f=+b.dataset.f;ciz()});
  };ciz();
};

/* Basit eşleştirme/seçim oyunu yardımcısı (2. ve 3. tema) */
function ingSecOyun(el,sorular,secenekler,ipucu){
  let i=0,p=0,cev=false;const sira=[...sorular.keys()].sort(()=>Math.random()-.5);
  el.innerHTML=`<p class="say" id="soQ"></p><div class="ctrls"><span class="seg">${secenekler.map((s,k)=>`<button data-k="${k}">${s}</button>`).join("")}</span></div><div class="ctrls" style="margin-top:8px"><button class="btn ghost" id="soN">Next</button><span class="pill accp" id="soP">Score: 0</span></div><div class="say" id="soX">${ipucu||""}</div>`;
  const show=()=>{cev=false;$("#soQ",el).innerHTML=`<b>${i+1}/${sorular.length}.</b> ${sorular[sira[i]][0]}`;$("#soX",el).innerHTML=ipucu||"";$$(".seg button",el).forEach(b=>b.setAttribute("aria-pressed","false"))};
  $$(".seg button",el).forEach(b=>b.onclick=()=>{if(cev||i<0)return;cev=true;const s=sorular[sira[i]],ok=+b.dataset.k===s[1];if(ok)p++;b.setAttribute("aria-pressed","true");$("#soP",el).textContent="Score: "+p;$("#soX",el).innerHTML=`${ok?"✓ Correct!":"✗ Not quite."} ${s[2]}`});
  $("#soN",el).onclick=()=>{if(i<sorular.length-1){i++;show()}else{$("#soQ",el).innerHTML=`<b>Finished!</b> ${p} / ${sorular.length}`;i=-1;cev=true;p=0;$("#soP",el).textContent="Score: 0"}};
  show();
}

/* Activity matcher (Classroom Life V1) */
W.ingEtkinlik=el=>ingSecOyun(el,[
  ["“Two students sit together and do the task.”",0,"work in pairs = ikili çalışmak"],
  ["“Five students work on one poster together.”",1,"work in groups = grup çalışması"],
  ["“Read the text in your head, without a sound.”",2,"read silently = sessiz okumak"],
  ["“Read the poem so that everybody hears you.”",3,"read aloud = sesli okumak"],
  ["“Tell your ideas to your friends.”",4,"share = paylaşmak"],
  ["“The teacher checks the answers and gives points.”",5,"mark = puanlamak, işaretlemek"]],
  ["work in pairs","work in groups","read silently","read aloud","share","mark"]);

/* Number lab: 100-500 ve 1-50 sıra sayıları */
W.ingSayi=el=>{
  const B=["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],O=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
  const iki=n=>n<20?B[n]:O[Math.floor(n/10)]+(n%10?"-"+B[n%10]:"");
  const yaz=n=>{const h=Math.floor(n/100),r=n%100;return (h?B[h]+" hundred":"")+(h&&r?" and ":"")+(r?iki(r):"")};
  const SR={one:"first",two:"second",three:"third",five:"fifth",eight:"eighth",nine:"ninth",twelve:"twelfth"};
  const sira=n=>{const w=iki(n),p=w.split("-"),son=p.pop();let s=SR[son]||(son.endsWith("y")?son.slice(0,-1)+"ieth":son+"th");return [...p,s].join("-")};
  const ek=n=>(n%100>=11&&n%100<=13)?"th":({1:"st",2:"nd",3:"rd"}[n%10]||"th");
  el.innerHTML=`<div class="ctrls"><label>Cardinal <input type="range" min="100" max="500" value="342" id="nsC"> <b id="nsCv">342</b></label></div><div class="say" id="nsCx"></div>
  <div class="ctrls" style="margin-top:10px"><label>Ordinal <input type="range" min="1" max="50" value="21" id="nsO"> <b id="nsOv">21st</b></label></div><div class="say" id="nsOx"></div>`;
  const dc=()=>{const n=+$("#nsC",el).value;$("#nsCv",el).textContent=n;$("#nsCx",el).innerHTML=`<b>${n}</b> = ${yaz(n)}`};
  const dor=()=>{const n=+$("#nsO",el).value;$("#nsOv",el).textContent=n+ek(n);$("#nsOx",el).innerHTML=`<b>${n}${ek(n)}</b> = ${sira(n)}${[1,2,3,5,8,9,11,12,13].includes(n%100>20?n%10:n)?" <span class='pill accp'>dikkat: özel yazım</span>":""}`};
  $("#nsC",el).oninput=dc;$("#nsO",el).oninput=dor;dc();dor();
};

/* Now or every day? (present continuous vs simple present) */
W.ingZaman=el=>ingSecOyun(el,[
  ["Look! Ali ___ the board.",1,"Look! → şu an: is cleaning."],
  ["My mum ___ the tests every Friday.",0,"every Friday → rutin: marks."],
  ["We ___ in pairs right now.",3,"right now → are working."],
  ["They usually ___ in the library.",2,"usually → study."],
  ["Listen! She ___ the poem aloud.",5,"Listen! → is reading."],
  ["He normally ___ his notes before a test.",4,"normally → reviews."]],
  ["marks","is cleaning","study","are working","reviews","is reading"],"İpucu kelimeye bak: now / Look! / Listen! mi, every / usually / normally mi?");

/* Dress the avatar (Personal Life V1) */
W.ingGiysi=el=>{
  const G=[["swimsuit","mayo","#2f9fd6"],["trainers","spor ayakkabı","#e8e8e8"],["necklace","kolye","#e6b422"],["bracelet","bilezik","#c0c0c0"],["football kit","futbol forması","#d23b3b"],["tights","külotlu çorap","#7a4cc2"]];
  let on=new Set([1]);
  el.innerHTML=`<div class="ctrls"><span class="seg" id="gyS">${G.map((g,i)=>`<button data-i="${i}">${g[0]}</button>`).join("")}</span></div><div class="svgbox" style="margin-top:10px;max-width:280px"><svg id="gyV" viewBox="0 0 200 230" role="img" aria-label="Avatar"></svg></div><div class="say" id="gyX"></div>`;
  function draw(){
    const has=n=>on.has(G.findIndex(g=>g[0]===n));
    let s=`<circle cx="100" cy="36" r="22" fill="#f1c9a5"/><rect x="72" y="62" width="56" height="74" rx="14" fill="${has("football kit")?"#d23b3b":has("swimsuit")?"#2f9fd6":"#9aa8b8"}"/>`;
    if(has("football kit"))s+=`<text x="100" y="106" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">10</text>`;
    s+=`<rect x="54" y="66" width="16" height="58" rx="8" fill="#f1c9a5"/><rect x="130" y="66" width="16" height="58" rx="8" fill="#f1c9a5"/>`;
    s+=`<rect x="78" y="136" width="18" height="70" rx="8" fill="${has("tights")?"#7a4cc2":"#f1c9a5"}"/><rect x="104" y="136" width="18" height="70" rx="8" fill="${has("tights")?"#7a4cc2":"#f1c9a5"}"/>`;
    if(has("trainers"))s+=`<rect x="70" y="204" width="30" height="14" rx="6" fill="#fff" stroke="#555"/><rect x="100" y="204" width="30" height="14" rx="6" fill="#fff" stroke="#555"/>`;
    if(has("necklace"))s+=`<path d="M84 62q16 18 32 0" fill="none" stroke="#e6b422" stroke-width="4"/>`;
    if(has("bracelet"))s+=`<rect x="52" y="112" width="20" height="6" rx="3" fill="#c0c0c0"/>`;
    $("#gyV",el).innerHTML=s;
    const w=[...on].map(i=>G[i][0]);
    $("#gyX",el).innerHTML=w.length?`She <b>is wearing</b> ${w.map(x=>(x.endsWith("s")?"":"a ")+x).join(", ").replace(/, ([^,]*)$/," and $1")}. · She <b>has got</b> ${w.length} item${w.length>1?"s":""}.<br>${w.map(x=>`${x} = ${G.find(g=>g[0]===x)[1]}`).join(" · ")}`:"Bir kıyafet seç.";
    $$("#gyS button",el).forEach(b=>b.setAttribute("aria-pressed",on.has(+b.dataset.i)));
  }
  $$("#gyS button",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);if(G[i][0]==="swimsuit")on.delete(4);if(G[i][0]==="football kit")on.delete(0);draw()});
  draw();
};

/* Lost and found: whose */
W.ingKimin=el=>ingSecOyun(el,[
  ["Whose <b>wallet</b> is this? (It belongs to Ali.)",0,"It's Ali's. / It's his."],
  ["Whose <b>trainers</b> are these? (They belong to Ece.)",1,"They're Ece's. / They're hers."],
  ["Whose <b>necklace</b> is this? (It belongs to me.)",2,"It's mine."],
  ["Whose <b>bags</b> are these? (They belong to the twins.)",3,"They're theirs."],
  ["Whose <b>purse</b> is this? (It belongs to you.)",4,"It's yours."]],
  ["It's his.","They're hers.","It's mine.","They're theirs.","It's yours."],"is this → It's · are these → They're");

/* Comparison builder */
W.ingKarsi=el=>{
  const K=[["Ali","tall",150,"cm"],["Can","tall",155,"cm"],["Efe","tall",160,"cm"]],S=[["tall","taller","the tallest"],["short","shorter","the shortest"],["patient","more patient","the most patient"],["good","better","the best"],["lazy","lazier","the laziest"],["big","bigger","the biggest"]];
  let k=0;
  el.innerHTML=`<div class="ctrls"><span class="seg" id="ksS">${S.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join("")}</span></div><div class="readout" id="ksR" style="margin-top:10px"></div><div class="say" id="ksX"></div>
  <div class="tbl" style="margin-top:10px"><table><tr><th>Name</th><th>Height</th></tr>${K.map(x=>`<tr><td>${x[0]}</td><td>${x[2]} ${x[3]}</td></tr>`).join("")}</table></div><div class="say">Ali 150 cm · Can 155 cm · Efe 160 cm → <b>Efe is the tallest.</b> <b>Can is taller than Ali.</b> <b>Ali is the shortest.</b></div>`;
  function draw(){const s=S[k];$("#ksR",el).innerHTML=`<span class="pill">${s[0]}</span><span class="pill accp">${s[1]} than</span><span class="pill okp">${s[2]}</span>`;
    const kural=k===2?"Uzun sıfat → more / the most":k===3?"Düzensiz! good → better → the best":k===4?"-y → -ier / -iest":k===5?"Ünsüz-ünlü-ünsüz → harf ikizlenir":"Kısa sıfat → -er / -est";
    $("#ksX",el).innerHTML=`Kural: <b>${kural}</b>`;$$("#ksS button",el).forEach(b=>b.setAttribute("aria-pressed",+b.dataset.i===k))}
  $$("#ksS button",el).forEach(b=>b.onclick=()=>{k=+b.dataset.i;draw()});draw();
};
