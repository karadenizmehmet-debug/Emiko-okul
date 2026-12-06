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

/* ===== Theme 4 · Family Life ===== */
W.ingIsYeri=el=>ingSecOyun(el,[
 ["A <b>pilot</b> works at/in ...",0,"Pilots fly planes from an airport."],["A <b>dentist</b> works in ...",1,"A dentist checks our teeth in a clinic / hospital."],
 ["A <b>cook</b> works in ...",2,"Cooks prepare meals in a restaurant."],["An <b>engineer</b> works at ...",3,"Engineers design and build things in factories and on construction sites."],
 ["A <b>journalist</b> / <b>reporter</b> works at ...",4,"They write the news for a newspaper or TV channel."],["A <b>professor</b> works at ...",5,"Professors teach at a university."],
 ["A <b>lawyer</b> works in ...",6,"Lawyers help people in courts."],["A <b>soldier</b> works in ...",7,"Soldiers protect the country."]],
 ["an airport","a hospital","a restaurant","a factory","a newspaper","a university","a court","the army"],"Where do they work?");
W.ingRefleks=el=>ingSecOyun(el,[
 ["I made this cake by ___.",0,"I → myself"],["The reporter is introducing ___ to the audience. (a woman)",2,"she → herself"],
 ["Be careful! Don't cut ___ , Ali.",1,"you (singular) → yourself"],["My brother taught ___ to play the guitar.",3,"he → himself"],
 ["We painted our room ___.",4,"we → ourselves"],["The children can dress ___.",5,"they → themselves"],["The cat is washing ___.",6,"it → itself"]],
 ["myself","yourself","herself","himself","ourselves","themselves","itself"],"Choose the reflexive pronoun.");
W.ingGelecek=el=>ingSecOyun(el,[
 ["“We <b>are moving</b> to a new flat next week.”",0,"A personal plan/arrangement → present continuous."],
 ["“The plane to London <b>takes off</b> at 9:15 tomorrow.”",1,"Timetable → simple present."],
 ["“My dad <b>is starting</b> his new job on Monday.”",0,"Arranged plan."],["“The film <b>starts</b> at 8 p.m. tonight.”",1,"Fixed schedule."],
 ["“The train <b>leaves</b> at 6:30.”",1,"Timetable."],["“I <b>am visiting</b> my grandma this weekend.”",0,"Plan."]],
 ["Plan (present continuous)","Timetable (simple present)"],"Why is the future expressed like this?");

/* ===== Theme 5 · Life in the Neighbourhood & City ===== */
W.ingUlasimYol=el=>ingSecOyun(el,[
 ["I go to school ___ . (walking)",0,"on foot"],["We went to İzmir ___ . (plane)",1,"by plane"],["She travels to work ___ . (underground)",2,"by tube / by underground"],
 ["They crossed the river ___ . (ship)",3,"by ship"],["He comes ___ . (car)",4,"by car"],["We go downtown ___ . (tram)",5,"by tram"]],
 ["on foot","by plane","by tube","by ship","by car","by tram"],"How do they travel?");
W.ingWasWere=el=>ingSecOyun(el,[
 ["The festival ___ amazing last night.",0,"singular → was"],["The musicians ___ very creative.",1,"plural → were"],["I ___ tired after the concert.",0,"I → was"],
 ["You ___ at the wedding, weren't you?",1,"you → were"],["We ___ stuck in a traffic jam!",1,"we → were"],["The tram ___ crowded, wasn't it?",0,"singular → was"],
 ["___ they at the stadium yesterday?",1,"they → Were"],["Why ___ she late? — Because the bus was late.",0,"she → was"]],["was","were"],"Choose was or were.");

/* ===== Theme 6 · Life in the World & Culture ===== */
W.ingMilliyet=el=>ingSecOyun(el,[
 ["Germany → nationality?",0,"German (language: German)"],["Spain → nationality?",1,"Spanish (language: Spanish)"],["The Netherlands → nationality?",2,"Dutch (language: Dutch)"],
 ["Greece → nationality?",3,"Greek (language: Greek)"],["Poland → nationality?",4,"Polish (language: Polish)"],["Sweden → nationality?",5,"Swedish (language: Swedish)"],
 ["Austria → language?",0,"Austrian people speak German."],["Denmark → nationality?",6,"Danish (language: Danish)"],["Türkiye → nationality?",7,"Turkish (language: Turkish)"]],
 ["German","Spanish","Dutch","Greek","Polish","Swedish","Danish","Turkish"],"Country → nationality / language");
W.ingPastEd=el=>{
  const V=[["visit","visited","+ed"],["cook","cooked","+ed"],["dance","danced","-e → +d"],["taste","tasted","-e → +d"],["study","studied","consonant + y → ied"],["try","tried","consonant + y → ied"],["play","played","vowel + y → +ed"],["stop","stopped","double the consonant"],["plan","planned","double the consonant"],["enjoy","enjoyed","vowel + y → +ed"]];
  let i=0;
  el.innerHTML=`<div class="tlcard"><h3 id="peV"></h3><p>Write the simple past form:</p><input id="peI" autocomplete="off" autocapitalize="off" style="font-size:1.1rem;padding:8px 10px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink);width:min(220px,70vw)"></div><div class="ctrls" style="margin-top:8px"><button class="btn" id="peC">Check</button><button class="btn ghost" id="peN">Next</button></div><div class="say" id="peX" style="margin-top:8px"></div>`;
  const show=()=>{$("#peV",el).textContent=V[i][0];$("#peI",el).value="";$("#peX",el).textContent="Regular verbs take -ed in the past."};
  $("#peC",el).onclick=()=>{const ok=$("#peI",el).value.trim().toLowerCase()===V[i][1];$("#peX",el).innerHTML=`${ok?'<span class="pill okp">Correct!</span>':'<span class="pill badp">Answer: '+V[i][1]+'</span>'} Rule: <b>${V[i][2]}</b>`};
  $("#peN",el).onclick=()=>{i=(i+1)%V.length;show()};show();
};

/* ===== Theme 7 · Life in Nature & Global Problems ===== */
W.ingDuzensiz=el=>{
  const V=[["go","went"],["see","saw"],["eat","ate"],["make","made"],["take","took"],["swim","swam"],["ride","rode"],["run","ran"],["catch","caught"],["build","built"],["throw","threw"],["buy","bought"]];
  let i=0,p=0,sor=[];
  el.innerHTML=`<div class="tlcard"><p>Find the simple past of:</p><h3 id="idV"></h3></div><div class="ctrls" id="idO" style="margin-top:8px"></div><div class="readout" style="margin-top:8px"><span class="pill accp" id="idP">Score: 0</span></div><div class="say" id="idX" style="margin-top:8px"></div>`;
  function show(){const v=V[i],yan=V.filter((_,k)=>k!==i).sort(()=>Math.random()-.5).slice(0,2).map(x=>x[1]);const sec=[v[1],v[0]+"ed",...yan].sort(()=>Math.random()-.5);
    $("#idV",el).textContent=v[0];$("#idO",el).innerHTML=sec.map(s=>`<button class="btn ghost" data-s="${s}">${s}</button>`).join("");$("#idX",el).textContent="Irregular verbs do not take -ed!";
    $$("#idO button",el).forEach(b=>b.onclick=()=>{const ok=b.dataset.s===v[1];if(ok)p++;$("#idP",el).textContent="Score: "+p;$("#idX",el).innerHTML=`${ok?"✓ Correct":"✗ "+v[0]+" → <b>"+v[1]+"</b>"}`;i=(i+1)%V.length;setTimeout(show,900)})}
  show();
};
W.ingMustTag=el=>ingSecOyun(el,[
 ["You ___ throw rubbish into the sea. (rule: forbidden)",1,"mustn't = yasak"],["We ___ recycle plastic bottles. (necessary)",0,"must / have to = gerekli"],
 ["She ___ wear a helmet when she cycles. (rule)",2,"he/she/it → has to"],["You ___ pick flowers in the national park.",1,"Forbidden → mustn't."],
 ["They ___ save water in summer.",0,"Necessity."],["He ___ take his rubbish back home after camping.",2,"has to"]],
 ["must / have to","mustn't","has to"],"Choose the correct form.");

/* ===== Theme 8 · Life in the Universe & Future ===== */
W.ingGezegen=el=>{
  const P=[["Mercury","the closest planet to the Sun","#9c9c9c",5],["Venus","the hottest planet","#e3b55a",8],["Earth","our planet, it has water and life","#3a8ee6",8],["Mars","the red planet","#d2553a",6],["Jupiter","the largest planet","#d9a066",17],["Saturn","it has beautiful rings","#e8cf8a",15],["Uranus","it rotates on its side","#8fe0e6",11],["Neptune","the farthest planet from the Sun","#3f62e0",11]];
  let k=2;
  el.innerHTML=`<div class="svgbox"><svg viewBox="0 0 360 90" id="gzS" role="img" aria-label="Planets"></svg></div><div class="tlcard" id="gzC" style="margin-top:8px"></div>`;
  function draw(){let s=`<rect width="360" height="90" fill="#0c1228"/><path d="M0 5A40 40 0 0 1 0 85z" fill="#ffd84a"/>`;P.forEach((p,i)=>{const x=34+i*41;s+=`<g data-i="${i}" style="cursor:pointer"><circle cx="${x}" cy="45" r="${p[3]}" fill="${p[2]}" stroke="${i===k?"#fff":"none"}" stroke-width="2"/>${i===5?`<ellipse cx="${x}" cy="45" rx="${p[3]+7}" ry="4" fill="none" stroke="#e8cf8a"/>`:""}</g>`});
    $("#gzS",el).innerHTML=s;$$("#gzS g",el).forEach(g=>g.onclick=()=>{k=+g.dataset.i;draw()});
    $("#gzC",el).innerHTML=`<h3>${P[k][0]}</h3><p>${P[k][0]} is ${P[k][1]}.</p><p class="say">${k===0?"It is <b>closer</b> to the Sun than Venus.":k===4?"It is <b>larger</b> than all the other planets.":k===7?"It is <b>farther</b> from the Sun than Uranus.":"Tap another planet and compare!"}</p>`}
  draw();
};
W.ingGoingWill=el=>ingSecOyun(el,[
 ["Look at those black clouds! It ___ rain.",0,"Evidence now → be going to."],["I think people ___ live on Mars one day.",1,"Prediction/opinion → will."],
 ["We ___ visit the planetarium next Saturday. We have got the tickets.",0,"Plan → be going to."],["In the future, robots ___ do the housework.",1,"Prediction → will."],
 ["It will be stormy tomorrow, ___ it?",2,"will → won't (question tag)."],["You are going to watch the meteor shower, ___ you?",3,"are going to → aren't you?"]],
 ["be going to","will","won't","aren't"],"Choose the correct future form.");
