import { useState, useEffect, useRef, useCallback, useMemo } from "react";

/*
 * ════════════════════════════════════════════
 *   [ SPIDER DRAFT ] — 2026 Fantasy Football
 *   Snake · PPR · spiderstud.io
 * ════════════════════════════════════════════
 */

const TC={ARI:"#97233F",ATL:"#A71930",BAL:"#241773",BUF:"#00338D",CAR:"#0085CA",CHI:"#C83803",CIN:"#FB4F14",CLE:"#FF3C00",DAL:"#869397",DEN:"#FB4F14",DET:"#0076B6",GB:"#203731",HOU:"#A71930",IND:"#002C5F",JAC:"#006778",KC:"#E31837",LAC:"#FFC20E",LAR:"#FFD100",LV:"#A5ACAF",MIA:"#008E97",MIN:"#FFC62F",NE:"#C60C30",NO:"#D3BC8D",NYG:"#A71930",NYJ:"#125740",PHI:"#A5ACAF",PIT:"#FFB612",SF:"#B3995D",SEA:"#69BE28",TB:"#FF7900",TEN:"#4B92DB",WAS:"#FFB612"};

const mk=(id,e,n,p,t,b,r,pts)=>({id,e,n,p,t,b,r,pts});
const DB=[
  mk(1,4430807,"Bijan Robinson","RB","ATL",12,1,310),mk(2,4429795,"Jahmyr Gibbs","RB","DET",5,2,295),
  mk(3,4426515,"Puka Nacua","WR","LAR",6,3,290),mk(4,4362628,"Ja'Marr Chase","WR","CIN",10,4,288),
  mk(5,4242335,"Jonathan Taylor","RB","IND",14,5,278),mk(6,4431649,"Jaxon Smith-Njigba","WR","SEA",10,6,275),
  mk(7,3117251,"Christian McCaffrey","RB","SF",9,7,272),mk(8,4429160,"De'Von Achane","RB","MIA",6,8,268),
  mk(9,4241389,"CeeDee Lamb","WR","DAL",7,9,265),mk(10,4360238,"Amon-Ra St. Brown","WR","DET",5,10,262),
  mk(11,3918298,"Josh Allen","QB","BUF",12,11,380),mk(12,4711228,"Brock Bowers","TE","LV",10,12,245),
  mk(13,4379399,"James Cook","RB","BUF",12,13,255),mk(14,4432053,"Drake London","WR","ATL",12,14,252),
  mk(15,4710143,"Malik Nabers","WR","NYG",11,15,250),mk(16,4890973,"Ashton Jeanty","RB","LV",10,16,248),
  mk(17,4426348,"Jayden Daniels","QB","WAS",14,17,365),mk(18,4431452,"Drake Maye","QB","NE",14,18,370),
  mk(19,4685382,"Omarion Hampton","RB","LAC",5,19,242),mk(20,4432710,"TreVeyon Henderson","RB","NE",14,20,240),
  mk(21,3916387,"Lamar Jackson","QB","BAL",14,21,362),mk(22,4362238,"Chase Brown","RB","CIN",10,22,235),
  mk(23,4429022,"Garrett Wilson","WR","NYJ",11,23,232),mk(24,3929630,"Saquon Barkley","RB","PHI",5,24,230),
  mk(25,4596448,"Bucky Irving","RB","TB",11,25,228),mk(26,4040715,"Jalen Hurts","QB","PHI",5,26,355),
  mk(27,4239993,"Tee Higgins","WR","CIN",10,27,225),mk(28,4710166,"Brian Thomas Jr.","WR","JAC",9,28,222),
  mk(29,4427366,"Breece Hall","RB","NYJ",11,29,220),mk(30,3915511,"Joe Burrow","QB","CIN",10,30,350),
  mk(31,3043078,"Derrick Henry","RB","BAL",14,31,218),mk(32,4430737,"Kyren Williams","RB","LAR",6,32,215),
  mk(33,3116406,"Terry McLaurin","WR","WAS",14,33,212),mk(34,4696074,"Marvin Harrison Jr.","WR","ARI",14,34,210),
  mk(35,4047365,"Josh Jacobs","RB","GB",10,35,208),mk(36,4432725,"George Pickens","WR","DAL",7,36,205),
  mk(37,4568490,"RJ Harvey","RB","DEN",14,37,204),mk(38,4696981,"Cam Skattebo","RB","NYG",11,38,202),
  mk(39,4689114,"Jaxson Dart","QB","NYG",11,39,340),mk(40,4431611,"Caleb Williams","QB","CHI",11,40,338),
  mk(41,4697815,"Tetairoa McMillan","WR","CAR",14,41,200),mk(42,4685702,"Quinshon Judkins","RB","CLE",10,42,198),
  mk(43,4688380,"Cameron Ward","QB","TEN",5,43,295),mk(44,4877706,"Jayden Higgins","WR","HOU",14,44,192),
  mk(45,0,"Tyler Warren","TE","IND",14,45,190),mk(46,0,"Colston Loveland","TE","CHI",11,46,185),
  mk(47,0,"Emeka Egbuka","WR","TB",11,47,182),mk(48,0,"Matthew Golden","WR","GB",10,48,178),
  mk(49,0,"Kaleb Johnson","RB","PIT",9,49,176),mk(50,0,"Harold Fannin Jr.","TE","KC",6,50,174),
  mk(51,0,"Luther Burden III","WR","CHI",11,51,170),mk(52,0,"Dylan Sampson","RB","CLE",10,52,135),
  mk(53,0,"Bhayshul Tuten","RB","JAC",9,53,130),mk(54,0,"Jaydon Blue","RB","DAL",7,54,125),
  mk(55,4046692,"Deebo Samuel","WR","SF",9,55,195),mk(56,3917914,"DK Metcalf","WR","SEA",10,56,193),
  mk(57,4567048,"Trey McBride","TE","ARI",14,57,188),mk(58,3916985,"DJ Moore","WR","BUF",12,58,186),
  mk(59,4239996,"Travis Etienne Jr.","RB","JAC",9,59,184),mk(60,4361579,"Javonte Williams","RB","DAL",7,60,180),
  mk(61,4259545,"D'Andre Swift","RB","CHI",11,61,177),mk(62,4426338,"Bo Nix","QB","DEN",14,62,332),
  mk(63,2577417,"Dak Prescott","QB","DAL",7,63,328),mk(64,4570560,"Tank Dell","WR","HOU",14,64,175),
  mk(65,4710167,"Rome Odunze","WR","CHI",11,65,173),mk(66,4711389,"Xavier Worthy","WR","KC",6,66,171),
  mk(67,4432791,"Sam LaPorta","TE","DET",5,67,169),mk(68,4361741,"Brock Purdy","QB","SF",9,68,320),
  mk(69,3139477,"Patrick Mahomes","QB","KC",6,69,318),mk(70,4038815,"Rico Dowdle","RB","CAR",11,70,167),
  mk(71,4360560,"Wan'Dale Robinson","WR","NYG",11,71,165),mk(72,4360248,"Jaylen Waddle","WR","MIA",6,72,163),
  mk(73,4036006,"Tony Pollard","RB","TEN",5,73,161),mk(74,3045147,"James Conner","RB","ARI",14,74,159),
  mk(75,3054850,"Alvin Kamara","RB","NO",12,75,157),mk(76,4362081,"Kyle Pitts","TE","ATL",12,76,155),
  mk(77,3917975,"Christian Kirk","WR","JAC",9,77,153),mk(78,2580216,"Keenan Allen","WR","CHI",11,78,151),
  mk(79,4360310,"Trevor Lawrence","QB","JAC",9,79,310),mk(80,4038941,"Justin Herbert","QB","LAC",5,80,305),
  mk(81,4361529,"Isiah Pacheco","RB","KC",6,81,149),mk(82,4241416,"Chuba Hubbard","RB","CAR",11,82,147),
  mk(83,4429013,"Zay Flowers","WR","BAL",14,83,145),mk(84,16800,"Mike Evans","WR","BAL",14,84,143),
  mk(85,4360948,"Dalton Kincaid","TE","BUF",12,85,141),mk(86,3040151,"George Kittle","TE","SF",9,86,139),
  mk(87,4047650,"Diontae Johnson","WR","HOU",14,87,137),mk(88,4429059,"Woody Marks","RB","HOU",14,88,136),
  mk(89,4608686,"Kyle Monangai","RB","CHI",11,89,134),mk(90,3052587,"Baker Mayfield","QB","TB",11,90,298),
  mk(91,3929645,"Courtland Sutton","WR","DEN",14,91,132),mk(92,4371838,"Tyler Allgeier","RB","ATL",12,92,130),
  mk(93,3046779,"Jared Goff","QB","DET",5,93,292),mk(94,3051889,"Mark Andrews","TE","BAL",14,94,128),
  mk(95,4710150,"Ladd McConkey","WR","LAC",5,95,126),mk(96,4569987,"Jaylen Warren","RB","PIT",9,96,124),
  mk(97,4432809,"Quentin Johnston","WR","LAC",5,97,122),mk(98,4360234,"Rashod Bateman","WR","BAL",14,98,120),
  mk(99,4036378,"Jordan Love","QB","GB",10,99,285),mk(100,3051876,"Evan Engram","TE","JAC",9,100,118),
  mk(101,4426385,"Zach Charbonnet","RB","SEA",10,101,116),mk(102,4711218,"Adonai Mitchell","WR","IND",14,102,114),
  mk(103,4241478,"DeVonta Smith","WR","PHI",5,103,112),mk(104,16757,"Davante Adams","WR","LAR",6,104,110),
  mk(105,4432577,"C.J. Stroud","QB","HOU",14,105,280),mk(106,4360689,"Tyler Shough","QB","NO",12,106,275),
  mk(107,3051392,"Pat Freiermuth","TE","PIT",9,107,108),mk(108,4711376,"Jaylen Wright","RB","MIA",6,108,106),
  mk(109,16460,"Adam Thielen","WR","CAR",11,109,104),mk(110,3040504,"David Njoku","TE","CLE",10,110,102),
  mk(111,16731,"Brandin Cooks","WR","DAL",7,111,100),mk(112,4429836,"Khalil Shakir","WR","BUF",12,112,98),
  mk(113,4242478,"Jerry Jeudy","WR","CLE",10,113,96),mk(114,4241457,"Najee Harris","RB","PIT",9,114,94),
  mk(115,4685720,"Bryce Young","QB","CAR",11,115,265),mk(116,4429096,"Blake Corum","RB","LAR",6,116,92),
  mk(117,4241985,"J.K. Dobbins","RB","DEN",14,117,90),mk(118,3128429,"Dalton Schultz","TE","HOU",14,118,88),
  mk(119,3929924,"Jakobi Meyers","WR","JAC",9,119,86),mk(120,4569173,"Rhamondre Stevenson","RB","NE",14,120,84),
  mk(121,4360423,"Michael Penix Jr.","QB","ATL",12,121,260),mk(122,4429275,"Trey Benson","RB","ARI",14,122,82),
  mk(123,4241463,"Cole Kmet","TE","CHI",11,123,80),mk(124,4362249,"Jayden Reed","WR","GB",10,124,78),
  mk(125,4429339,"Dontayvion Wicks","WR","GB",10,125,76),mk(126,4432762,"Shedeur Sanders","QB","CLE",10,126,255),
  mk(127,4567163,"Isaac TeSlaa","WR","DET",5,127,74),mk(128,4575131,"Jacory Croskey-Merritt","RB","WAS",14,128,72),
  mk(129,4362529,"Cade Otton","TE","TB",11,129,70),mk(130,4241479,"Tua Tagovailoa","QB","MIA",6,130,248),
  mk(131,3128390,"Chris Godwin","WR","TB",11,131,68),mk(132,4035538,"David Montgomery","RB","HOU",5,132,66),
  mk(133,3917315,"Kyler Murray","QB","ARI",14,133,235),mk(134,4242512,"Malik Willis","QB","GB",10,134,225),
  mk(135,3042519,"Aaron Jones","RB","MIN",8,135,64),
  // ═══ 2026 INCOMING ROOKIE CLASS ═══
  mk(140,0,"Fernando Mendoza","QB","LV",10,140,220),mk(141,0,"Dante Moore","QB","PIT",9,141,210),
  mk(142,0,"Ty Simpson","QB","NYJ",11,142,205),mk(143,0,"Jeremiyah Love","RB","TEN",5,143,170),
  mk(144,0,"Emmett Johnson","RB","HOU",14,144,150),mk(145,0,"Kenyon Sadiq","TE","WAS",14,145,105),
  mk(146,0,"Tre Harris","WR","NO",12,146,100),mk(147,0,"Arvell Reese","LB","NYJ",11,147,45),
  mk(148,0,"Francis Mauigoa","OL","ARI",14,148,40),mk(149,0,"Spencer Fano","OL","CLE",10,149,38),
  mk(150,0,"Rueben Bain Jr.","DL","NO",12,150,42),mk(151,0,"Sonny Styles","LB","WAS",14,151,44),
  mk(152,0,"Caleb Downs","S","CIN",10,152,40),mk(153,0,"Mansoor Delane","CB","DEN",14,153,38),
  // DST
  mk(201,0,"49ers D/ST","DST","SF",9,160,130),mk(202,0,"Browns D/ST","DST","CLE",10,161,125),
  mk(203,0,"Cowboys D/ST","DST","DAL",7,162,122),mk(204,0,"Bills D/ST","DST","BUF",12,163,120),
  mk(205,0,"Jets D/ST","DST","NYJ",11,164,118),mk(206,0,"Eagles D/ST","DST","PHI",5,165,116),
  mk(207,0,"Bears D/ST","DST","CHI",11,166,114),mk(208,0,"Seahawks D/ST","DST","SEA",10,167,112),
  mk(209,0,"Steelers D/ST","DST","PIT",9,168,110),mk(210,0,"Ravens D/ST","DST","BAL",14,169,108),
  mk(211,0,"Chiefs D/ST","DST","KC",6,170,106),mk(212,0,"Broncos D/ST","DST","DEN",14,171,104),
  // K
  mk(221,0,"Brandon Aubrey","K","DAL",7,175,148),mk(222,0,"Justin Tucker","K","BAL",14,176,145),
  mk(223,0,"Harrison Butker","K","KC",6,177,142),mk(224,0,"Jake Elliott","K","PHI",5,178,140),
  mk(225,0,"Tyler Bass","K","BUF",12,179,138),mk(226,0,"Evan McPherson","K","CIN",10,180,136),
  mk(227,0,"Ka'imi Fairbairn","K","HOU",14,181,134),mk(228,0,"Chris Boswell","K","PIT",9,182,132),
  mk(229,0,"Cairo Santos","K","CHI",11,183,130),mk(230,0,"Jason Myers","K","SEA",10,184,128),
];
const ALL=DB.filter((p,i,a)=>a.findIndex(x=>x.id===p.id)===i);
const BOTS=["Marcus","Tyler","Jaylen","DeAndre","Kwame","Ricky","Jordan","Darius","Trent","Xavier","Malik","Corey","Terrance","Devon","Khalil"];

// ─── AVATAR ─────────────────────────────────────────────────────────────────
const Av=({e,n,t,sz=80,rd:isRound=false,style:sx={}})=>{
  const[s,setS]=useState(e?"try":"fb");
  const init=(n||"").split(" ").map(w=>w[0]).join("").slice(0,2);
  const c=TC[t]||"#444";
  const url=`https://a.espncdn.com/combiner/i?img=/i/headshots/nfl/players/full/${e}.png&w=${sz*3}&h=${Math.round(sz*2.2)}`;

  if(s==="try")return(
    <div style={{width:sz,height:sz,borderRadius:isRound?"50%":6,overflow:"hidden",position:"relative",flexShrink:0,background:"#111",...sx}}>
      <img src={url} alt="" crossOrigin="anonymous" onLoad={()=>setS("ok")} onError={()=>setS("fb")}
        style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"50%",background:"linear-gradient(transparent,rgba(0,0,0,0.75))",pointerEvents:"none"}}/>
    </div>
  );
  if(s==="ok")return(
    <div style={{width:sz,height:sz,borderRadius:isRound?"50%":6,overflow:"hidden",position:"relative",flexShrink:0,...sx}}>
      <img src={url} alt="" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:"50%",background:"linear-gradient(transparent,rgba(0,0,0,0.75))",pointerEvents:"none"}}/>
    </div>
  );
  return(
    <div style={{width:sz,height:sz,borderRadius:isRound?"50%":6,overflow:"hidden",position:"relative",flexShrink:0,
      background:`linear-gradient(145deg, #0f0f0f 0%, ${c}18 60%, #0a0a0a 100%)`,...sx}}>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
        <span style={{fontSize:Math.max(sz*0.32,10),fontWeight:900,color:`${c}55`,letterSpacing:1}}>{init}</span>
      </div>
      <div style={{position:"absolute",bottom:0,left:0,right:0,height:2,background:c,opacity:0.3}}/>
    </div>
  );
};

// ─── MAIN COMPONENT ─────────────────────────────────────────────────────────
export default function SpiderDraft(){
  const F="'Geist Mono','SF Mono','Fira Code','JetBrains Mono',monospace";
  const[ph,setPh]=useState("lobby");
  const[nT,setNT]=useState(10);const[nR,setNR]=useState(15);const[myI,setMyI]=useState(0);
  const[names,setNames]=useState([]);const[spd,setSpd]=useState(800);
  const[lobby,setLobby]=useState([{name:"You",rdy:true,me:true}]);
  const[code]=useState(()=>Math.random().toString(36).slice(2,8).toUpperCase());
  const[uN,setUN]=useState("You");
  const[pk,setPk]=useState(0);const[board,setBoard]=useState([]);const[ros,setRos]=useState({});
  const[pool,setPool]=useState([]);const[flt,setFlt]=useState("ALL");const[srch,setSrch]=useState("");
  const[tab,setTab]=useState("roster");const[log,setLog]=useState([]);const[flash,setFlash]=useState(null);
  const tmr=useRef(null);const total=nT*nR;

  useEffect(()=>{if(ph!=="lobby")return;let i=0;
    const iv=setInterval(()=>{if(i<nT-1){setLobby(p=>p.length>=nT?p:[...p,{name:BOTS[i%BOTS.length],rdy:Math.random()>0.1,me:false}]);i++;}},1100);
    const r=setInterval(()=>setLobby(p=>p.map(x=>x.me?x:{...x,rdy:true})),3500);
    return()=>{clearInterval(iv);clearInterval(r);};},[ph,nT]);

  const tF=useCallback(p=>{const r=Math.floor(p/nT);return r%2===0?p%nT:nT-1-p%nT;},[nT]);
  const rF=useCallback(p=>Math.floor(p/nT)+1,[nT]);

  const aiP=useCallback((av,roster)=>{
    const ct={};roster.forEach(p=>ct[p.p]=(ct[p.p]||0)+1);
    const need=[];if((ct.QB||0)<1)need.push("QB");if((ct.RB||0)<2)need.push("RB");if((ct.WR||0)<2)need.push("WR");if((ct.TE||0)<1)need.push("TE");
    const rd=rF(pk);if(rd>=nR-1&&(ct.K||0)<1){const k=av.find(x=>x.p==="K");if(k)return k;}
    if(rd>=nR-2&&(ct.DST||0)<1){const d=av.find(x=>x.p==="DST");if(d)return d;}
    let best=av[0],bs=-1e9;for(const x of av.slice(0,40)){let s=(200-x.r)+x.pts/8+Math.random()*12;if(need.includes(x.p))s+=22;if((x.p==="K"||x.p==="DST")&&rd<nR-2)s-=150;if(s>bs){bs=s;best=x;}}return best;
  },[rF,pk,nR]);

  const doP=useCallback(pl=>{
    const ti=tF(pk);setBoard(b=>[...b,{pk,ti,player:pl}]);setRos(r=>({...r,[ti]:[...(r[ti]||[]),pl]}));
    setPool(p=>p.filter(x=>x.id!==pl.id));
    setLog(l=>[...l,`${rF(pk)}.${pk%nT+1}  ${names[ti]||`T${ti+1}`} → ${pl.n} (${pl.p})`]);
    if(ti===myI){setFlash(pl);setTimeout(()=>setFlash(null),2200);}
    if(pk+1>=total){setPk(pk+1);setPh("complete");}else setPk(pk+1);
  },[pk,tF,rF,nT,names,total,myI]);

  useEffect(()=>{if(ph!=="drafting"||pk>=total)return;
    if(tF(pk)!==myI){tmr.current=setTimeout(()=>{const p=aiP(pool,ros[tF(pk)]||[]);if(p)doP(p);},spd);}
    return()=>clearTimeout(tmr.current);},[pk,ph,tF,myI,pool,ros,aiP,doP,spd,total]);

  const fl=useMemo(()=>{let l=pool;if(flt!=="ALL")l=l.filter(x=>x.p===flt);
    if(srch)l=l.filter(x=>x.n.toLowerCase().includes(srch.toLowerCase()));
    return l.sort((a,b)=>a.r-b.r);},[pool,flt,srch]);

  const go=()=>{const n=lobby.map(p=>p.me?(uN||"You"):p.name);while(n.length<nT)n.push(BOTS[n.length%BOTS.length]);
    setNames(n);const r={};for(let i=0;i<nT;i++)r[i]=[];setRos(r);setPool([...ALL]);setPk(0);setBoard([]);setLog([]);setPh("drafting");};

  const gr=ti=>{const r=ros[ti]||[];if(!r.length)return"-";let t=0;r.forEach(p=>{const d=board.find(x=>x.player.id===p.id);if(d)t+=(d.pk+1)-p.r;});const a=t/r.length;if(a>10)return"A+";if(a>6)return"A";if(a>3)return"A-";if(a>1)return"B+";if(a>-2)return"B";if(a>-5)return"B-";return"C+";};

  const myR=ros[myI]||[];const myCt={};myR.forEach(x=>myCt[x.p]=(myCt[x.p]||0)+1);const myPts=myR.reduce((a,x)=>a+x.pts,0);

  // shared
  const bg="#080808",sf="#0e0e0e",bd="#1a1a1a",t1="#e8e8e8",t2="#888",t3="#444",t4="#2a2a2a";

  // ═══ LOBBY ═══
  if(ph==="lobby"){
    const ok=lobby.length>=nT&&lobby.every(x=>x.rdy);
    return(
      <div style={{minHeight:"100vh",background:bg,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:F,padding:20,color:t1}}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600;800;900&display=swap');`}</style>
        <div style={{maxWidth:540,width:"100%"}}>
          <div style={{textAlign:"center",marginBottom:32}}>
            <div style={{fontSize:9,letterSpacing:5,color:t3,fontWeight:600}}>SPIDERSTUD.IO PRESENTS</div>
            <h1 style={{fontSize:34,fontWeight:900,margin:"8px 0 0",letterSpacing:"-0.03em"}}>[ SPIDER DRAFT ]</h1>
            <p style={{fontSize:11,color:t3,marginTop:6,letterSpacing:1}}>2026 FANTASY FOOTBALL — SNAKE DRAFT — PPR</p>
          </div>
          <div style={{background:sf,border:`1px solid ${bd}`,borderRadius:12,overflow:"hidden"}}>
            {/* Room */}
            <div style={{padding:"20px 24px",borderBottom:`1px solid ${bd}`,display:"flex",justifyContent:"space-between",alignItems:"flex-end"}}>
              <div>
                <div style={{fontSize:9,color:t3,fontWeight:700,letterSpacing:2,marginBottom:4}}>[ ROOM CODE ]</div>
                <div style={{fontSize:24,fontWeight:900,letterSpacing:5}}>{code}</div>
              </div>
              <div style={{fontSize:11,color:t2,textAlign:"right"}}>{lobby.length}/{nT} joined</div>
            </div>
            {/* Config */}
            <div style={{padding:"16px 24px",borderBottom:`1px solid ${bd}`,display:"flex",flexWrap:"wrap",gap:16}}>
              {[
                {label:"01 · NAME",content:<input value={uN} onChange={e=>setUN(e.target.value)} style={{padding:"6px 10px",borderRadius:4,border:`1px solid ${bd}`,background:bg,color:t1,fontSize:12,fontFamily:F,outline:"none",width:100}}/>},
                {label:"02 · PICK",content:<div style={{display:"flex",gap:3}}>{Array.from({length:Math.min(nT,8)},(_,i)=>(
                  <button key={i} onClick={()=>setMyI(i)} style={{width:28,height:28,borderRadius:4,border:`1px solid ${myI===i?t1:bd}`,background:myI===i?t1:"transparent",color:myI===i?bg:t3,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:F}}>{i+1}</button>
                ))}</div>},
                {label:"03 · TEAMS",content:<div style={{display:"flex",gap:3}}>{[8,10,12,14].map(n=>(
                  <button key={n} onClick={()=>{setNT(n);setLobby(p=>[p[0]]);}} style={{padding:"5px 10px",borderRadius:4,border:`1px solid ${nT===n?t1:bd}`,background:nT===n?t1:"transparent",color:nT===n?bg:t3,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:F}}>{n}</button>
                ))}</div>},
                {label:"04 · ROUNDS",content:<div style={{display:"flex",gap:3}}>{[13,15,16].map(n=>(
                  <button key={n} onClick={()=>setNR(n)} style={{padding:"5px 10px",borderRadius:4,border:`1px solid ${nR===n?t1:bd}`,background:nR===n?t1:"transparent",color:nR===n?bg:t3,fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:F}}>{n}</button>
                ))}</div>},
              ].map(({label,content},i)=>(
                <div key={i}>
                  <div style={{fontSize:8,fontWeight:700,color:t3,letterSpacing:1,marginBottom:5}}>{label}</div>
                  {content}
                </div>
              ))}
            </div>
            {/* Lobby */}
            <div style={{padding:"16px 24px"}}>
              <div style={{fontSize:8,fontWeight:700,color:t3,letterSpacing:1,marginBottom:8}}>05 · PLAYERS</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
                {lobby.map((x,i)=>(
                  <div key={i} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 12px",borderRadius:6,border:`1px solid ${x.me?t4:bd}`,background:x.me?"rgba(255,255,255,0.02)":"transparent"}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:x.rdy?"#4ade80":t3,boxShadow:x.rdy?"0 0 6px rgba(74,222,128,0.3)":"none",flexShrink:0}}/>
                    <span style={{fontSize:12,fontWeight:600,flex:1}}>{x.name}</span>
                    <span style={{fontSize:8,color:t3,fontWeight:600}}>{x.rdy?"READY":"..."}</span>
                  </div>
                ))}
                {Array.from({length:Math.max(0,nT-lobby.length)},(_,i)=>(
                  <div key={`e${i}`} style={{padding:"9px 12px",borderRadius:6,border:`1px dashed ${bd}`,fontSize:10,color:"#222"}}>Waiting...</div>
                ))}
              </div>
            </div>
            <div style={{padding:"12px 24px 22px"}}>
              <button onClick={go} style={{width:"100%",padding:"14px",borderRadius:8,border:"none",cursor:"pointer",background:ok?t1:t3,color:bg,fontSize:12,fontWeight:900,letterSpacing:2,fontFamily:F,transition:"all 0.2s"}}>{ok?"START DRAFT":"WAITING FOR PLAYERS..."}</button>
            </div>
          </div>
        </div>
      </div>);
  }

  // ═══ COMPLETE ═══
  if(ph==="complete"){
    const gs=Array.from({length:nT},(_,i)=>({i,n:names[i],g:gr(i),r:ros[i]||[]})).sort((a,b)=>a.g>b.g?-1:1);
    return(
      <div style={{minHeight:"100vh",background:bg,fontFamily:F,padding:24,color:t1}}>
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600;800;900&display=swap');`}</style>
        <div style={{maxWidth:880,margin:"0 auto"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <div style={{fontSize:9,letterSpacing:4,color:t3,fontWeight:700}}>[ SPIDER DRAFT ] — RESULTS</div>
            <div style={{fontSize:56,fontWeight:900,marginTop:10,lineHeight:1}}>{gr(myI)}</div>
            <div style={{fontSize:12,color:t2,marginTop:8}}>{myR.length} players · {myPts} proj pts</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))",gap:8}}>
            {gs.map((t,i)=>(
              <div key={t.i} style={{background:t.i===myI?"rgba(255,255,255,0.03)":sf,border:`1px solid ${t.i===myI?t4:bd}`,borderRadius:10,padding:"14px 16px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                  <span style={{fontSize:11,fontWeight:700,color:t.i===myI?t1:t2}}>#{i+1} {t.n}</span>
                  <span style={{fontSize:22,fontWeight:900}}>{t.g}</span>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:3}}>
                  {t.r.slice(0,8).map(pl=>(
                    <div key={pl.id} style={{textAlign:"center"}}>
                      <Av e={pl.e} n={pl.n} t={pl.t} sz={28} rd style={{margin:"0 auto"}}/>
                      <div style={{fontSize:7,color:t3,marginTop:2}}>{pl.n.split(" ").pop()}</div>
                    </div>))}
                </div>
              </div>))}
          </div>
          <div style={{textAlign:"center",marginTop:28}}>
            <button onClick={()=>{setPh("lobby");setLobby([{name:"You",rdy:true,me:true}]);}} style={{padding:"12px 36px",borderRadius:8,border:"none",cursor:"pointer",background:t1,color:bg,fontSize:11,fontWeight:800,letterSpacing:2,fontFamily:F}}>NEW DRAFT</button>
          </div>
        </div>
      </div>);
  }

  // ═══ DRAFTING ═══
  const cT=tF(pk),isMe=cT===myI,rd=rF(pk);
  return(
    <div style={{height:"100vh",background:bg,fontFamily:F,display:"flex",flexDirection:"column",color:t1,overflow:"hidden"}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600;800;900&display=swap');*::-webkit-scrollbar{width:4px}*::-webkit-scrollbar-track{background:#0a0a0a}*::-webkit-scrollbar-thumb{background:#222;border-radius:2px}`}</style>
      
      {/* HEADER */}
      <div style={{background:"#0b0b0b",borderBottom:`1px solid ${bd}`,padding:"8px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",flexShrink:0,gap:8,flexWrap:"wrap"}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:12,fontWeight:900,letterSpacing:"-0.02em"}}>[ SPIDER DRAFT ]</span>
          <div style={{width:1,height:16,background:bd}}/>
          <span style={{fontSize:10,color:t2,fontWeight:600}}>Rd {rd} · Pk {pk%nT+1}</span>
          <div style={{background:isMe?"rgba(255,255,255,0.05)":sf,border:`1px solid ${isMe?t4:bd}`,borderRadius:6,padding:"5px 14px"}}>
            <div style={{fontSize:8,color:t3,fontWeight:700,letterSpacing:1}}>ON THE CLOCK</div>
            <div style={{fontSize:13,fontWeight:900,color:isMe?t1:t2}}>{isMe?"YOUR PICK":names[cT]}</div>
          </div>
        </div>
        <div style={{display:"flex",gap:6,alignItems:"center"}}>
          {["QB","RB","WR","TE"].map(pos=>(
            <div key={pos} style={{background:sf,border:`1px solid ${bd}`,borderRadius:4,padding:"3px 8px",textAlign:"center",minWidth:28}}>
              <div style={{fontSize:7,color:t3,fontWeight:700}}>{pos}</div>
              <div style={{fontSize:11,fontWeight:900,color:myCt[pos]?t1:"#1a1a1a"}}>{myCt[pos]||0}</div>
            </div>))}
          <div style={{background:sf,border:`1px solid ${bd}`,borderRadius:4,padding:"3px 10px",textAlign:"center",marginLeft:4}}>
            <div style={{fontSize:7,color:t3,fontWeight:700}}>PICK</div>
            <div style={{fontSize:11,fontWeight:900}}>{pk+1}<span style={{color:t3}}>/{total}</span></div>
          </div>
        </div>
      </div>

      {/* FLASH */}
      {flash&&(
        <div style={{background:"rgba(255,255,255,0.03)",borderBottom:`1px solid ${bd}`,padding:"8px 16px",display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
          <Av e={flash.e} n={flash.n} t={flash.t} sz={40} rd/>
          <div><div style={{fontSize:13,fontWeight:900}}>✓ {flash.n}</div>
          <div style={{fontSize:9,color:t2}}>{flash.p} · {flash.t} · {flash.pts} pts</div></div>
        </div>)}

      {/* MAIN */}
      <div style={{flex:1,display:"flex",overflow:"hidden"}}>
        {/* PLAYER GRID */}
        <div style={{flex:1,display:"flex",flexDirection:"column",borderRight:`1px solid ${bd}`,minWidth:0}}>
          {/* Filters */}
          <div style={{padding:"6px 10px",display:"flex",gap:4,alignItems:"center",borderBottom:`1px solid ${bd}`,flexShrink:0,flexWrap:"wrap"}}>
            {["ALL","QB","RB","WR","TE","K","DST"].map(x=>(
              <button key={x} onClick={()=>setFlt(x)} style={{padding:"4px 10px",borderRadius:4,border:`1px solid ${flt===x?t1:bd}`,background:flt===x?t1:"transparent",color:flt===x?bg:t3,fontSize:9,fontWeight:700,cursor:"pointer",fontFamily:F,transition:"all 0.15s"}}>{x}</button>
            ))}
            <input type="text" placeholder="Search..." value={srch} onChange={e=>setSrch(e.target.value)} style={{marginLeft:"auto",padding:"4px 10px",borderRadius:4,border:`1px solid ${bd}`,background:bg,color:t1,fontSize:10,width:100,outline:"none",fontFamily:F}}/>
            <span style={{fontSize:9,color:t3,marginLeft:4}}>{fl.length}</span>
          </div>

          {/* Grid */}
          <div style={{flex:1,overflowY:"auto",padding:6}}>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(130px,1fr))",gap:5}}>
              {fl.map(pl=>(
                <div key={pl.id} onClick={()=>{if(isMe)doP(pl);}}
                  style={{background:sf,border:`1px solid ${bd}`,borderRadius:8,overflow:"hidden",cursor:isMe?"pointer":"default",opacity:isMe?1:0.3,transition:"all 0.15s ease",position:"relative"}}
                  onMouseEnter={e=>{if(isMe){e.currentTarget.style.borderColor="#333";e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 30px rgba(0,0,0,0.6)";}}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=bd;e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";}}>
                  <Av e={pl.e} n={pl.n} t={pl.t} sz={130} style={{width:"100%",height:105,borderRadius:0}}/>
                  <div style={{position:"absolute",top:5,left:5,background:"rgba(0,0,0,0.6)",borderRadius:3,padding:"1px 6px",fontSize:8,fontWeight:800,color:t2,backdropFilter:"blur(4px)"}}>{pl.r}</div>
                  <div style={{position:"absolute",top:5,right:5,background:"rgba(0,0,0,0.6)",borderRadius:3,padding:"1px 6px",fontSize:8,fontWeight:800,color:t1,backdropFilter:"blur(4px)"}}>{pl.p}</div>
                  <div style={{padding:"7px 8px 9px"}}>
                    <div style={{fontSize:11,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",lineHeight:1.2}}>{pl.n}</div>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:3}}>
                      <span style={{fontSize:9,color:t3}}>{pl.t} · BYE {pl.b}</span>
                      <span style={{fontSize:10,fontWeight:900,color:t2}}>{pl.pts}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SIDEBAR */}
        <div style={{width:260,display:"flex",flexDirection:"column",flexShrink:0}}>
          <div style={{display:"flex",borderBottom:`1px solid ${bd}`,flexShrink:0}}>
            {[{k:"roster",l:"Roster"},{k:"board",l:"Board"},{k:"log",l:"Log"}].map(t=>(
              <button key={t.k} onClick={()=>setTab(t.k)} style={{flex:1,padding:"8px 0",border:"none",cursor:"pointer",fontFamily:F,background:tab===t.k?"rgba(255,255,255,0.02)":"transparent",borderBottom:tab===t.k?`2px solid ${t1}`:"2px solid transparent",color:tab===t.k?t1:t3,fontSize:9,fontWeight:700,letterSpacing:1}}>{t.l}</button>
            ))}
          </div>
          <div style={{flex:1,overflowY:"auto",padding:6}}>
            {tab==="roster"&&(
              !myR.length?<div style={{textAlign:"center",padding:32,color:"#222",fontSize:10}}>Draft players to build your roster</div>:
              <div>
                <div style={{background:sf,border:`1px solid ${bd}`,borderRadius:6,padding:"8px",marginBottom:6,textAlign:"center"}}>
                  <div style={{fontSize:8,color:t3,fontWeight:700,letterSpacing:2}}>PROJECTED TOTAL</div>
                  <div style={{fontSize:22,fontWeight:900,marginTop:2}}>{myPts}<span style={{fontSize:10,color:t3,marginLeft:4}}>pts</span></div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
                  {myR.map(pl=>(
                    <div key={pl.id} style={{background:sf,border:`1px solid ${bd}`,borderRadius:6,overflow:"hidden",textAlign:"center"}}>
                      <Av e={pl.e} n={pl.n} t={pl.t} sz={60} style={{width:"100%",height:52,borderRadius:0}}/>
                      <div style={{padding:"4px 4px 6px"}}>
                        <div style={{fontSize:9,fontWeight:800,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{pl.n}</div>
                        <div style={{fontSize:8,color:t3,marginTop:1}}>{pl.p} · {pl.t}</div>
                      </div>
                    </div>))}
                </div>
              </div>)}
            {tab==="board"&&(
              <div>{Array.from({length:rd},(_,r)=>(
                <div key={r}>
                  <div style={{fontSize:8,fontWeight:700,color:t3,letterSpacing:2,padding:"6px 2px 3px"}}>[ ROUND {r+1} ]</div>
                  <div style={{display:"grid",gridTemplateColumns:`repeat(${Math.min(nT,5)},1fr)`,gap:2,paddingBottom:3}}>
                    {board.filter(d=>rF(d.pk)===r+1).map(d=>(
                      <div key={d.pk} style={{background:d.ti===myI?"rgba(255,255,255,0.04)":sf,border:`1px solid ${d.ti===myI?t4:bd}`,borderRadius:3,padding:2,textAlign:"center"}}>
                        <Av e={d.player.e} n={d.player.n} t={d.player.t} sz={20} rd style={{margin:"0 auto"}}/>
                        <div style={{fontSize:6,color:d.ti===myI?t1:t3,fontWeight:700,marginTop:1,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{d.player.n.split(" ").pop()}</div>
                      </div>))}
                  </div>
                </div>))}</div>)}
            {tab==="log"&&(
              <div style={{fontSize:9,lineHeight:2,color:t2}}>
                {!log.length?<div style={{color:t3,textAlign:"center",padding:20}}>No picks yet</div>:
                  log.slice().reverse().map((l,i)=>(
                    <div key={i} style={{padding:"0 4px",borderBottom:`1px solid ${bd}`}}>{l}</div>))}
              </div>)}
          </div>
        </div>
      </div>
    </div>);
}
