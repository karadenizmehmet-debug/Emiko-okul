"""İngilizce 6 · Deneme Sınavı içeriği (uygulama + Express PDF) · Mehmet Karadeniz, 2026-2027"""
AD = "İngilizce"
KAPAK_AD = "ENGLISH"
SURE = 20
OZET = "Routines, classroom activities, school roles, frequency adverbs, ordinals, wh- questions, personal life, comparatives"
KAPAK_P = "Rutinler, sınıf etkinlikleri, görevler, sıra sayıları, dış görünüş, karşılaştırma."
NASIL = "Önce <b>ipucu kelimeyi</b> bul: usually → -s, now → am/is/are + -ing, than → -er/more. Sonra <b>özneye</b> bak (he/she/it)."
HARITA = [("52606030000", "Personal Life", 2), ("52606020100", "Daily and study routines", 1), ("52606020200", "Activities in the classroom", 1),
          ("52606010100", "Roles and responsibilities at school", 1), ("52606010600", "Adverbs of frequency to talk about school routines", 1),
          ("52606020400", "Ordinal numbers from 1st to 50th", 1), ("52606010900", "Wh- questions with who, when, what and where", 1),
          ("52606030100", "Body parts, physical appearance and clothes", 1), ("52606030500", "Comparative adjectives", 1)]
BOLUMLER = [
 {"id": "di1", "nav": "School and routines", "renk": "mavi", "baslik": "School roles, routines, frequency, wh- questions", "sn": 4, "blok": [
  ("tb", ["Anahtar kelime", "Kim?", "Anahtar kelime", "Kim?"], [["gives advice", "<b>counsellor</b>", "books", "<b>librarian</b>"], ["sick, first aid", "<b>school nurse</b>", "manages the school", "<b>principal</b>"], ["cleans, fixes", "<b>caretaker</b>", "cooks meals", "<b>cook</b>"]]),
  ("tb", ["Routine", "Türkçesi", "Routine", "Türkçesi"], [["get up", "kalkmak", "do homework", "ödev yapmak"], ["have breakfast", "kahvaltı etmek", "review my notes", "notlarını gözden geçirmek"], ["brush my teeth", "diş fırçalamak", "revise for a test", "sınava tekrar yapmak"]]),
  ("ez", "always %100 → usually → often → sometimes → rarely → never %0"),
  ("ul", ["Yeri: <b>fiilden önce</b> (She <b>always</b> does her homework.), <b>am/is/are'dan sonra</b> (He is <b>never</b> late.)", "he / she / it → fiile <b>-s</b>: studies, goes, watches, has"]),
  ("tb", ["Soru", "Ne sorar?", "Cevap örneği"], [["<b>Who</b>", "kim", "the librarian"], ["<b>What</b>", "ne", "maths"], ["<b>Where</b>", "nerede", "in the lab"], ["<b>When</b>", "ne zaman", "on Monday, at 9.00"]]),
  ("tz", "Tuzak", ["She always <b>do</b> ✗ → does · He <b>never doesn't</b> ✗ → never + olumlu fiil", "<b>When</b> do / <b>Where</b> does: he-she-it → does, fiil yalın"])]},
 {"id": "di2", "nav": "Classroom and ordinals", "renk": "turuncu", "baslik": "Activities in the classroom, ordinal numbers 1st-50th", "sn": 2, "blok": [
  ("ez", "now · at the moment · Look! · Listen! → AM / IS / ARE + FİİL-ING"),
  ("ul", ["work in pairs / groups (ikili / grup çalışmak), read aloud (sesli okumak), share ideas (fikir paylaşmak), take notes (not almak), do an experiment (deney yapmak)",
          "-ing yazımı: write → <b>writing</b>, share → <b>sharing</b>, sit → <b>sitting</b>"]),
  ("tb", ["", "", "", ""], [["1st first", "2nd second", "3rd third", "5th <b>fifth</b>"], ["8th <b>eighth</b>", "9th <b>ninth</b>", "12th <b>twelfth</b>", "20th twent<b>ieth</b>"], ["21st twenty-first", "32nd thirty-second", "43rd forty-third", "50th fift<b>ieth</b>"]]),
  ("tz", "Tuzak", ["11<b>th</b>, 12<b>th</b>, 13<b>th</b> istisnadır (11st ✗).", "She reading ✗ → She <b>is</b> reading."])]},
 {"id": "di3", "nav": "Personal life", "renk": "mor", "baslik": "Appearance, clothes, personality, comparatives", "sn": 4, "blok": [
  ("tb", ["Konu", "Kelimeler"], [["Body", "shoulder omuz · knee diz · back sırt · neck boyun · stomach karın"], ["Looks", "tall, short, slim · curly / straight / wavy hair · beard, moustache, glasses"],
    ["Clothes", "trainers spor ayakkabı · swimsuit mayo · tights külotlu çorap · necklace kolye · bracelet bilezik"], ["Personality", "helpful, patient, polite, organised, caring ↔ rude, lazy"]]),
  ("ez", "I / you / we / they HAVE GOT · he / she / it HAS GOT · What is she like? → KİŞİLİK · What does she look like? → GÖRÜNÜŞ"),
  ("tb", ["Sıfat", "Karşılaştırma + than"], [["kısa: tall, old", "tall<b>er</b>, old<b>er</b> than"], ["big, thin", "bi<b>gg</b>er, thi<b>nn</b>er than"], ["-y: tidy, lazy", "tid<b>ier</b>, laz<b>ier</b> than"], ["uzun: patient, helpful", "<b>more</b> patient than"], ["good · bad", "<b>better</b> · <b>worse</b> than"]]),
  ("tz", "Tuzak", ["more taller ✗ → taller · gooder ✗ → better", "She have got ✗ → has got", "Saç sırası: uzunluk → şekil → renk: <b>long curly black</b> hair"])]},
]
SORULAR = [
 ("“Before an exam, Elif <b>reviews her notes</b> and repeats the new words.” What does Elif do?", ["She revises for the exam.", "She cooks dinner.", "She plays outside.", "She goes to bed early."], 0, "reviews her notes = notlarını gözden geçiriyor → revise."),
 ("Look! The students ___ in groups at the moment.", ["work", "works", "are working", "is working"], 2, "Look! / at the moment → are + -ing (students = they)."),
 ("“She helps us find books and keeps the library quiet.” Who is she?", ["the principal", "the librarian", "the school nurse", "the cook"], 1, "books, library → librarian."),
 ("Which sentence is <b>correct</b>?", ["He goes always to school on foot.", "He always go to school on foot.", "Always he go to school on foot.", "He always goes to school on foot."], 3, "Sıklık zarfı fiilden önce; he → goes."),
 ("Our classroom is on the 3rd floor and Can is the 12th student on the list. How do we write <b>3rd</b> and <b>12th</b>?", ["third – twelfth", "three – twelve", "thirth – twelveth", "third – twelveth"], 0, "3rd = third, 12th = twelfth."),
 ("My sister ___ long curly hair and brown eyes.", ["have got", "are got", "has got", "having"], 2, "My sister = she → has got."),
 ("“Ece always shares her food and helps her friends.” What is Ece like?", ["She is rude.", "She is helpful.", "She is lazy.", "She is tall."], 1, "What is she like? → kişilik: helpful."),
 ("A: ___ is the science lesson?<br>B: It's on Tuesday at 10.00.", ["Who", "Where", "What", "When"], 3, "Cevap gün ve saat → When."),
 ('<div class="metin">Kerem is tall and slim. He has got short, straight hair and glasses. Today he is wearing a blue T-shirt and white trainers.</div>Which one is <b>true</b> about Kerem?', ["He has got curly hair.", "He is wearing a swimsuit.", "He has got glasses.", "He is short."], 2, "Metinde: glasses. Saç düz, boy uzun."),
 ("Ali is 150 cm. Mert is 162 cm. Which sentence is correct?", ["Mert is taller than Ali.", "Ali is taller than Mert.", "Mert is more tall than Ali.", "Mert is tall than Ali."], 0, "162 > 150; tall → taller than."),
]
SON5 = ["usually, always → geniş zaman; he/she/it → -s.", "now, Look! → am/is/are + -ing.", "fifth, ninth, twelfth, twentieth yazımına dikkat.", "Who kim, What ne, Where nerede, When ne zaman.", "Kısa sıfat -er than, uzun sıfat more … than; good → better."]
Q = {
 "det": [
  {"title": "Mystery job", "story": "She works in a small room at school. When a student falls down, she cleans the wound and gives first aid.", "clues": ["first aid", "helps students who are hurt"], "q": "Who is she?", "o": ["the cook", "the school nurse", "the librarian", "the principal"], "a": 1, "ex": "first aid → school nurse."},
  {"title": "Who is it?", "story": "Three friends: Ada has got curly hair and glasses. Ece has got straight hair and glasses. Su has got curly hair, but no glasses.", "clues": ["The person has got curly hair.", "The person has got glasses."], "q": "Who is it?", "o": ["Ece", "Su", "Ada", "Nobody"], "a": 2, "ex": "curly hair + glasses → Ada."}],
 "dy": [
  {"q": "The counsellor gives advice to students.", "a": 0, "ex": "Doğru."}, {"q": "“She always do her homework.” is correct.", "a": 1, "ex": "Yanlış. does."},
  {"q": "“Never” means %0.", "a": 0, "ex": "Doğru."}, {"q": "12th is written “twelveth”.", "a": 1, "ex": "Yanlış. twelfth."},
  {"q": "We use “where” to ask about a place.", "a": 0, "ex": "Doğru."}, {"q": "“They are reading aloud now.” is correct.", "a": 0, "ex": "Doğru."},
  {"q": "“Gooder” is the comparative of “good”.", "a": 1, "ex": "Yanlış. better."}, {"q": "“What is she like?” asks about personality.", "a": 0, "ex": "Doğru."}],
 "match": [
  {"title": "Wh- questions", "p": [["Who", "the principal"], ["What", "a story book"], ["Where", "in the canteen"], ["When", "on Friday"]]},
  {"title": "Comparatives", "p": [["big", "bigger"], ["tidy", "tidier"], ["patient", "more patient"], ["good", "better"], ["bad", "worse"]]}],
 "fill": {"items": [
  {"t": "Listen! The teacher ___ a story.", "a": "is reading"}, {"t": "He ___ late for school. (%0)", "a": "is never"},
  {"t": "My brother ___ blue eyes.", "a": "has got"}, {"t": "May is the ___ month of the year. (5)", "a": "fifth"},
  {"t": "___ is your English teacher? — Ms Kaya.", "a": "Who"}, {"t": "My bag is ___ than your bag. (big)", "a": "bigger"}], "extra": ["reads", "have got", "fiveth", "more big"]},
 "sira": [
  {"title": "Sıklığı çoktan aza sırala.", "i": ["always", "usually", "often", "sometimes", "never"]},
  {"title": "Put the ordinals in order.", "i": ["fifth", "ninth", "twelfth", "twentieth", "thirty-first"]}],
 "klasik": [
  {"q": "Write two sentences about your study routine. Use “always” or “usually”.", "s": "I always do my homework after school. I usually review my notes in the evening.", "p": [{"t": "Frequency adverb", "k": ["always", "usually"]}, {"t": "Routine", "k": ["homework", "notes", "study", "read", "revise"]}]},
  {"q": "Describe your best friend: appearance and personality.", "s": "My best friend is tall. She has got long black hair. She is helpful.", "p": [{"t": "Appearance", "k": ["tall", "short", "hair", "eyes"]}, {"t": "Personality", "k": ["helpful", "patient", "polite", "kind", "funny", "clever"]}]},
  {"q": "Compare two people in your family. Use “than”.", "s": "My father is taller than my mother.", "p": [{"t": "than", "k": ["than"]}, {"t": "Comparative", "k": ["er ", "more"]}]}]}
