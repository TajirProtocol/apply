var API = "https://script.google.com/macros/s/AKfycbz9HtCSIlh5TaqlNx_d_PLimbMJVTFBIS1IZE1q_xNTrczmgvDDdzezU9wPZRu5-7Br/exec";
var P = new URLSearchParams(location.search), LANG = P.get("l") === "en" ? "en" : (P.get("l") === "ar" ? "ar" : ""), TOK = "", S = null;
var TX = {
  en: {dir:"ltr", sub:"Liquidity Provider Program", step1:"Step 1 of 3: Application", step2:"Step 2 of 3: A few more details", step3:"Step 3 of 3: Identity verification",
    pass:"Your application passed the first review. Please complete the last details below.", req:"Required", send:"Continue", sending:"Please wait...",
    fix:"Please complete the required fields marked in red.", other:"Other", choose:"Choose", kycT:"Last step: verify your identity",
    kycP:["This takes about 2 minutes with your ID and your phone camera, through our verification partner Veriff.","Once approved, your 15 minute call with our team is booked automatically and shown on the next page.","We never ask for passwords, recovery phrases or private keys, and we never hold your funds."],
    kycB:"Start verification", rejT:"Thank you for your interest", err:"Something went wrong. Please try again, or contact us at contact@tajirprotocol.com",
    exp:"Your session expired. Please refresh the page and start again.", spam:"We also sent you a copy by email (check your Spam folder).", load:"Loading...",
    thx:"Thank you", thxSub:"Your identity verification has been submitted successfully.", wait:"Confirming your verification and booking your call. Please keep this page open, it usually takes 1 to 3 minutes.",
    booked:"Your call is booked for:", later:"Your verification is still under review. As soon as it is approved, your booking confirmation will reach your email.",
    declined:"We could not approve your identity verification. You will receive an email with the details.", resub:"Veriff asked for your verification to be repeated. Please check your email for the new link.",
    nextH:"What happens now", next:["Once your verification is approved, a 15 minute call with our team is booked for you automatically, between 13:00 and 15:00 Stockholm time.","You will receive two emails: a booking confirmation with a \"Manage my booking\" button, and a calendar invitation with the Google Meet link.","From \"Manage my booking\" you can change the time, or choose a WhatsApp call instead of Google Meet.","If you do not see our emails, please check your Spam folder."],
    howH:"How providing liquidity works", how:["A liquidity pool holds two tokens, TJR and USDT. Every time someone buys or sells, they pay a small trading fee.","Liquidity providers add both tokens to the pool, and receive a share of these fees in proportion to their position.","On the call, we will walk you through the steps one by one: connecting your wallet, creating your position on Uniswap in the TJR/USDT pool, and locking it for 6 months.","The position stays in your own wallet and in your name, and you can follow its fees on the blockchain at any time."],
    safeH:"Important for your safety", safe:"We will never ask for your passwords, your recovery phrase (seed phrase) or your private keys, and we will never hold or manage your funds. You do every step yourself from your own wallet, and our team only guides you. If anyone asks you for these in our name, do not respond and contact us.",
    disc:"Providing liquidity can earn trading fees, and it can also lead to a loss in value. The final decision is always yours.",
    mT:"Manage your call", mCur:"Your current call", mHow:"Call method", mWhen:"Choose a time (shown in your local time)", mSave:"Save", mOk:"Saved. A confirmation email is on its way.", mMeet:"Google Meet (video link in the calendar invite)", mWa:"WhatsApp call", mWaH:"The WhatsApp number we should call you on", mPh:"e.g. 791234567", mErr:"This time is no longer available, please choose another.", mBad:"Please enter a valid WhatsApp number.", mNone:"This link is not valid or the call is no longer booked. Contact us at contact@tajirprotocol.com"},
  ar: {dir:"rtl", sub:"برنامج مزودي السيولة", step1:"الخطوة 1 من 3: الطلب", step2:"الخطوة 2 من 3: تفاصيل إضافية", step3:"الخطوة 3 من 3: التحقق من الهوية",
    pass:"اجتاز طلبك المراجعة الأولى. يرجى إكمال التفاصيل الأخيرة أدناه.", req:"مطلوب", send:"متابعة", sending:"يرجى الانتظار...",
    fix:"يرجى إكمال الحقول المطلوبة المحددة باللون الأحمر.", other:"أخرى", choose:"اختر", kycT:"الخطوة الأخيرة: التحقق من هويتك",
    kycP:["يستغرق نحو دقيقتين باستخدام إثبات الهوية وكاميرا هاتفك، عبر شريكنا في التحقق Veriff.","بعد قبول التحقق، يُحجز لك تلقائياً موعد مكالمة مدتها 15 دقيقة مع فريقنا، ويظهر لك في الصفحة التالية.","لن نطلب منك أبداً كلمات المرور أو العبارة السرية أو المفاتيح الخاصة، ولا نحتفظ بأموالك."],
    kycB:"ابدأ التحقق", rejT:"شكراً لاهتمامك", err:"حدث خطأ، يرجى المحاولة مرة أخرى أو التواصل معنا على contact@tajirprotocol.com",
    exp:"انتهت صلاحية الجلسة، يرجى تحديث الصفحة والبدء من جديد.", spam:"أرسلنا لك نسخة على بريدك الإلكتروني أيضاً (تحقق من مجلد Spam).", load:"جاري التحميل...",
    thx:"شكراً لك", thxSub:"تم إرسال التحقق من هويتك بنجاح.", wait:"جاري تأكيد التحقق من هويتك وحجز موعدك. يرجى إبقاء هذه الصفحة مفتوحة، عادةً يستغرق ذلك من 1 إلى 3 دقائق.",
    booked:"موعد مكالمتك محجوز في:", later:"ما زال التحقق قيد المراجعة. فور قبوله، سيصلك تأكيد الموعد على بريدك الإلكتروني.",
    declined:"لم نتمكن من قبول التحقق من هويتك، وستصلك رسالة بالتفاصيل على بريدك الإلكتروني.", resub:"طلب Veriff إعادة التحقق، يرجى مراجعة بريدك الإلكتروني للرابط الجديد.",
    nextH:"ماذا سيحدث الآن", next:["بعد قبول التحقق، يُحجز لك تلقائياً موعد مكالمة مدتها 15 دقيقة مع فريقنا، بين الساعة 13:00 و15:00 بتوقيت ستوكهولم.","ستصلك رسالتان: تأكيد الموعد مع زر \"إدارة الموعد\"، ودعوة تقويم فيها رابط Google Meet.","من زر \"إدارة الموعد\" يمكنك تغيير الوقت، أو اختيار مكالمة واتساب بدلاً من Google Meet.","إذا لم تجد رسائلنا، يرجى التحقق من مجلد الرسائل غير المرغوب فيها (Spam)."],
    howH:"كيف يتم تزويد السيولة", how:["حوض السيولة يحتوي على عملتين، TJR و USDT. وكل من يشتري أو يبيع يدفع رسوم تداول صغيرة.","مزودو السيولة يضيفون العملتين إلى الحوض، ويحصلون على حصة من هذه الرسوم بحسب حجم مركزهم.","في المكالمة سنرشدك خطوة بخطوة: ربط محفظتك، وإنشاء مركزك على Uniswap في حوض TJR/USDT، وقفله لمدة 6 أشهر.","يبقى المركز في محفظتك وباسمك، ويمكنك متابعة رسومه على البلوكتشين في أي وقت."],
    safeH:"مهم لسلامتك", safe:"لن نطلب منك أبداً كلمات المرور أو العبارة السرية (Seed phrase) أو المفاتيح الخاصة، ولن نحتفظ بأموالك أو نديرها نيابةً عنك. أنت تنفّذ كل الخطوات بنفسك من محفظتك، وفريقنا يرشدك فقط. إذا طلب منك أي شخص ذلك باسمنا، فلا تتجاوب معه وتواصل معنا.",
    disc:"كما يمكن أن يحقق تزويد السيولة دخلاً من رسوم التداول، قد يؤدي أيضاً إلى انخفاض في القيمة، والقرار النهائي لك دائماً.",
    mT:"إدارة موعد المكالمة", mCur:"موعدك الحالي", mHow:"طريقة المكالمة", mWhen:"اختر الموعد (معروض بتوقيتك المحلي)", mSave:"حفظ", mOk:"تم الحفظ، وستصلك رسالة تأكيد على بريدك.", mMeet:"Google Meet (رابط فيديو في دعوة التقويم)", mWa:"مكالمة واتساب", mWaH:"رقم الواتساب الذي ترغب أن نتصل بك عليه", mPh:"مثال: 791234567", mErr:"هذا الموعد لم يعد متاحاً، يرجى اختيار موعد آخر.", mBad:"يرجى إدخال رقم واتساب صحيح.", mNone:"الرابط غير صالح أو الموعد غير متاح. تواصل معنا على contact@tajirprotocol.com"}
};
var T = TX.ar, app = document.getElementById("app");
function setLang(l){ LANG = l; T = TX[l]; document.documentElement.lang = l; document.documentElement.dir = T.dir; document.getElementById("sub").textContent = T.sub; document.getElementById("brand").textContent = l === "en" ? "Tajir" : "تاجر"; document.title = l === "en" ? "Tajir | Liquidity Provider Program" : "تاجر | برنامج مزودي السيولة"; }
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
var READS = {schema:1, status:1, manage:1};
function api(body, ok, bad){
  // Only reads are retried: a repeated submit or save could be processed twice.
  var tries = 0, max = READS[body.a] ? 3 : 1;
  (function go(){
    fetch(API, {method:"POST", body:JSON.stringify(body), headers:{"Content-Type":"text/plain;charset=utf-8"}, credentials:"omit", redirect:"follow"})
      .then(function(r){ return r.json(); }).then(ok)
      .catch(function(e){ if (++tries < max) setTimeout(go, 1500); else bad(e); });
  })();
}

function chooser(){
  app.innerHTML = "";
  var c = el("div","card top"); c.style.textAlign = "center";
  c.appendChild(el("h2",null,"اختر اللغة | Choose language"));
  var g = el("div","lang");
  [["ar","العربية"],["en","English"]].forEach(function(x){ var a = el("a","btn",x[1]); a.href = "?l=" + x[0]; g.appendChild(a); });
  c.appendChild(g); app.appendChild(c);
}

function render(F, step, intro){
  app.innerHTML = "";
  var hd = el("div","card top"); hd.appendChild(el("div","st",step));
  if (intro) hd.appendChild(el("div","ok",intro));
  hd.appendChild(el("h2",null,F.title)); if (F.desc && !intro) hd.appendChild(el("div","desc",F.desc));
  app.appendChild(hd);
  var qs = [], all = [];
  F.items.forEach(function(it, ix){
    if (it.ty === "SECTION_HEADER" || it.ty === "PAGE_BREAK"){ var s = el("div","card sec"); if (it.t) s.appendChild(el("div","q",it.t)); if (it.h) s.appendChild(el("div","h",it.h)); app.appendChild(s); all.push({pg:it.pg, cd:s}); return; }
    var cd = el("div","card"), q = el("div","q",it.t); if (it.req) q.appendChild(el("span","r"," *")); cd.appendChild(q); if (it.h) cd.appendChild(el("div","h",it.h));
    var nm = "q" + ix, get;
    if (it.ty === "TEXT" || it.ty === "DATE"){
      var tp = it.ty === "DATE" ? "date" : (/البريد|mail/i.test(it.t) ? "email" : (/واتساب|whatsapp|هاتف|phone/i.test(it.t) ? "tel" : "text"));
      var i = el("input"); i.type = tp; if (tp !== "text") i.dir = "ltr"; if (tp === "email"){ i.autocomplete = "email"; it.em = 1; } if (tp === "tel") i.autocomplete = "tel";
      cd.appendChild(i); get = function(){ return i.value.trim(); };
    } else if (it.ty === "PARAGRAPH_TEXT"){
      var a = el("textarea"); cd.appendChild(a); get = function(){ return a.value.trim(); };
    } else if (it.ty === "LIST"){
      var se = el("select"), o0 = el("option",null,T.choose); o0.value = ""; se.appendChild(o0);
      it.ch.forEach(function(c){ var o = el("option",null,c); o.value = c; se.appendChild(o); });
      cd.appendChild(se); get = function(){ return se.value; };
    } else {
      var multi = it.ty === "CHECKBOX", ins = [], ot = null, opts = it.ch.slice(); if (it.other) opts.push("__o");
      opts.forEach(function(c){
        var lb = el("label","o"), i = el("input"); i.type = multi ? "checkbox" : "radio"; i.name = nm; i.value = c;
        lb.appendChild(i); lb.appendChild(el("span",null,c === "__o" ? T.other : c)); cd.appendChild(lb); ins.push(i);
        if (c === "__o"){ ot = el("input"); ot.type = "text"; ot.style.display = "none"; cd.appendChild(ot); }
      });
      ins.forEach(function(i){ i.addEventListener("change", function(){ if (ot) ot.style.display = ins[ins.length-1].checked && it.other ? "block" : "none"; cd.classList.remove("bad"); }); });
      get = function(){ var v = ins.filter(function(i){ return i.checked; }).map(function(i){ return i.value === "__o" ? (ot.value.trim() || T.other) : i.value; }); return multi ? v : (v[0] || ""); };
    }
    cd.appendChild(el("div","em",T.req)); cd.addEventListener("input", function(){ cd.classList.remove("bad"); });
    app.appendChild(cd); var Q = {it:it, cd:cd, get:get, pg:it.pg}; qs.push(Q); all.push(Q);
  });
  var m = el("div","msg"); app.appendChild(m); var b = el("button","btn",T.send); app.appendChild(b);
  var R = {qs:qs, all:all, b:b, m:m, F:F};
  app.onchange = function(){ vis(R); }; app.oninput = function(){ vis(R); }; vis(R);
  return R;
}
function vis(R){
  var F = R.F, seen = {}, cur = 0, g = 0;
  while (cur < F.pages && !seen[cur] && g < 60){
    g++; seen[cur] = 1; var nx = null, stop = false;
    R.qs.forEach(function(x){ if (x.pg !== cur || !x.it.nav) return; var k = x.it.ch.indexOf(x.get()); if (k < 0){ stop = true; return; } if (x.it.nav[k]) nx = x.it.nav[k]; });
    if (stop) break; if (!nx) nx = (F.ends && F.ends[cur]) || null; if (nx && nx.s) break;
    cur = (nx && nx.to != null) ? nx.to : cur + 1;
  }
  R.all.forEach(function(x){ x.cd.style.display = seen[x.pg] ? "" : "none"; }); R.seen = seen;
}
function collect(R){
  var ok = true, ans = [];
  R.qs.forEach(function(x){
    if (!R.seen[x.pg]) return;
    var v = x.get(), empty = Array.isArray(v) ? (x.it.ty === "CHECKBOX" && x.it.req ? v.length < x.it.ch.length : !v.length) : !v;
    var bad = (x.it.req && empty) || (x.it.em && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    x.cd.classList.toggle("bad", bad); if (bad) ok = false; ans.push([x.it.t, v]);
  });
  if (!ok){ R.m.textContent = T.fix; R.m.style.display = "block"; var f = document.querySelector(".bad"); if (f) f.scrollIntoView({behavior:"smooth", block:"center"}); return null; }
  R.m.style.display = "none"; return ans;
}
function busy(R,on){ R.b.disabled = on; R.b.textContent = on ? T.sending : T.send; }
function fail(R,t){ busy(R,false); R.m.textContent = t || T.err; R.m.style.display = "block"; }

function p1(){
  var R = render(S.p1, T.step1);
  R.b.onclick = function(){ var a = collect(R); if (!a) return; busy(R,true);
    api({a:"submit1", l:LANG, ans:a}, function(r){
      if (r && r.ok){ TOK = r.t; p2(); window.scrollTo(0,0); } else if (r && r.rej) rej(r.rej); else fail(R, r && r.err);
    }, function(){ fail(R); });
  };
}
function rej(ps){ app.innerHTML = ""; var c = el("div","card top"); c.appendChild(el("h2",null,T.rejT)); ps.forEach(function(p){ c.appendChild(el("p",null,p)); }); c.appendChild(el("p","h",T.spam)); app.appendChild(c); window.scrollTo(0,0); }
function p2(){
  var R = render(S.p2, T.step2, T.pass);
  R.b.onclick = function(){ var a = collect(R); if (!a) return; busy(R,true);
    api({a:"submit2", t:TOK, ans:a}, function(r){
      var u = r && r.ok && https(r.url);
      if (u) kyc(u); else fail(R, r && r.err === "expired" ? T.exp : null);
    }, function(){ fail(R); });
  };
}
// The verification link comes from the server; only a real https address may become a link.
function https(u){ try { var x = new URL(String(u)); return x.protocol === "https:" ? x.href : null; } catch(e){ return null; } }
function kyc(u){
  app.innerHTML = ""; var c = el("div","card top"); c.appendChild(el("div","st",T.step3)); c.appendChild(el("h2",null,T.kycT));
  var ul = el("ul","k"); T.kycP.forEach(function(p){ ul.appendChild(el("li",null,p)); }); c.appendChild(ul);
  var a = el("a","btn",T.kycB); a.href = u; a.style.marginTop = "16px"; c.appendChild(a); app.appendChild(c); window.scrollTo(0,0);
}

function fm(i){ return new Date(i).toLocaleString(LANG === "en" ? "en-GB" : "ar", {weekday:"long", day:"numeric", month:"long", hour:"2-digit", minute:"2-digit"}); }
function done(tok){
  app.innerHTML = ""; var c = el("div","card top");
  var h = el("h2",null,T.thx); c.appendChild(h); c.appendChild(el("p","h",T.thxSub));
  var box = el("div","slot wait"); var sp = el("span","spin"); box.appendChild(sp); box.appendChild(document.createTextNode(T.wait)); c.appendChild(box);
  function ol(hd, arr){ c.appendChild(el("h3",null,hd)); var o = el("ol","k"); arr.forEach(function(x){ o.appendChild(el("li",null,x)); }); c.appendChild(o); }
  ol(T.nextH, T.next); ol(T.howH, T.how);
  c.appendChild(el("h3",null,T.safeH)); c.appendChild(el("div","safe",T.safe)); c.appendChild(el("p","disc",T.disc));
  app.appendChild(c);
  var n = 0;
  function show(r){
    if (r && r.name) h.textContent = T.thx + (LANG === "en" ? ", " : " يا ") + r.name;
    if (r && r.s === "booked"){ box.className = "slot"; box.innerHTML = ""; box.appendChild(document.createTextNode(T.booked)); var b = el("b",null,fm(r.iso)); box.appendChild(b); return; }
    if (r && r.s === "declined"){ box.className = "msg"; box.style.display = "block"; box.textContent = T.declined; return; }
    if (r && r.s === "resubmit" && n > 6){ box.className = "slot wait"; box.textContent = T.resub; return; }
    if (++n > 40){ box.className = "slot wait"; box.textContent = T.later; return; }
    setTimeout(go, 15000);
  }
  function go(){ api({a:"status", t:tok}, function(r){
      if (r && r.lang && r.lang !== LANG){ setLang(r.lang); done(tok); return; }
      show(r);
    }, function(){ n++; setTimeout(go, 15000); }); }
  go();
}

var DIAL = "AF93,AL355,DZ213,AD376,AO244,AG1,AR54,AM374,AU61,AT43,AZ994,BS1,BH973,BD880,BB1,BY375,BE32,BZ501,BJ229,BT975,BO591,BA387,BW267,BR55,BN673,BG359,BF226,BI257,CV238,KH855,CM237,CA1,CF236,TD235,CL56,CN86,CO57,KM269,CG242,CD243,CR506,HR385,CU53,CY357,CZ420,DK45,DJ253,DM1,DO1,EC593,EG20,SV503,GQ240,ER291,EE372,SZ268,ET251,FJ679,FI358,FR33,GA241,GM220,GE995,DE49,GH233,GR30,GD1,GT502,GN224,GW245,GY592,HT509,HN504,HK852,HU36,IS354,IN91,ID62,IR98,IQ964,IE353,IL972,IT39,CI225,JM1,JP81,JO962,KZ7,KE254,KI686,XK383,KW965,KG996,LA856,LV371,LB961,LS266,LR231,LY218,LI423,LT370,LU352,MO853,MG261,MW265,MY60,MV960,ML223,MT356,MH692,MR222,MU230,MX52,FM691,MD373,MC377,MN976,ME382,MA212,MZ258,MM95,NA264,NR674,NP977,NL31,NZ64,NI505,NE227,NG234,KP850,MK389,NO47,OM968,PK92,PW680,PS970,PA507,PG675,PY595,PE51,PH63,PL48,PT351,QA974,RO40,RU7,RW250,KN1,LC1,VC1,WS685,SM378,ST239,SA966,SN221,RS381,SC248,SL232,SG65,SK421,SI386,SB677,SO252,ZA27,KR82,SS211,ES34,LK94,SD249,SR597,SE46,CH41,SY963,TW886,TJ992,TZ255,TH66,TL670,TG228,TO676,TT1,TN216,TR90,TM993,TV688,UG256,UA380,AE971,GB44,US1,UY598,UZ998,VU678,VA39,VE58,VN84,YE967,ZM260,ZW263";
function manage(tok){
  var w = el("div","card"); w.style.textAlign = "center"; w.appendChild(el("span","spin")); app.innerHTML = ""; app.appendChild(w);
  api({a:"manage", t:tok}, function(r){
    if (!r || !r.ok){ w.textContent = T.mNone; return; }
    if (r.lang !== LANG){ setLang(r.lang); }
    var LG = LANG === "en" ? "en-GB" : "ar";
    app.innerHTML = ""; var c = el("div","card top"); c.appendChild(el("h2",null,T.mT));
    c.appendChild(el("h3",null,T.mCur)); var cur = el("div","ok",fm(r.cur)); c.appendChild(cur);
    c.appendChild(el("h3",null,T.mHow));
    var ins = [];
    [["Google Meet",T.mMeet],["WhatsApp",T.mWa]].forEach(function(x){ var lb = el("label","o"), i = el("input"); i.type = "radio"; i.name = "p"; i.value = x[0]; if ((r.plat === "WhatsApp") === (x[0] === "WhatsApp")) i.checked = true; lb.appendChild(i); lb.appendChild(el("span",null,x[1])); c.appendChild(lb); ins.push(i); });
    var wb = el("div","safe"); wb.style.display = "none"; wb.appendChild(el("div","h",T.mWaH));
    var D = DIAL.split(",").map(function(x){ return {iso:x.slice(0,2), code:x.slice(2)}; }), dn = null;
    try { dn = new Intl.DisplayNames([LG], {type:"region"}); } catch(e){}
    D.forEach(function(d){ d.n = dn ? dn.of(d.iso) : d.iso; }); D.sort(function(a,b){ return a.n.localeCompare(b.n, LG); });
    var cc = el("select"), best = null, digits = String(r.wa || "").replace(/\D/g,"");
    D.forEach(function(d){ var o = el("option",null,d.n + " (+" + d.code + ")"); o.value = d.iso; cc.appendChild(o); if (digits.indexOf(d.code) === 0 && (!best || d.code.length > best.code.length)) best = d; });
    var row = el("div"); row.style.cssText = "display:flex;gap:6px;direction:ltr;margin-top:8px"; var pre = el("span","ok"); pre.style.cssText = "margin:0;padding:12px;min-width:60px;text-align:center"; var ph = el("input"); ph.type = "tel"; ph.inputMode = "numeric"; ph.placeholder = T.mPh;
    row.appendChild(pre); row.appendChild(ph); wb.appendChild(cc); wb.appendChild(row); c.appendChild(wb);
    if (best){ cc.value = best.iso; ph.value = digits.slice(best.code.length); } else cc.value = "SE";
    function code(){ for (var i = 0; i < D.length; i++) if (D[i].iso === cc.value) return D[i].code; return ""; }
    function sync(){ pre.textContent = "+" + code(); wb.style.display = ins[1].checked ? "block" : "none"; }
    cc.onchange = sync; ins.forEach(function(i){ i.onchange = sync; }); sync();
    c.appendChild(el("h3",null,T.mWhen)); var se = el("select"); r.slots.forEach(function(s){ var o = el("option",null,fm(s)); o.value = s; if (s === r.cur) o.selected = true; se.appendChild(o); }); c.appendChild(se);
    var b = el("button","btn",T.mSave); b.style.marginTop = "18px"; c.appendChild(b); var m = el("p","h"); m.style.textAlign = "center"; c.appendChild(m);
    app.appendChild(c);
    b.onclick = function(){
      var p = ins[1].checked ? "WhatsApp" : "Google Meet", num = "";
      if (p === "WhatsApp"){ var n = ph.value.replace(/\D/g,"").replace(/^0+/,""); if (n.length < 6 || n.length > 13){ m.textContent = T.mBad; return; } num = "+" + code() + n; }
      b.disabled = true; m.textContent = T.sending;
      api({a:"save", t:tok, iso:se.value, p:p, wa:num}, function(x){ b.disabled = false; var rr = x && x.r;
        if (rr === "ok"){ m.textContent = T.mOk; cur.textContent = fm(se.value); } else if (rr === "badwa") m.textContent = T.mBad; else m.textContent = T.mErr; },
        function(){ b.disabled = false; m.textContent = T.err; });
    };
  }, function(){ w.textContent = T.err; });
}

(function start(){
  var mm = P.get("m");
  if (mm){ setLang(LANG || "ar"); manage(mm); return; }
  var d = P.get("done");
  if (d){ setLang(LANG || "ar"); done(d); return; }
  if (!LANG){ setLang("en"); document.documentElement.dir = "rtl"; chooser(); return; }
  setLang(LANG);
  app.innerHTML = ""; var w = el("div","card"); w.style.textAlign = "center"; w.appendChild(el("span","spin")); w.appendChild(document.createTextNode(T.load)); app.appendChild(w);
  api({a:"schema", l:LANG}, function(r){ if (r && r.p1){ S = r; p1(); } else { w.textContent = T.err; } }, function(){ w.textContent = T.err; });
})();
