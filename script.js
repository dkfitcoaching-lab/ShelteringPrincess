var U=[
  {u:"3016",m:"2AE",bd:2,ba:2,sf:1157,pr:1801,av:"Mar 24",a1:1,ps:1.56,
   ft:["Open Layout","Patio/Balcony","In-Unit W/D","Central A/C","Dishwasher","Microwave","Island Kitchen","Ceiling Fan","Red Rock Views","Walk-In Closets","Large Closets","Cable Ready"],
   hl:"THE BEST VALUE ON FLOOR 3. Two bedrooms and two baths at $1,801 — lowest price-per-sqft at $1.56. Available March 24, perfect for April 1 move-in. Second bedroom works as a dedicated office.",
   rc:"TOP PICK",cc:"tp"},
  {u:"3027",m:"1A",bd:1,ba:1,sf:756,pr:1716,av:"Now",a1:1,ps:2.27,
   ft:["Open Layout","Patio/Balcony","In-Unit W/D","Central A/C","Dishwasher","Microwave","Island Kitchen","Ceiling Fan","Mountain Views","Large Closets","Cable Ready"],
   hl:"Strong 1BR with good natural light. Available now — strongest 1-bedroom for April 1 move-in.",rc:"STRONG",cc:""},
  {u:"3007",m:"1A",bd:1,ba:1,sf:756,pr:1781,av:"Now",a1:1,ps:2.36,
   ft:["Open Layout","Patio/Balcony","In-Unit W/D","Central A/C","Dishwasher","Microwave","Island Kitchen","Ceiling Fan","Mountain Views","Large Closets","Cable Ready"],
   hl:"Same 1A layout as 3027, $65/mo more. Near building entrance. Available now.",rc:"GOOD",cc:""},
  {u:"3133",m:"1C",bd:1,ba:1,sf:667,pr:1635,av:"Apr 7",a1:0,ps:2.45,
   ft:["Compact Layout","Patio/Balcony","In-Unit W/D","Central A/C","Dishwasher","Microwave","Ceiling Fan","Large Closets","Cable Ready"],
   hl:"Lowest rent but smallest at 667 sqft. Apr 7 — one week past deadline. May need temp housing.",rc:"BUDGET",cc:""},
  {u:"3050",m:"2B",bd:2,ba:2,sf:1094,pr:1859,av:"May 30",a1:0,ps:1.70,
   ft:["Open Layout","Patio/Balcony","In-Unit W/D","Central A/C","Dishwasher","Microwave","Island Kitchen","Ceiling Fan","Views","Large Closets","Cable Ready"],
   hl:"Solid 2BR but not until late May — 2 months past deadline. Only viable with extended temp housing.",rc:"WAIT",cc:""}
];
var OH={u:"DK-01",m:"SHADOW CREEK",bd:2,ba:2,sf:1275,pr:0,av:"Now — Always",a1:1,ps:0,
  ft:["Private Entry","1st Floor","Patio","Full-Size W/D","Central A/C","Eat-In Kitchen","Dishwasher","Walk-In Closets","Carpet & Vinyl","Window Blinds","Cable Ready","24-Hr Gym","24-Hr Sauna","Outdoor Pool","Tennis & Pickleball Courts","Paved Walking Loop","Wooded Trails","Detached Garage Available","Clubhouse","Playground","On-Site Laundry","5-Min to 24-Hr Gym","Uninhibited Physical Pleasure","Near I-71 & I-77","Top-Rated Schools","Metroparks Nearby"],
  hl:"11385 Somerset Dr, North Royalton, OH 44133 — Shadow Creek of North Royalton. 2BR/2BA private-entry condo, 1,275 sqft. First floor with patio backing to wooded trails. Paved community walking loop through landscaped grounds. On-site 24-hr gym, sauna, outdoor pool, and tennis/pickleball courts. 5-minute drive to a full 24-hr gym. Rent: $0/mo. Utilities: Included. Commute: 0 min.",
  rc:"THE DREAM",cc:"ohio",oh:1};
var AM=["Resort Pool & Spa","24-Hr Fitness","Clubhouse & Lounge","Gated Access","Elevator","Package Service","TV Lounge","Library/Study","Sundeck","On-Site Maintenance","On-Site Mgmt","Community Wi-Fi","Lifestyle Events","Pet Friendly","EV Charging","Storage ($30/mo)","Red Rock Views","Nespresso Kitchen"];
var MI=[{l:"Deposit",v:"$500"},{l:"App Fee",v:"$60"},{l:"Admin",v:"$300"},{l:"Cleaning",v:"$150"},{l:"Fob",v:"$50+"},{l:"Est. Total",v:"$1,060+",h:1}];
var UT=[{n:"Common Electric",v:"$31"},{n:"Common Gas",v:"$5"},{n:"Water",v:"$22–28"},{n:"Sewer",v:"$15"},{n:"Trash",v:"$15"},{n:"Utility Admin",v:"$6"},{n:"Lifestyle",v:"$45"}];
var PK=[{t:"Detached Garage",c:"$95/mo"},{t:"Direct-Access",c:"$145/mo"},{t:"EV Garage",c:"$175/mo"}];
var BC={"TOP PICK":"b-tp",STRONG:"b-st",GOOD:"b-gd",BUDGET:"b-bg",WAIT:"b-wt","THE DREAM":"b-dr"};

var flt="u2k",srt="value",exp=null,ohio=false,fees=false,secretMode=false;

function d(){
  var now=new Date(),dead=new Date("2026-04-01T00:00:00");
  return Math.max(0,Math.ceil((dead-now)/864e5));
}

function rf(){
  var c=document.getElementById("filters"),h="<span class='flbl'>Filter</span>";
  [["u2k","Under $2K (5)"],["a1","Apr 1"],["1b","1 Bed"],["2b","2 Bed"],["all","All"]].forEach(function(x){
    h+="<button class='fbtn"+(flt===x[0]?" on":"")+"' data-f='"+x[0]+"'>"+x[1]+"</button>";
  });
  h+="<span class='spc'></span><span class='flbl'>Sort</span>";
  [["value","$/sqft"],["price","Price"],["size","Size"]].forEach(function(x){
    h+="<button class='fbtn"+(srt===x[0]?" on":"")+"' data-s='"+x[0]+"'>"+x[1]+"</button>";
  });
  c.innerHTML=h;
  c.querySelectorAll("[data-f]").forEach(function(b){b.onclick=function(){flt=b.dataset.f;rf();ru();}});
  c.querySelectorAll("[data-s]").forEach(function(b){b.onclick=function(){srt=b.dataset.s;rf();ru();}});
}

function gu(){
  var a=ohio?U.concat([OH]):U.slice();
  a=a.filter(function(x){
    if(x.oh)return true;
    if(flt==="u2k")return x.pr<2000;
    if(flt==="a1")return x.a1;
    if(flt==="1b")return x.bd===1;
    if(flt==="2b")return x.bd===2;
    return true;
  });
  a.sort(function(a,b){
    if(a.oh)return 1;if(b.oh)return -1;
    if(srt==="value")return a.ps-b.ps;
    if(srt==="price")return a.pr-b.pr;
    if(srt==="size")return b.sf-a.sf;
    return 0;
  });
  return a;
}

function ru(){
  var c=document.getElementById("units"),arr=gu(),h="";
  arr.forEach(function(u,i){
    var o=u.oh,e=exp===u.u;
    h+="<div class='card "+u.cc+"' data-u='"+u.u+"' style='animation-delay:"+i*0.05+"s'>";
    h+="<div class='ch'><div class='ch-top'>";
    h+="<div class='ch-ico"+(o?" oh":"")+"'>";
    h+="<div class='ico-sub'"+(o?" style='color:rgba(0,210,190,0.4)'":"")+">"+( o?"HOME":"UNIT")+"</div>";
    h+="<div class='ico-num"+(o?" oh":"")+"'>"+(o?"OH":u.u)+"</div>";
    h+="<div class='ico-fl'"+(o?" style='color:rgba(0,210,190,0.3)'":"")+">"+( o?"44133":"FL 3")+"</div></div>";
    h+="<div class='ch-info'><div class='ch-tags'>";
    h+="<span class='ch-type'>"+u.bd+"BR · "+u.ba+"BA</span>";
    h+="<span class='ch-model'>"+u.m+"</span>";
    h+="<span class='badge "+(BC[u.rc]||"b-gd")+"'>"+u.rc+"</span>";
    if(u.a1&&!o)h+="<span class='apr'>✓ APR 1</span>";
    h+="</div><div class='ch-meta'>"+u.sf.toLocaleString()+" sqft · "+(o?"11385 Somerset Dr, North Royalton OH":"Available "+u.av)+"</div></div></div>";
    h+="<div class='ch-price'><div><span class='price-n"+(o?" oh":"")+"'>"+(o?"$0":"$"+u.pr.toLocaleString())+"</span></div>";
    h+="<div style='display:flex;align-items:center'><span class='price-s'>"+(o?"/ MO · FOREVER":"/ MO · $"+u.ps.toFixed(2)+"/SQFT")+"</span>";
    h+="<span class='arrow"+(e?" open":"")+"'>▾</span></div></div></div>";
    if(e){
      h+="<div class='ex'><div class='ex-box"+(o?" oh":"")+"'><div class='slbl'"+(o?" style='color:rgba(0,210,190,0.35)'":"")+">Analysis</div>";
      h+="<div class='atxt"+(o?" oh":"")+"'>"+u.hl+"</div></div>";
      h+="<div class='slbl'>Features</div><div class='ftags'>";
      u.ft.forEach(function(f){h+="<span class='ftag'>"+f+"</span>";});
      h+="</div>";
      if(!o){
        h+="<div class='cgrid'><div><div class='slbl'>Monthly</div>";
        [["Rent (incl. fees)","$"+u.pr.toLocaleString()],["+ Parking (opt.)","$95–175"],["+ Damage Waiver","$12"],["+ Storage","$30"]].forEach(function(r){
          h+="<div class='crow'><span>"+r[0]+"</span><span class='cval'>"+r[1]+"</span></div>";
        });
        h+="<div class='crow cdiv'><span>Income Req (3x)</span><span class='cval' style='color:var(--tealD)'>~$"+(u.pr*36).toLocaleString()+"/yr</span></div>";
        h+="</div><div><div class='slbl'>Move-In</div><div class='mgrid'>";
        MI.forEach(function(m){h+="<div class='mcard"+(m.h?" hl":"")+"'><div class='ml'>"+m.l+"</div><div class='mv"+(m.h?" hl":"")+"'>"+m.v+"</div></div>";});
        h+="</div></div></div>";
      }
      h+="</div>";
    }
    h+="</div>";
  });
  c.innerHTML=h;
  c.querySelectorAll("[data-u]").forEach(function(el){
    el.onclick=function(e){
      if(e.target.closest('.ftag,.crow,.mcard,.ex-box'))return;
      exp=exp===el.dataset.u?null:el.dataset.u;
      ru();
    };
  });
}

function init(){
  var dd=d();
  document.getElementById("days").textContent=dd;
  document.getElementById("urgH").textContent=dd>0?dd+" day"+(dd===1?"":"s")+" until April 1st deadline":"April 1st deadline reached";
  rf();ru();
  document.getElementById("amen").innerHTML=AM.map(function(a){return"<div class='aitem'><span class='adot'>◆</span>"+a+"</div>";}).join("");
  var fb="<div class='colbody'><div class='fgrid'><div><div class='slbl'>Utilities (in listed price)</div>";
  UT.forEach(function(f){fb+="<div class='frow'><span>"+f.n+"</span><span class='fv'>"+f.v+"</span></div>";});
  fb+="</div><div><div class='slbl'>Parking</div>";
  PK.forEach(function(p){fb+="<div class='frow'><span>"+p.t+"</span><span class='fv'>"+p.c+"</span></div>";});
  fb+="<div class='slbl' style='margin-top:14px'>Pets</div>";
  fb+="<div class='pinfo'>Small (\u226420\u2033): $350 + $30/mo<br>Large (21\u201329\u2033): $450 + $40/mo<br>Max 2 · Must be spayed/neutered</div>";
  fb+="</div></div></div>";
  document.getElementById("feeBody").innerHTML=fb;
  document.getElementById("feeBtn").onclick=function(){
    fees=!fees;
    document.getElementById("feeBody").style.display=fees?"block":"none";
    document.getElementById("feeArr").style.transform=fees?"rotate(180deg)":"rotate(0)";
  };
  document.getElementById("gem").onclick=function(){
    ohio=!ohio;
    var g=document.getElementById("gem");
    g.textContent=ohio?"\u25C6":"\u25C7";
    g.className="gem"+(ohio?" on":"");
    g.style.animation="none";g.offsetHeight;
    g.style.animation=ohio?"gemFlash .5s ease-out":"gemPulse 6s ease-in-out infinite";
    ru();
    if(ohio){
      var oc=document.querySelector(".card.ohio");
      if(oc)oc.style.animation="ohioReveal .6s cubic-bezier(0.16,1,0.3,1) both";
      window.scrollTo({top:document.body.scrollHeight,behavior:"smooth"});
    }
  };
  var secretStat=document.getElementById("secretStat");
  if(secretStat){
    secretStat.onclick=function(){
      secretMode=!secretMode;
      secretStat.classList.toggle("revealed",secretMode);
      if(secretMode){
        secretStat.querySelector(".stat-l").textContent="FAITH";
        secretStat.querySelector(".stat-v").textContent="\u221E";
        secretStat.style.animation="none";secretStat.offsetHeight;
        secretStat.style.animation="gemFlash .5s ease-out";
      }else{
        secretStat.querySelector(".stat-l").textContent="DEPOSIT";
        secretStat.querySelector(".stat-v").textContent="$500";
        secretStat.style.animation="none";
      }
    };
  }
}
init();
