import { useState, useEffect } from "react";

const C = {
  pageBg:     "#f0f2f5",
  sidebar:    "#ffffff",
  sidebarAct: "#c6f135",
  card:       "#ffffff",
  border:     "#e8eaed",
  text:       "#1a1a2e",
  textMd:     "#555770",
  textSm:     "#9499b0",
  accent:     "#4caf50",
  accentText: "#3a8a3e",
  green:      "#c6f135",
  greenDark:  "#8fb800",
  red:        "#f25c5c",
  orange:     "#f5a623",
  blue:       "#4a90d9",
  purple:     "#7c4dff",
  logo:       "#1a1a2e",
};
const FONT = "'Plus Jakarta Sans', sans-serif";
const MONO = "'JetBrains Mono', monospace";

const USERS = [
  { id:"PM01",  name:"Rajesh Kumar",    email:"rajesh@objectways.com",    role:"PM",       team:"Management",  avatar:"RK" },
  { id:"TL01",  name:"Sneha Iyer",      email:"sneha@objectways.com",     role:"TL",       team:"Team Alpha",  avatar:"SI" },
  { id:"ANT01", name:"Ravi Prasad",     email:"ravi@objectways.com",      role:"Resource", team:"Team Alpha",  avatar:"RP" },
  { id:"ANT02", name:"Divya Menon",     email:"divya@objectways.com",     role:"Resource", team:"Team Beta",   avatar:"DM" },
  { id:"ANT03", name:"Manoj Rao",       email:"manoj@objectways.com",     role:"Resource", team:"Team Gamma",  avatar:"MR" },
  { id:"ANT04", name:"Kavitha Nair",    email:"kavitha@objectways.com",   role:"Resource", team:"Team Gamma",  avatar:"KN" },
];

const INITIAL_TASKS = [
  { id:"ANN-001", project:"Autonomous Driving",  type:"Image Annotation",        dataset:"ImageSet_March_A",    assignee:"Ravi Prasad",   team:"Team Alpha", priority:"High",   status:"In Progress", start:"2026-03-10", due:"2026-03-13", est:10, logged:6,  total:500, done:300, accuracy:92.5, review:"Pending",  blocker:"",                          tool:"LabelImg",  billable:"Billable",     labels:"car,truck,bus,pedestrian", approvalStatus:"Pending" },
  { id:"ANN-002", project:"Autonomous Driving",  type:"Bounding Box",            dataset:"ImageSet_March_A",    assignee:"Sneha Iyer",    team:"Team Alpha", priority:"High",   status:"Done",        start:"2026-03-10", due:"2026-03-13", est:10, logged:10, total:500, done:500, accuracy:95.0, review:"Approved", blocker:"",                          tool:"LabelImg",  billable:"Billable",     labels:"car,truck,bus", approvalStatus:"Approved" },
  { id:"ANN-003", project:"Sentiment Analysis",  type:"Text Classification",     dataset:"TextCorpus_NLP_01",   assignee:"Divya Menon",   team:"Team Beta",  priority:"Medium", status:"In Progress", start:"2026-03-11", due:"2026-03-14", est:8,  logged:5,  total:1000,done:600, accuracy:88.0, review:"Pending",  blocker:"",                          tool:"Prodigy",   billable:"Non Billable", labels:"positive,negative,neutral", approvalStatus:"Pending" },
  { id:"ANN-004", project:"Sentiment Analysis",  type:"Named Entity Recognition",dataset:"TextCorpus_NLP_01",   assignee:"Manoj Rao",     team:"Team Beta",  priority:"Medium", status:"To Do",       start:"2026-03-11", due:"2026-03-15", est:10, logged:0,  total:800, done:0,   accuracy:null, review:"Pending",  blocker:"Waiting for label guide",   tool:"Prodigy",   billable:"Non Billable", labels:"PERSON,ORG,DATE", approvalStatus:"Pending" },
  { id:"ANN-005", project:"Voice Assistant",     type:"Audio Transcription",     dataset:"AudioSet_March_01",   assignee:"Kavitha Nair",  team:"Team Gamma", priority:"High",   status:"In Progress", start:"2026-03-11", due:"2026-03-14", est:12, logged:8,  total:200, done:130, accuracy:90.0, review:"In Review", blocker:"",                          tool:"Audacity",  billable:"Billable",     labels:"speech,music,noise", approvalStatus:"Pending" },
  { id:"ANN-006", project:"Voice Assistant",     type:"Audio Classification",    dataset:"AudioSet_March_01",   assignee:"Ravi Prasad",   team:"Team Alpha", priority:"Low",    status:"To Do",       start:"2026-03-12", due:"2026-03-15", est:6,  logged:0,  total:300, done:0,   accuracy:null, review:"Pending",  blocker:"",                          tool:"Audacity",  billable:"Non Billable", labels:"angry,happy,sad,neutral", approvalStatus:"Pending" },
  { id:"ANN-007", project:"Action Recognition",  type:"Video Segmentation",      dataset:"VideoSet_Action_01",  assignee:"Sneha Iyer",    team:"Team Alpha", priority:"High",   status:"To Do",       start:"2026-03-12", due:"2026-03-16", est:15, logged:0,  total:100, done:0,   accuracy:null, review:"Pending",  blocker:"",                          tool:"CVAT",      billable:"Billable",     labels:"walking,running,sitting", approvalStatus:"Pending" },
  { id:"ANN-008", project:"Medical Imaging",     type:"Image Segmentation",      dataset:"MedImage_Xray_01",    assignee:"Manoj Rao",     team:"Team Gamma", priority:"High",   status:"On-Hold",     start:"2026-03-11", due:"2026-03-14", est:20, logged:4,  total:250, done:50,  accuracy:85.0, review:"On-Hold",  blocker:"Radiologist approval pending",tool:"MedTagger", billable:"Billable",     labels:"lung,rib,heart,spine", approvalStatus:"Pending" },
  { id:"ANN-009", project:"Medical Imaging",     type:"Image Classification",    dataset:"MedImage_Xray_01",    assignee:"Kavitha Nair",  team:"Team Gamma", priority:"High",   status:"To Do",       start:"2026-03-13", due:"2026-03-16", est:18, logged:0,  total:250, done:0,   accuracy:null, review:"Pending",  blocker:"Blocked by ANN-008",        tool:"MedTagger", billable:"Billable",     labels:"normal,pneumonia,fracture", approvalStatus:"Pending" },
  { id:"ANN-010", project:"Legal AI",            type:"Text Classification",     dataset:"TextCorpus_Legal_01", assignee:"Divya Menon",   team:"Team Beta",  priority:"Medium", status:"To Do",       start:"2026-03-13", due:"2026-03-17", est:9,  logged:0,  total:600, done:0,   accuracy:null, review:"Pending",  blocker:"",                          tool:"Prodigy",   billable:"Non Billable", labels:"contract,dispute,compliance", approvalStatus:"Pending" },
];

const ATTENDANCE = {
  "Ravi Prasad":  { punchIn:"08:45 am", punchOut:null, weekHrs:22, weekTarget:46.5, monthHrs:58,  monthTarget:186 },
  "Divya Menon":  { punchIn:"09:02 am", punchOut:null, weekHrs:24, weekTarget:46.5, monthHrs:64,  monthTarget:186 },
  "Manoj Rao":    { punchIn:"08:30 am", punchOut:"05:30 pm", weekHrs:18, weekTarget:46.5, monthHrs:72, monthTarget:186 },
  "Kavitha Nair": { punchIn:"09:15 am", punchOut:null, weekHrs:20, weekTarget:46.5, monthHrs:55,  monthTarget:186 },
};

const WEEKLY_TASKS = {
  "Ravi Prasad":  ["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>({ day:d, tasks:["ANN-001","ANN-006"].slice(0,i<3?2:1), hours:[8,8,6,4,0][i] })),
  "Divya Menon":  ["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>({ day:d, tasks:["ANN-003","ANN-010"].slice(0,i<4?2:0), hours:[8,7,8,5,0][i] })),
  "Manoj Rao":    ["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>({ day:d, tasks:["ANN-004","ANN-008"].slice(0,1), hours:[4,8,0,4,2][i] })),
  "Kavitha Nair": ["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>({ day:d, tasks:["ANN-005","ANN-009"].slice(0,1), hours:[8,8,8,4,0][i] })),
};

const BAR_DATA = [
  { month:"Nov", billable:210, nonBillable:40, qc:0,   initial:0   },
  { month:"Nov", billable:200, nonBillable:35, qc:5,   initial:0   },
  { month:"Dec", billable:195, nonBillable:30, qc:8,   initial:12  },
  { month:"Dec", billable:205, nonBillable:25, qc:10,  initial:8   },
  { month:"Jan", billable:215, nonBillable:20, qc:15,  initial:5   },
  { month:"Jan", billable:0,   nonBillable:0,  qc:12,  initial:220 },
  { month:"Feb", billable:220, nonBillable:18, qc:8,   initial:0   },
  { month:"Feb", billable:210, nonBillable:22, qc:6,   initial:0   },
  { month:"Mar", billable:225, nonBillable:15, qc:5,   initial:0   },
  { month:"Mar", billable:215, nonBillable:20, qc:3,   initial:0   },
];

// Updated status list — "Blocked" replaced by "On-Hold", added "Declined"
const statusColor = { "To Do":"#7c4dff","In Progress":"#f5a623","Done":"#4caf50","On-Hold":"#f97316","Declined":"#f25c5c" };
const statusBg    = { "To Do":"#f0ebff","In Progress":"#fff8ee","Done":"#edfaee","On-Hold":"#fff4ee","Declined":"#fff0f0" };
const priorityColor = { "High":"#f25c5c","Medium":"#f5a623","Low":"#4caf50" };
const priorityBg    = { "High":"#fff0f0","Medium":"#fff8ee","Low":"#edfaee" };
const typeIcon = { "Image Annotation":"🖼️","Bounding Box":"📦","Text Classification":"📝","Named Entity Recognition":"🔤","Audio Transcription":"🎙️","Audio Classification":"🔊","Video Segmentation":"🎬","Image Segmentation":"🔬","Image Classification":"🏷️" };
const approvalColor = { "Approved":"#4caf50","Declined":"#f25c5c","Pending":"#9499b0" };
const approvalBg    = { "Approved":"#edfaee","Declined":"#fff0f0","Pending":"#f5f5f5" };

// ── PRIMITIVES ────────────────────────────────────────────────────────────────
function Avatar({ name, size=34, color }) {
  const colors = ["#f25c5c","#f5a623","#4caf50","#4a90d9","#7c4dff","#e91e8c","#00bcd4","#ff6f00"];
  const bg = color || colors[name.charCodeAt(0) % colors.length];
  const init = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return (
    <div style={{width:size,height:size,borderRadius:"50%",background:bg,color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.35,fontWeight:700,flexShrink:0,fontFamily:FONT}}>
      {init}
    </div>
  );
}

function Tag({ label, color="#555770", bg="#f0f2f5", size=11 }) {
  return <span style={{background:bg,color,fontSize:size,fontWeight:600,borderRadius:5,padding:"2px 8px",whiteSpace:"nowrap",fontFamily:FONT}}>{label}</span>;
}

function ProgressBar({ pct, color=C.accent, h=8, showLabel=false }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8}}>
      <div style={{flex:1,background:"#e8eaed",borderRadius:99,height:h,overflow:"hidden"}}>
        <div style={{width:`${Math.min(pct||0,100)}%`,height:"100%",background:color,borderRadius:99,transition:"width 0.5s ease"}}/>
      </div>
      {showLabel && <span style={{fontSize:11,fontWeight:700,color,minWidth:36,fontFamily:MONO}}>{Math.round(pct||0)}%</span>}
    </div>
  );
}

function Card({ children, style={} }) {
  return <div style={{background:C.card,borderRadius:12,border:`1px solid ${C.border}`,boxShadow:"0 1px 4px #00000009",...style}}>{children}</div>;
}

function SectionTitle({ label }) {
  return <div style={{fontWeight:700,fontSize:13,color:C.accentText,marginBottom:14,fontFamily:FONT}}>{label}</div>;
}

// ── CIRCULAR TIMER ────────────────────────────────────────────────────────────
function CircularTimer({ punchIn }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(()=>{
    const start = new Date(); start.setHours(8,45,0,0);
    const tick = ()=>setElapsed(Math.floor((Date.now()-start)/1000));
    tick(); const id=setInterval(tick,1000); return()=>clearInterval(id);
  },[]);
  const h=Math.floor(elapsed/3600), m=Math.floor((elapsed%3600)/60), s=elapsed%60;
  const display=`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  const pct=Math.min((elapsed/(9*3600))*100,100);
  const r=70, cx=90, cy=90, circ=2*Math.PI*r;
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
      <svg width={180} height={180}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f0f2f5" strokeWidth={10}/>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.red} strokeWidth={10}
          strokeDasharray={circ} strokeDashoffset={circ*(1-pct/100)}
          strokeLinecap="round" transform={`rotate(-90 ${cx} ${cy})`}/>
        <text x={cx} y={cy-8}  textAnchor="middle" fontSize={16} fontWeight={700} fill={C.text} fontFamily={FONT}>{display}</text>
        <text x={cx} y={cy+12} textAnchor="middle" fontSize={11} fill={C.textSm} fontFamily={FONT}>Working Hours</text>
      </svg>
    </div>
  );
}

// ── MINI BAR CHART ────────────────────────────────────────────────────────────
function BarChart({ data }) {
  const maxV = Math.max(...data.map(d=>d.billable+d.nonBillable+d.qc+d.initial));
  const W=540, H=160, pad={l:10,r:10,t:10,b:24};
  const bw=12, gap=4, grpGap=8;
  const colors=["#a78bfa","#4a90d9","#c6f135","#8bc34a"];
  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible"}}>
      {[0,0.25,0.5,0.75,1].map(r=>(
        <g key={r}>
          <line x1={pad.l} y1={pad.t+(H-pad.t-pad.b)*r} x2={W-pad.r} y2={pad.t+(H-pad.t-pad.b)*r} stroke="#e8eaed" strokeWidth={1}/>
          <text x={pad.l-4} y={pad.t+(H-pad.t-pad.b)*r+4} textAnchor="end" fontSize={8} fill={C.textSm} fontFamily={MONO}>{Math.round(maxV*(1-r))}</text>
        </g>
      ))}
      {data.map((d,i)=>{
        const grpW=(bw*4+gap*3);
        const x=pad.l+i*(grpW+grpGap);
        const gH=H-pad.t-pad.b;
        return (
          <g key={i}>
            {[d.billable,d.nonBillable,d.qc,d.initial].map((v,j)=>{
              const bH=(v/maxV)*gH; const bx=x+j*(bw+gap);
              return <rect key={j} x={bx} y={pad.t+gH-bH} width={bw} height={bH} fill={colors[j]} rx={2} opacity={0.85}/>;
            })}
            <text x={x+grpW/2} y={H-6} textAnchor="middle" fontSize={8} fill={C.textSm} fontFamily={MONO}>{d.month}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── GANTT ────────────────────────────────────────────────────────────────────
function GanttView({ tasks }) {
  const start=new Date("2026-03-07"); const days=21;
  const cols=Array.from({length:days},(_,i)=>{ const d=new Date(start); d.setDate(d.getDate()+i); return d; });
  const toOff=ds=>Math.max(0,(new Date(ds)-start)/86400000);
  const toDur=(s,e)=>Math.max(1,(new Date(e)-new Date(s))/86400000+1);
  return (
    <div style={{overflowX:"auto"}}>
      <div style={{minWidth:800}}>
        <div style={{display:"grid",gridTemplateColumns:"180px 1fr",marginBottom:4,paddingBottom:6,borderBottom:`1px solid ${C.border}`}}>
          <div style={{fontSize:10,color:C.textSm,fontWeight:700,paddingLeft:8}}>TASK</div>
          <div style={{display:"grid",gridTemplateColumns:`repeat(${days},1fr)`}}>
            {cols.map((d,i)=>(
              <div key={i} style={{fontSize:8,color:d.toDateString()===new Date("2026-03-12").toDateString()?"#f5a623":C.textSm,fontWeight:d.toDateString()===new Date("2026-03-12").toDateString()?800:400,textAlign:"center",fontFamily:MONO}}>
                {d.getDate()}
              </div>
            ))}
          </div>
        </div>
        {tasks.map(t=>{
          const pct=t.total>0?Math.round((t.done/t.total)*100):0;
          const color=statusColor[t.status]||C.blue;
          return (
            <div key={t.id} style={{display:"grid",gridTemplateColumns:"180px 1fr",alignItems:"center",padding:"4px 0",borderBottom:`1px solid #f5f5f5`}}>
              <div style={{display:"flex",alignItems:"center",gap:6,paddingLeft:8}}>
                <Avatar name={t.assignee} size={18}/>
                <div style={{overflow:"hidden"}}>
                  <div style={{fontSize:10,fontWeight:700,color:C.blue,fontFamily:MONO,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.id}</div>
                  <div style={{fontSize:9,color:C.textSm,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.type}</div>
                </div>
              </div>
              <div style={{position:"relative",height:22}}>
                <div style={{position:"absolute",left:`${(toOff("2026-03-12")/days)*100}%`,top:0,bottom:0,width:1,background:"#f5a62366",zIndex:1}}/>
                <div style={{position:"absolute",left:`${(toOff(t.start)/days)*100}%`,width:`${(toDur(t.start,t.due)/days)*100}%`,top:"50%",transform:"translateY(-50%)",height:16,borderRadius:4,background:color,opacity:0.8,overflow:"hidden"}}>
                  <div style={{height:"100%",background:"rgba(255,255,255,0.35)",width:`${pct}%`,borderRadius:4}}/>
                  <span style={{position:"absolute",fontSize:8,color:"#fff",fontWeight:700,paddingLeft:3,top:"50%",transform:"translateY(-50%)",fontFamily:MONO}}>{pct}%</span>
                </div>
              </div>
            </div>
          );
        })}
        <div style={{textAlign:"right",fontSize:9,color:"#f5a623",marginTop:4}}>▲ Today Mar 12</div>
      </div>
    </div>
  );
}

// ── LOGIN ────────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered]   = useState(null);
  return (
    <div style={{minHeight:"100vh",background:"#f0f2f5",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:FONT}}>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet"/>
      <div style={{width:"100%",maxWidth:920,padding:"0 20px"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:12,marginBottom:12}}>
            <div style={{background:C.logo,borderRadius:10,width:44,height:44,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{color:C.green,fontWeight:800,fontSize:20}}>O</span>
            </div>
            <span style={{fontWeight:800,fontSize:26,color:C.logo,letterSpacing:-0.5}}>Objectways</span>
          </div>
          <div style={{fontSize:14,color:C.textMd}}>Data Annotation Project Management · Select your role to continue</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20,marginBottom:28}}>
          {[
            { role:"PM/TL", icon:"📊", title:"Project Manager / Team Lead", desc:"Full project oversight, resource management, timeline tracking, and task assignment.", features:["All Tasks Overview","Resource Workload","Project Timeline & Gantt","Task Update","Reports"], color:"#4a90d9", bg:"#eff6ff" },
            { role:"Resource", icon:"🙋", title:"Annotator / Resource", desc:"Your personal workspace — view assigned tasks, log hours, track accuracy and weekly progress.", features:["Today's Tasks","Weekly Schedule","Hours Logged vs Target","Attendance Tracker","Task Status Updates"], color:"#4caf50", bg:"#f0fdf4" },
          ].map(rc=>(
            <div key={rc.role} onClick={()=>setSelected(rc.role)}
              onMouseEnter={()=>setHovered(rc.role)} onMouseLeave={()=>setHovered(null)}
              style={{background:selected===rc.role?rc.bg:C.card,border:`2px solid ${selected===rc.role?rc.color:hovered===rc.role?"#d0d5dd":C.border}`,borderRadius:16,padding:28,cursor:"pointer",transition:"all 0.2s",boxShadow:selected===rc.role?`0 4px 20px ${rc.color}22`:"0 1px 4px #00000009"}}>
              <div style={{fontSize:36,marginBottom:12}}>{rc.icon}</div>
              <div style={{fontWeight:800,fontSize:17,color:C.text,marginBottom:6}}>{rc.title}</div>
              <div style={{fontSize:13,color:C.textMd,marginBottom:16,lineHeight:1.6}}>{rc.desc}</div>
              <div style={{display:"flex",flexDirection:"column",gap:5}}>
                {rc.features.map(f=>(
                  <div key={f} style={{display:"flex",alignItems:"center",gap:7,fontSize:12,color:selected===rc.role?rc.color:C.textMd}}>
                    <span style={{width:16,height:16,borderRadius:"50%",background:selected===rc.role?rc.color:"#e8eaed",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#fff",flexShrink:0,fontWeight:700}}>✓</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        {selected && (
          <Card style={{padding:24,marginBottom:20}}>
            <div style={{fontWeight:700,fontSize:13,color:C.textMd,marginBottom:16}}>Select User</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {USERS.filter(u=>selected==="PM/TL"?["PM","TL"].includes(u.role):u.role==="Resource").map(u=>(
                <div key={u.id} onClick={()=>onLogin(u)}
                  style={{display:"flex",alignItems:"center",gap:10,padding:"12px 14px",border:`1px solid ${C.border}`,borderRadius:10,cursor:"pointer",background:C.pageBg,transition:"all 0.15s"}}
                  onMouseEnter={e=>{e.currentTarget.style.background=C.card;e.currentTarget.style.borderColor=selected==="PM/TL"?"#4a90d9":"#4caf50";}}
                  onMouseLeave={e=>{e.currentTarget.style.background=C.pageBg;e.currentTarget.style.borderColor=C.border;}}>
                  <Avatar name={u.name} size={36}/>
                  <div>
                    <div style={{fontWeight:700,fontSize:13,color:C.text}}>{u.name}</div>
                    <div style={{fontSize:11,color:C.textSm}}>{u.role} · {u.team}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
        {!selected && <div style={{textAlign:"center",fontSize:12,color:C.textSm}}>↑ Select a role above to continue</div>}
      </div>
    </div>
  );
}

// ── SIDEBAR ────────────────────────────────────────────────────────────────────
function Sidebar({ user, navItems, activeNav, setActiveNav, onLogout }) {
  return (
    <div style={{width:210,background:C.sidebar,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",height:"100vh",position:"fixed",left:0,top:0,zIndex:100}}>
      <div style={{padding:"20px 18px 14px",borderBottom:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{background:C.logo,borderRadius:8,width:32,height:32,display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span style={{color:C.green,fontWeight:800,fontSize:15}}>O</span>
          </div>
          <span style={{fontWeight:800,fontSize:15,color:C.logo}}>Objectways</span>
        </div>
      </div>
      <nav style={{flex:1,padding:"12px 10px"}}>
        {navItems.map(n=>(
          <button key={n.id} onClick={()=>setActiveNav(n.id)}
            style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 12px",background:activeNav===n.id?C.sidebarAct:"transparent",border:"none",borderRadius:8,cursor:"pointer",marginBottom:2,textAlign:"left",transition:"all 0.15s"}}>
            <span style={{fontSize:16}}>{n.icon}</span>
            <span style={{fontSize:13,fontWeight:activeNav===n.id?700:500,color:activeNav===n.id?C.logo:C.textMd,fontFamily:FONT}}>{n.label}</span>
          </button>
        ))}
      </nav>
      <div style={{padding:"14px 16px",borderTop:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <Avatar name={user.name} size={34}/>
          <div style={{flex:1,overflow:"hidden"}}>
            <div style={{fontWeight:700,fontSize:12,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{user.name}</div>
            <div style={{fontSize:10,color:C.textSm,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{user.email}</div>
          </div>
          <button onClick={onLogout} title="Logout" style={{background:"none",border:"none",cursor:"pointer",color:C.textSm,fontSize:16,padding:2}}>⏏</button>
        </div>
      </div>
    </div>
  );
}

function Topbar({ breadcrumb, title }) {
  return (
    <div style={{padding:"14px 24px",borderBottom:`1px solid ${C.border}`,background:C.card,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
      <div>
        <div style={{fontSize:11,color:C.textSm,marginBottom:2}}>🏠 / {breadcrumb}</div>
        <div style={{fontWeight:700,fontSize:15,color:C.text}}>{title}</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <span style={{fontSize:20,color:C.textSm,cursor:"pointer"}}>🔔</span>
        <span style={{fontSize:20,color:C.textSm,cursor:"pointer"}}>⚙️</span>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// PM / TL DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
function PMDashboard({ user }) {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterTeam, setFilterTeam] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [resourceSearch, setResourceSearch] = useState("");

  // Individual Entry form state
  const [entryMode, setEntryMode] = useState("upload"); // "upload" | "individual"
  const [entryForm, setEntryForm] = useState({
    id:"", project:"", type:"Image Annotation", dataset:"", assignee:"Ravi Prasad",
    team:"Team Alpha", priority:"High", status:"To Do", start:"2026-03-12",
    due:"2026-03-15", est:8, logged:0, total:100, done:0, accuracy:null,
    review:"Pending", blocker:"", tool:"LabelImg", billable:"Billable", labels:"", approvalStatus:"Pending"
  });
  const [entrySuccess, setEntrySuccess] = useState(false);

  const navItems = [
    { id:"dashboard", label:"Dashboard",        icon:"📊" },
    { id:"tasks",     label:"All Tasks",         icon:"📋" },
    { id:"resources", label:"Resource Workload", icon:"👥" },
    { id:"timeline",  label:"Project Timeline",  icon:"📅" },
    { id:"upload",    label:"Task Update",       icon:"📤" },
    { id:"reports",   label:"Reports",           icon:"📈" },
  ];

  const stats = {
    total:   tasks.length,
    inprog:  tasks.filter(t=>t.status==="In Progress").length,
    done:    tasks.filter(t=>t.status==="Done").length,
    onhold:  tasks.filter(t=>t.status==="On-Hold").length,
    declined:tasks.filter(t=>t.status==="Declined").length,
    todo:    tasks.filter(t=>t.status==="To Do").length,
    avgAcc:  +(tasks.filter(t=>t.accuracy).reduce((s,t)=>s+t.accuracy,0)/Math.max(1,tasks.filter(t=>t.accuracy).length)).toFixed(1),
    totalItems: tasks.reduce((s,t)=>s+t.total,0),
    doneItems:  tasks.reduce((s,t)=>s+t.done,0),
  };

  const filtered = tasks.filter(t=>{
    if (filterStatus!=="All" && t.status!==filterStatus) return false;
    if (filterPriority!=="All" && t.priority!==filterPriority) return false;
    if (filterTeam!=="All" && t.team!==filterTeam) return false;
    if (search){ const s=search.toLowerCase(); if(!t.id.toLowerCase().includes(s)&&!t.assignee.toLowerCase().includes(s)&&!t.type.toLowerCase().includes(s)&&!t.project.toLowerCase().includes(s)) return false; }
    return true;
  });

  const resources = [...new Set(tasks.map(t=>t.assignee))].filter(name=>
    resourceSearch==="" || name.toLowerCase().includes(resourceSearch.toLowerCase())
  );

  const handleEntrySubmit = () => {
    if (!entryForm.id || !entryForm.project || !entryForm.dataset) return;
    const newTask = { ...entryForm, est:+entryForm.est, logged:+entryForm.logged, total:+entryForm.total, done:+entryForm.done, accuracy:entryForm.accuracy?+entryForm.accuracy:null };
    setTasks(prev=>[...prev, newTask]);
    setEntrySuccess(true);
    setTimeout(()=>setEntrySuccess(false), 3000);
    setEntryForm({ id:"", project:"", type:"Image Annotation", dataset:"", assignee:"Ravi Prasad", team:"Team Alpha", priority:"High", status:"To Do", start:"2026-03-12", due:"2026-03-15", est:8, logged:0, total:100, done:0, accuracy:null, review:"Pending", blocker:"", tool:"LabelImg", billable:"Billable", labels:"", approvalStatus:"Pending" });
  };

  const handleApproval = (taskId, status) => {
    setTasks(prev=>prev.map(t=>t.id===taskId?{...t, approvalStatus:status}:t));
    if (selectedTask?.id===taskId) setSelectedTask(prev=>({...prev, approvalStatus:status}));
  };

  // Download CSV report for a resource
  const downloadReport = (name) => {
    const myTasks = tasks.filter(t=>t.assignee===name);
    const header = ["Task ID","Project","Type","Status","Priority","Progress","Total","Done","Accuracy","Hours Est","Hours Logged","Due Date","Review","Approval","Billable"];
    const rows = myTasks.map(t=>[t.id,t.project,t.type,t.status,t.priority,`${t.total>0?Math.round((t.done/t.total)*100):0}%`,t.total,t.done,t.accuracy||"—",t.est,t.logged,t.due,t.review,t.approvalStatus,t.billable]);
    const csv = [header,...rows].map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv], {type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download=`${name.replace(" ","_")}_report.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const downloadAllReports = () => {
    const allNames = [...new Set(tasks.map(t=>t.assignee))];
    const header = ["Resource","Task ID","Project","Type","Status","Priority","Total","Done","Accuracy","Hours Est","Hours Logged","Due Date","Review","Approval","Billable"];
    const rows = tasks.map(t=>[t.assignee,t.id,t.project,t.type,t.status,t.priority,t.total,t.done,t.accuracy||"—",t.est,t.logged,t.due,t.review,t.approvalStatus,t.billable]);
    const csv = [header,...rows].map(r=>r.join(",")).join("\n");
    const blob = new Blob([csv], {type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download=`all_resources_report.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  const inputStyle = { background:C.pageBg, border:`1px solid ${C.border}`, borderRadius:7, padding:"8px 12px", fontSize:12, color:C.text, outline:"none", width:"100%", fontFamily:FONT, boxSizing:"border-box" };
  const labelStyle = { fontSize:11, fontWeight:600, color:C.textMd, marginBottom:4, display:"block" };

  return (
    <div style={{display:"flex",fontFamily:FONT}}>
      <Sidebar user={user} navItems={navItems} activeNav={activeNav} setActiveNav={setActiveNav} onLogout={()=>window.location.reload()}/>
      <div style={{marginLeft:210,flex:1,background:C.pageBg,minHeight:"100vh"}}>
        <Topbar breadcrumb={navItems.find(n=>n.id===activeNav)?.label} title={navItems.find(n=>n.id===activeNav)?.label+" — PM/TL View"}/>
        <div style={{padding:24}}>

          {/* ── DASHBOARD ── */}
          {activeNav==="dashboard" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:22}}>
                {[
                  {label:"Total Tasks",   value:stats.total,    color:C.blue,   icon:"📋"},
                  {label:"In Progress",   value:stats.inprog,   color:C.orange, icon:"⚡"},
                  {label:"Completed",     value:stats.done,     color:C.accent, icon:"✅"},
                  {label:"On-Hold",       value:stats.onhold,   color:"#f97316",icon:"⏸"},
                  {label:"Avg Accuracy",  value:`${stats.avgAcc}%`, color:C.purple,icon:"🎯"},
                ].map(s=>(
                  <Card key={s.label} style={{padding:"18px 20px",borderTop:`3px solid ${s.color}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"start"}}>
                      <div>
                        <div style={{fontSize:28,fontWeight:800,color:s.color,lineHeight:1}}>{s.value}</div>
                        <div style={{fontSize:11,color:C.textSm,marginTop:4,fontWeight:600}}>{s.label}</div>
                      </div>
                      <span style={{fontSize:22,opacity:0.6}}>{s.icon}</span>
                    </div>
                  </Card>
                ))}
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:18,marginBottom:18}}>
                <Card style={{padding:20}}>
                  <SectionTitle label="Task Status Overview"/>
                  <div style={{display:"grid",gap:10}}>
                    {Object.entries(statusColor).map(([st,color])=>{
                      const cnt=tasks.filter(t=>t.status===st).length;
                      const pct=Math.round((cnt/tasks.length)*100);
                      return (
                        <div key={st}>
                          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                            <div style={{display:"flex",alignItems:"center",gap:7}}>
                              <span style={{width:10,height:10,borderRadius:"50%",background:color,display:"inline-block"}}/>
                              <span style={{fontSize:12,color:C.textMd,fontWeight:500}}>{st}</span>
                            </div>
                            <div style={{fontSize:12,fontWeight:700,color:C.text}}>{cnt} <span style={{color:C.textSm,fontWeight:400}}>({pct}%)</span></div>
                          </div>
                          <ProgressBar pct={pct} color={color} h={7}/>
                        </div>
                      );
                    })}
                  </div>
                </Card>
                <Card style={{padding:20}}>
                  <SectionTitle label="⏸ On-Hold & Declined Tasks"/>
                  {tasks.filter(t=>t.status==="On-Hold"||t.status==="Declined").length===0
                    ? <div style={{fontSize:13,color:C.textSm,textAlign:"center",padding:"20px 0"}}>✅ No on-hold or declined tasks!</div>
                    : tasks.filter(t=>t.status==="On-Hold"||t.status==="Declined").map(t=>(
                      <div key={t.id} style={{background:t.status==="Declined"?"#fff0f0":"#fff4ee",border:`1px solid ${t.status==="Declined"?"#fecaca":"#fed7aa"}`,borderRadius:8,padding:"10px 12px",marginBottom:8}}>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                          <span style={{fontSize:11,fontWeight:700,color:C.blue,fontFamily:MONO}}>{t.id}</span>
                          <Tag label={t.status} color={statusColor[t.status]} bg={statusBg[t.status]} size={10}/>
                        </div>
                        <div style={{fontSize:11,color:t.status==="Declined"?C.red:"#c2410c",fontWeight:600,marginBottom:2}}>{t.blocker||t.status}</div>
                        <div style={{fontSize:10,color:C.textSm}}>{t.assignee} · {t.team}</div>
                      </div>
                    ))
                  }
                </Card>
              </div>
              <Card style={{padding:22}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                  <SectionTitle label="Task Report"/>
                  <div style={{display:"flex",gap:6}}>
                    <Tag label="Start: 2025-12-01" color={C.textMd} bg={C.pageBg} size={11}/>
                    <Tag label="End: 2026-03-12"   color={C.textMd} bg={C.pageBg} size={11}/>
                  </div>
                </div>
                <div style={{fontSize:12,color:C.textMd,marginBottom:14}}>
                  Project Count <strong style={{color:C.text}}>(4)</strong> &nbsp;·&nbsp; Task Count <strong style={{color:C.text}}>({tasks.length})</strong>
                </div>
                <div style={{display:"flex",gap:16,marginBottom:14,flexWrap:"wrap"}}>
                  {[["#a78bfa","Training-Non Billable"],["#4a90d9","Idle-Non Billable"],["#c6f135","QC Annotation-Billable"],["#8bc34a","Initial Annotation-Billable"]].map(([c,l])=>(
                    <div key={l} style={{display:"flex",alignItems:"center",gap:5,fontSize:10,color:C.textMd}}>
                      <span style={{width:28,height:8,background:c,borderRadius:2,display:"inline-block"}}/>
                      {l}
                    </div>
                  ))}
                </div>
                <BarChart data={BAR_DATA}/>
              </Card>
            </div>
          )}

          {/* ── ALL TASKS ── */}
          {activeNav==="tasks" && (
            <Card style={{overflow:"hidden"}}>
              <div style={{padding:"14px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",gap:8,flexWrap:"wrap",alignItems:"center",background:C.pageBg}}>
                <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Search task / project / annotator..."
                  style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:7,padding:"7px 12px",fontSize:12,color:C.text,outline:"none",width:240,fontFamily:FONT}}/>
                {[
                  ["Status",filterStatus,setFilterStatus,["All","To Do","In Progress","Done","On-Hold","Declined"]],
                  ["Priority",filterPriority,setFilterPriority,["All","High","Medium","Low"]],
                  ["Team",filterTeam,setFilterTeam,["All",...[...new Set(tasks.map(t=>t.team))]]],
                ].map(([lbl,val,set,opts])=>(
                  <select key={lbl} value={val} onChange={e=>set(e.target.value)}
                    style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:7,padding:"7px 10px",fontSize:12,color:C.textMd,outline:"none",fontFamily:FONT,cursor:"pointer"}}>
                    {opts.map(o=><option key={o}>{o}</option>)}
                  </select>
                ))}
                <span style={{marginLeft:"auto",fontSize:11,color:C.textSm,fontFamily:MONO}}>{filtered.length} tasks</span>
              </div>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse"}}>
                  <thead>
                    <tr style={{background:C.pageBg}}>
                      {["Task ID","Type","Assignee","Priority","Status","Progress","Due Date","Accuracy","QA","Approval","On-Hold/Declined"].map(h=>(
                        <th key={h} style={{padding:"10px 14px",textAlign:"left",fontSize:10,fontWeight:700,color:C.textMd,letterSpacing:0.7,textTransform:"uppercase",borderBottom:`1px solid ${C.border}`,whiteSpace:"nowrap"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((t,i)=>{
                      const pct=t.total>0?Math.round((t.done/t.total)*100):0;
                      return (
                        <tr key={t.id} onClick={()=>setSelectedTask(t)}
                          style={{cursor:"pointer",borderTop:`1px solid ${C.border}`,background:i%2===0?C.card:"#fafbfc",transition:"background 0.1s"}}
                          onMouseEnter={e=>e.currentTarget.style.background="#f0f7ff"}
                          onMouseLeave={e=>e.currentTarget.style.background=i%2===0?C.card:"#fafbfc"}>
                          <td style={{padding:"11px 14px",fontWeight:700,color:C.blue,fontSize:12,fontFamily:MONO,whiteSpace:"nowrap"}}>{t.id}</td>
                          <td style={{padding:"11px 10px"}}>
                            <div style={{display:"flex",alignItems:"center",gap:7}}>
                              <span style={{fontSize:15}}>{typeIcon[t.type]||"📋"}</span>
                              <div>
                                <div style={{fontSize:12,fontWeight:600,color:C.text}}>{t.type}</div>
                                <div style={{fontSize:10,color:C.textSm}}>{t.project}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{padding:"11px 10px"}}>
                            <div style={{display:"flex",alignItems:"center",gap:7}}>
                              <Avatar name={t.assignee} size={24}/>
                              <div>
                                <div style={{fontSize:12,fontWeight:600,color:C.text,whiteSpace:"nowrap"}}>{t.assignee}</div>
                                <div style={{fontSize:10,color:C.textSm}}>{t.team}</div>
                              </div>
                            </div>
                          </td>
                          <td style={{padding:"11px 10px"}}><Tag label={t.priority} color={priorityColor[t.priority]} bg={priorityBg[t.priority]} size={10}/></td>
                          <td style={{padding:"11px 10px"}}><Tag label={t.status} color={statusColor[t.status]} bg={statusBg[t.status]} size={10}/></td>
                          <td style={{padding:"11px 14px",minWidth:110}}>
                            <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:C.textSm,marginBottom:4,fontFamily:MONO}}>
                              <span>{t.done}/{t.total}</span>
                              <span style={{fontWeight:700,color:pct===100?C.accent:C.blue}}>{pct}%</span>
                            </div>
                            <ProgressBar pct={pct} color={pct===100?C.accent:C.blue} h={5}/>
                          </td>
                          <td style={{padding:"11px 10px",fontSize:11,color:C.textMd,fontFamily:MONO,whiteSpace:"nowrap"}}>{t.due}</td>
                          <td style={{padding:"11px 10px"}}>
                            {t.accuracy
                              ? <span style={{fontWeight:700,fontSize:12,fontFamily:MONO,color:t.accuracy>=90?C.accent:t.accuracy>=80?C.orange:C.red}}>{t.accuracy}%</span>
                              : <span style={{color:C.textSm}}>—</span>}
                          </td>
                          <td style={{padding:"11px 10px"}}><Tag label={t.review||"Pending"} color="#7c4dff" bg="#f0ebff" size={10}/></td>
                          <td style={{padding:"11px 10px"}} onClick={e=>e.stopPropagation()}>
                            <div style={{display:"flex",gap:4}}>
                              <button onClick={()=>handleApproval(t.id,"Approved")}
                                style={{background:t.approvalStatus==="Approved"?C.accent:"#edfaee",color:t.approvalStatus==="Approved"?"#fff":C.accent,border:`1px solid ${C.accent}`,borderRadius:5,padding:"3px 8px",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:FONT}}>
                                ✓
                              </button>
                              <button onClick={()=>handleApproval(t.id,"Declined")}
                                style={{background:t.approvalStatus==="Declined"?C.red:"#fff0f0",color:t.approvalStatus==="Declined"?"#fff":C.red,border:`1px solid ${C.red}`,borderRadius:5,padding:"3px 8px",fontSize:10,fontWeight:700,cursor:"pointer",fontFamily:FONT}}>
                                ✕
                              </button>
                            </div>
                          </td>
                          <td style={{padding:"11px 10px"}}>
                            <Tag label={t.approvalStatus||"Pending"} color={approvalColor[t.approvalStatus||"Pending"]} bg={approvalBg[t.approvalStatus||"Pending"]} size={10}/>
                          </td>
                        </tr>
                      );
                    })}
                    {filtered.length===0 && (
                      <tr><td colSpan={11} style={{padding:40,textAlign:"center",color:C.textSm}}>No tasks match your filters</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* ── RESOURCE WORKLOAD ── */}
          {activeNav==="resources" && (
            <div>
              {/* Search bar for resources */}
              <div style={{marginBottom:16}}>
                <input value={resourceSearch} onChange={e=>setResourceSearch(e.target.value)}
                  placeholder="🔍  Search resource by name..."
                  style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 14px",fontSize:13,color:C.text,outline:"none",width:300,fontFamily:FONT}}/>
              </div>
              <div style={{display:"grid",gap:14}}>
                {resources.map(name=>{
                  const myTasks=tasks.filter(t=>t.assignee===name);
                  const totalEst=myTasks.reduce((s,t)=>s+t.est,0);
                  const totalLogged=myTasks.reduce((s,t)=>s+t.logged,0);
                  const doneItems=myTasks.reduce((s,t)=>s+t.done,0);
                  const totalItems=myTasks.reduce((s,t)=>s+t.total,0);
                  const workPct=Math.min(Math.round((totalEst/30)*100),100);
                  const onhold=myTasks.filter(t=>t.status==="On-Hold");
                  const overdue=myTasks.filter(t=>t.status!=="Done"&&new Date(t.due)<new Date("2026-03-12"));
                  return (
                    <Card key={name} style={{padding:20}}>
                      <div style={{display:"flex",gap:16,alignItems:"start",marginBottom:14}}>
                        <Avatar name={name} size={46}/>
                        <div style={{flex:1}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",flexWrap:"wrap",gap:8,marginBottom:10}}>
                            <div>
                              <div style={{fontWeight:800,fontSize:15,color:C.text}}>{name}</div>
                              <div style={{fontSize:11,color:C.textSm,marginTop:2}}>{myTasks[0]?.team} · {USERS.find(u=>u.name===name)?.role}</div>
                            </div>
                            <div style={{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"}}>
                              {onhold.length>0 && <Tag label={`⏸ ${onhold.length} On-Hold`} color="#f97316" bg="#fff4ee" size={11}/>}
                              {overdue.length>0  && <Tag label={`⚠ ${overdue.length} Overdue`}  color={C.orange} bg="#fff8ee" size={11}/>}
                              <Tag label={`${myTasks.filter(t=>t.status!=="Done").length} Active`} color={C.blue} bg="#eff6ff" size={11}/>
                              {/* Approval quick actions */}
                              <div style={{display:"flex",gap:4,marginLeft:4}}>
                                {myTasks.filter(t=>t.approvalStatus==="Pending"&&t.status==="Done").map(t=>(
                                  <div key={t.id} style={{display:"flex",gap:3,alignItems:"center",background:"#fffbeb",border:"1px solid #fcd34d",borderRadius:6,padding:"3px 7px",fontSize:10}}>
                                    <span style={{fontFamily:MONO,color:C.blue,fontWeight:700}}>{t.id}</span>
                                    <button onClick={()=>handleApproval(t.id,"Approved")} style={{background:C.accent,color:"#fff",border:"none",borderRadius:4,padding:"1px 6px",fontSize:10,fontWeight:700,cursor:"pointer"}}>✓</button>
                                    <button onClick={()=>handleApproval(t.id,"Declined")} style={{background:C.red,color:"#fff",border:"none",borderRadius:4,padding:"1px 6px",fontSize:10,fontWeight:700,cursor:"pointer"}}>✕</button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:12}}>
                            {[["Tasks",myTasks.length,C.blue],["Est Hrs",totalEst+"h",C.purple],["Logged",totalLogged+"h",C.accent],["Items",`${doneItems}/${totalItems}`,C.orange]].map(([l,v,c])=>(
                              <div key={l} style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px"}}>
                                <div style={{fontSize:18,fontWeight:800,color:c}}>{v}</div>
                                <div style={{fontSize:10,color:C.textSm,fontWeight:600,textTransform:"uppercase",letterSpacing:0.5,marginTop:2}}>{l}</div>
                              </div>
                            ))}
                          </div>
                          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                            <span style={{fontSize:11,color:C.textSm}}>Workload capacity</span>
                            <span style={{fontSize:11,fontWeight:700,fontFamily:MONO,color:workPct>85?C.red:workPct>65?C.orange:C.accent}}>{workPct}%</span>
                          </div>
                          <ProgressBar pct={workPct} color={workPct>85?C.red:workPct>65?C.orange:C.accent} h={8}/>
                        </div>
                      </div>
                      <div style={{borderTop:`1px solid ${C.border}`,paddingTop:12,display:"flex",flexWrap:"wrap",gap:8}}>
                        {myTasks.map(t=>{
                          const pct=t.total>0?Math.round((t.done/t.total)*100):0;
                          return (
                            <div key={t.id} style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:8,padding:"8px 12px",minWidth:150,cursor:"pointer",transition:"all 0.15s"}}
                              onMouseEnter={e=>{e.currentTarget.style.borderColor=C.blue;e.currentTarget.style.background="#eff6ff";}}
                              onMouseLeave={e=>{e.currentTarget.style.borderColor=C.border;e.currentTarget.style.background=C.pageBg;}}>
                              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                                <span style={{fontSize:10,fontFamily:MONO,fontWeight:700,color:C.blue}}>{t.id}</span>
                                <span style={{width:7,height:7,borderRadius:"50%",background:statusColor[t.status],display:"inline-block",marginTop:2}}/>
                              </div>
                              <div style={{fontSize:9,color:C.textSm,marginBottom:5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.type}</div>
                              <ProgressBar pct={pct} color={statusColor[t.status]} h={3}/>
                              <div style={{fontSize:9,color:C.textSm,marginTop:2,textAlign:"right",fontFamily:MONO}}>{pct}%</div>
                              <div style={{marginTop:4}}>
                                <Tag label={t.approvalStatus||"Pending"} color={approvalColor[t.approvalStatus||"Pending"]} bg={approvalBg[t.approvalStatus||"Pending"]} size={9}/>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  );
                })}
                {resources.length===0 && (
                  <div style={{textAlign:"center",padding:40,color:C.textSm,fontSize:14}}>No resources found matching "{resourceSearch}"</div>
                )}
              </div>
            </div>
          )}

          {/* ── TIMELINE ── */}
          {activeNav==="timeline" && (
            <Card style={{padding:22}}>
              <SectionTitle label="📅 Project Timeline — March 2026"/>
              <div style={{fontSize:12,color:C.textSm,marginBottom:20}}>Progress shown inside bars · Orange line = today (Mar 12)</div>
              {[...new Set(tasks.map(t=>t.project))].map(proj=>(
                <div key={proj} style={{marginBottom:26}}>
                  <div style={{fontWeight:700,fontSize:13,color:C.blue,marginBottom:10,display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:3,height:16,background:C.blue,borderRadius:2,display:"inline-block"}}/>
                    {proj}
                  </div>
                  <GanttView tasks={tasks.filter(t=>t.project===proj)}/>
                </div>
              ))}
              <div style={{display:"flex",gap:14,marginTop:10,paddingTop:12,borderTop:`1px solid ${C.border}`,flexWrap:"wrap"}}>
                {Object.entries(statusColor).map(([k,v])=>(
                  <div key={k} style={{display:"flex",alignItems:"center",gap:5,fontSize:11,color:C.textMd}}>
                    <div style={{width:14,height:8,background:v,borderRadius:2}}/>
                    {k}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* ── TASK UPDATE (was Upload CSV) ── */}
          {activeNav==="upload" && (
            <div style={{maxWidth:700}}>
              {/* Toggle Tabs */}
              <div style={{display:"flex",gap:0,marginBottom:20,background:C.card,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",width:"fit-content"}}>
                {[["upload","📂 Upload CSV"],["individual","✏️ Individual Entry"]].map(([mode,label])=>(
                  <button key={mode} onClick={()=>setEntryMode(mode)}
                    style={{padding:"11px 24px",border:"none",background:entryMode===mode?C.blue:"transparent",color:entryMode===mode?"#fff":C.textMd,fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:FONT,transition:"all 0.15s"}}>
                    {label}
                  </button>
                ))}
              </div>

              {entryMode==="upload" && (
                <Card style={{padding:28}}>
                  <SectionTitle label="📂 Bulk Upload via CSV"/>
                  <div style={{border:`2px dashed ${C.border}`,borderRadius:12,padding:"52px 20px",textAlign:"center",background:C.pageBg,cursor:"pointer",marginBottom:20}}
                    onMouseEnter={e=>e.currentTarget.style.borderColor=C.blue} onMouseLeave={e=>e.currentTarget.style.borderColor=C.border}>
                    <div style={{fontSize:44,marginBottom:8}}>📂</div>
                    <div style={{fontWeight:700,color:C.text,fontSize:15,marginBottom:4}}>Drop your CSV file here</div>
                    <div style={{fontSize:12,color:C.textSm,marginBottom:16}}>or click to browse · .csv files only</div>
                    <div style={{display:"inline-block",background:C.accent,color:"#fff",borderRadius:8,padding:"8px 22px",fontSize:13,fontWeight:700,cursor:"pointer"}}>Browse File</div>
                  </div>
                  <div style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:10,padding:16}}>
                    <div style={{fontWeight:700,fontSize:12,color:C.textMd,marginBottom:10}}>Required Fields</div>
                    <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                      {["task_id","dataset_name","annotation_type","data_format","total_items","assigned_to","team","priority","status","start_date","due_date","estimated_hours","label_set","project_name"].map(f=>(
                        <Tag key={f} label={f} color={C.red} bg="#fff0f0" size={10}/>
                      ))}
                    </div>
                  </div>
                </Card>
              )}

              {entryMode==="individual" && (
                <Card style={{padding:28}}>
                  <SectionTitle label="✏️ Add Individual Task Entry"/>
                  {entrySuccess && (
                    <div style={{background:"#edfaee",border:"1px solid #86efac",borderRadius:8,padding:"10px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:8,fontSize:13,color:C.accent,fontWeight:600}}>
                      ✅ Task added successfully!
                    </div>
                  )}
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
                    {[
                      ["Task ID *","id","text"],["Project *","project","text"],
                      ["Dataset *","dataset","text"],["Labels","labels","text"],
                      ["Tool","tool","text"],["Start Date","start","date"],
                      ["Due Date","due","date"],["Est. Hours","est","number"],
                      ["Logged Hours","logged","number"],["Total Items","total","number"],
                      ["Done Items","done","number"],["Accuracy (%)","accuracy","number"],
                    ].map(([lbl,key,type])=>(
                      <div key={key}>
                        <label style={labelStyle}>{lbl}</label>
                        <input type={type} value={entryForm[key]||""} onChange={e=>setEntryForm(p=>({...p,[key]:e.target.value}))} style={inputStyle}/>
                      </div>
                    ))}
                    {[
                      ["Annotation Type","type",["Image Annotation","Bounding Box","Text Classification","Named Entity Recognition","Audio Transcription","Audio Classification","Video Segmentation","Image Segmentation","Image Classification"]],
                      ["Assignee","assignee",USERS.filter(u=>u.role==="Resource").map(u=>u.name)],
                      ["Team","team",["Team Alpha","Team Beta","Team Gamma","Management"]],
                      ["Priority","priority",["High","Medium","Low"]],
                      ["Status","status",["To Do","In Progress","Done","On-Hold","Declined"]],
                      ["Billable","billable",["Billable","Non Billable"]],
                    ].map(([lbl,key,opts])=>(
                      <div key={key}>
                        <label style={labelStyle}>{lbl}</label>
                        <select value={entryForm[key]} onChange={e=>setEntryForm(p=>({...p,[key]:e.target.value}))} style={{...inputStyle,cursor:"pointer"}}>
                          {opts.map(o=><option key={o}>{o}</option>)}
                        </select>
                      </div>
                    ))}
                    <div style={{gridColumn:"1/-1"}}>
                      <label style={labelStyle}>Blocker / Notes</label>
                      <input value={entryForm.blocker} onChange={e=>setEntryForm(p=>({...p,blocker:e.target.value}))} style={inputStyle} placeholder="Optional blocker description..."/>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:10,marginTop:20}}>
                    <button onClick={handleEntrySubmit}
                      style={{background:C.blue,color:"#fff",border:"none",borderRadius:8,padding:"11px 28px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:FONT}}>
                      ➕ Add Task
                    </button>
                    <button onClick={()=>setEntryForm({id:"",project:"",type:"Image Annotation",dataset:"",assignee:"Ravi Prasad",team:"Team Alpha",priority:"High",status:"To Do",start:"2026-03-12",due:"2026-03-15",est:8,logged:0,total:100,done:0,accuracy:null,review:"Pending",blocker:"",tool:"LabelImg",billable:"Billable",labels:"",approvalStatus:"Pending"})}
                      style={{background:C.pageBg,color:C.textMd,border:`1px solid ${C.border}`,borderRadius:8,padding:"11px 22px",fontWeight:600,fontSize:13,cursor:"pointer",fontFamily:FONT}}>
                      Clear
                    </button>
                  </div>
                </Card>
              )}
            </div>
          )}

          {/* ── REPORTS ── */}
          {activeNav==="reports" && (
            <div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
                <div style={{fontWeight:800,fontSize:16,color:C.text}}>Resource Level Reports</div>
                <button onClick={downloadAllReports}
                  style={{background:C.blue,color:"#fff",border:"none",borderRadius:8,padding:"10px 22px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",gap:8}}>
                  📥 Download All Reports
                </button>
              </div>
              <div style={{display:"grid",gap:14}}>
                {[...new Set(tasks.map(t=>t.assignee))].map(name=>{
                  const myTasks=tasks.filter(t=>t.assignee===name);
                  const totalLogged=myTasks.reduce((s,t)=>s+t.logged,0);
                  const totalEst=myTasks.reduce((s,t)=>s+t.est,0);
                  const doneItems=myTasks.reduce((s,t)=>s+t.done,0);
                  const totalItems=myTasks.reduce((s,t)=>s+t.total,0);
                  const avgAcc=myTasks.filter(t=>t.accuracy).length?+(myTasks.filter(t=>t.accuracy).reduce((s,t)=>s+t.accuracy,0)/myTasks.filter(t=>t.accuracy).length).toFixed(1):null;
                  const approvedCount=myTasks.filter(t=>t.approvalStatus==="Approved").length;
                  const declinedCount=myTasks.filter(t=>t.approvalStatus==="Declined").length;
                  return (
                    <Card key={name} style={{padding:20}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:14}}>
                        <div style={{display:"flex",gap:14,alignItems:"center"}}>
                          <Avatar name={name} size={44}/>
                          <div>
                            <div style={{fontWeight:800,fontSize:15,color:C.text}}>{name}</div>
                            <div style={{fontSize:11,color:C.textSm,marginTop:2}}>{myTasks[0]?.team} · {USERS.find(u=>u.name===name)?.role}</div>
                            <div style={{display:"flex",gap:6,marginTop:6}}>
                              <Tag label={`✓ ${approvedCount} Approved`} color={C.accent} bg="#edfaee" size={10}/>
                              {declinedCount>0 && <Tag label={`✕ ${declinedCount} Declined`} color={C.red} bg="#fff0f0" size={10}/>}
                            </div>
                          </div>
                        </div>
                        <button onClick={()=>downloadReport(name)}
                          style={{background:C.accent,color:"#fff",border:"none",borderRadius:8,padding:"9px 18px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:FONT,display:"flex",alignItems:"center",gap:6}}>
                          📥 Download CSV
                        </button>
                      </div>
                      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10,marginBottom:14}}>
                        {[
                          ["Total Tasks",myTasks.length,C.blue],
                          ["Done",myTasks.filter(t=>t.status==="Done").length,C.accent],
                          ["Avg Accuracy",avgAcc?`${avgAcc}%`:"—",C.purple],
                          ["Hours Logged",`${totalLogged}/${totalEst}h`,C.orange],
                          ["Items Done",`${doneItems}/${totalItems}`,C.blue],
                        ].map(([l,v,c])=>(
                          <div key={l} style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px 12px",textAlign:"center"}}>
                            <div style={{fontSize:17,fontWeight:800,color:c}}>{v}</div>
                            <div style={{fontSize:10,color:C.textSm,fontWeight:600,marginTop:2}}>{l}</div>
                          </div>
                        ))}
                      </div>
                      {/* Task breakdown table */}
                      <div style={{overflowX:"auto"}}>
                        <table style={{width:"100%",borderCollapse:"collapse"}}>
                          <thead>
                            <tr style={{background:C.pageBg}}>
                              {["Task ID","Type","Status","Progress","Accuracy","Est","Logged","Approval"].map(h=>(
                                <th key={h} style={{padding:"7px 10px",textAlign:"left",fontSize:10,fontWeight:700,color:C.textMd,borderBottom:`1px solid ${C.border}`,whiteSpace:"nowrap"}}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {myTasks.map(t=>{
                              const pct=t.total>0?Math.round((t.done/t.total)*100):0;
                              return (
                                <tr key={t.id} style={{borderTop:`1px solid ${C.border}`}}>
                                  <td style={{padding:"8px 10px",fontWeight:700,color:C.blue,fontSize:11,fontFamily:MONO}}>{t.id}</td>
                                  <td style={{padding:"8px 10px",fontSize:11,color:C.text}}>{t.type}</td>
                                  <td style={{padding:"8px 10px"}}><Tag label={t.status} color={statusColor[t.status]} bg={statusBg[t.status]} size={10}/></td>
                                  <td style={{padding:"8px 10px",minWidth:90}}>
                                    <ProgressBar pct={pct} color={pct===100?C.accent:C.blue} h={5}/>
                                    <span style={{fontSize:9,color:C.textSm,fontFamily:MONO}}>{pct}%</span>
                                  </td>
                                  <td style={{padding:"8px 10px",fontSize:12,fontWeight:700,fontFamily:MONO,color:t.accuracy?t.accuracy>=90?C.accent:t.accuracy>=80?C.orange:C.red:C.textSm}}>{t.accuracy?`${t.accuracy}%`:"—"}</td>
                                  <td style={{padding:"8px 10px",fontSize:11,fontFamily:MONO,color:C.textMd}}>{t.est}h</td>
                                  <td style={{padding:"8px 10px",fontSize:11,fontFamily:MONO,color:C.textMd}}>{t.logged}h</td>
                                  <td style={{padding:"8px 10px"}}>
                                    <Tag label={t.approvalStatus||"Pending"} color={approvalColor[t.approvalStatus||"Pending"]} bg={approvalBg[t.approvalStatus||"Pending"]} size={10}/>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Task Detail Modal */}
      {selectedTask && (
        <div style={{position:"fixed",inset:0,background:"#00000044",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center",padding:16}} onClick={()=>setSelectedTask(null)}>
          <Card style={{maxWidth:600,width:"100%",maxHeight:"88vh",overflow:"auto"}} onClick={e=>e.stopPropagation()}>
            <div style={{background:`linear-gradient(135deg,${C.blue},#2563eb)`,padding:"20px 22px",borderRadius:"12px 12px 0 0"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"start"}}>
                <div>
                  <div style={{fontSize:11,color:"rgba(255,255,255,0.65)",fontFamily:MONO,marginBottom:4}}>{selectedTask.id} · {selectedTask.project}</div>
                  <div style={{fontSize:17,fontWeight:800,color:"#fff"}}>{typeIcon[selectedTask.type]} {selectedTask.type}</div>
                  <div style={{display:"flex",gap:6,marginTop:8}}>
                    <Tag label={selectedTask.status}   color="#fff" bg="rgba(255,255,255,0.2)" size={11}/>
                    <Tag label={selectedTask.priority} color="#fff" bg="rgba(255,255,255,0.2)" size={11}/>
                    <Tag label={selectedTask.billable} color="#fff" bg="rgba(255,255,255,0.2)" size={11}/>
                  </div>
                </div>
                <button onClick={()=>setSelectedTask(null)} style={{background:"rgba(255,255,255,0.15)",border:"none",color:"#fff",borderRadius:7,width:32,height:32,cursor:"pointer",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center"}}>×</button>
              </div>
            </div>
            <div style={{padding:22,display:"grid",gap:14}}>
              <div style={{background:C.pageBg,borderRadius:10,padding:16}}>
                <div style={{fontWeight:700,fontSize:11,color:C.textSm,textTransform:"uppercase",letterSpacing:0.8,marginBottom:12}}>Progress</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:12}}>
                  {[["Total",selectedTask.total,C.blue],["Done",selectedTask.done,C.accent],["Left",selectedTask.total-selectedTask.done,C.red]].map(([l,v,c])=>(
                    <div key={l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px",textAlign:"center"}}>
                      <div style={{fontSize:22,fontWeight:800,color:c}}>{v}</div>
                      <div style={{fontSize:10,color:C.textSm,fontWeight:600,textTransform:"uppercase",marginTop:2}}>{l}</div>
                    </div>
                  ))}
                </div>
                <ProgressBar pct={selectedTask.total>0?Math.round((selectedTask.done/selectedTask.total)*100):0} color={C.blue} h={8} showLabel/>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <div style={{background:C.pageBg,borderRadius:10,padding:14}}>
                  <div style={{fontWeight:700,fontSize:11,color:C.textSm,textTransform:"uppercase",letterSpacing:0.8,marginBottom:10}}>Annotator</div>
                  <div style={{display:"flex",gap:10,alignItems:"center"}}>
                    <Avatar name={selectedTask.assignee} size={36}/>
                    <div>
                      <div style={{fontWeight:700,color:C.text}}>{selectedTask.assignee}</div>
                      <div style={{fontSize:11,color:C.textSm}}>{selectedTask.team}</div>
                    </div>
                  </div>
                </div>
                <div style={{background:C.pageBg,borderRadius:10,padding:14}}>
                  <div style={{fontWeight:700,fontSize:11,color:C.textSm,textTransform:"uppercase",letterSpacing:0.8,marginBottom:10}}>Hours</div>
                  <div style={{display:"flex",gap:10}}>
                    <div style={{flex:1,textAlign:"center"}}>
                      <div style={{fontSize:20,fontWeight:800,color:C.purple}}>{selectedTask.est}h</div>
                      <div style={{fontSize:10,color:C.textSm}}>Estimated</div>
                    </div>
                    <div style={{flex:1,textAlign:"center"}}>
                      <div style={{fontSize:20,fontWeight:800,color:C.accent}}>{selectedTask.logged}h</div>
                      <div style={{fontSize:10,color:C.textSm}}>Logged</div>
                    </div>
                  </div>
                </div>
              </div>
              <div style={{background:C.pageBg,borderRadius:10,padding:14}}>
                <div style={{fontWeight:700,fontSize:11,color:C.textSm,textTransform:"uppercase",letterSpacing:0.8,marginBottom:10}}>Quality & Approval</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
                  {[["Accuracy",selectedTask.accuracy?`${selectedTask.accuracy}%`:"—",selectedTask.accuracy>=90?C.accent:selectedTask.accuracy>=80?C.orange:C.red],["Review",selectedTask.review,"#7c4dff"],["Tool",selectedTask.tool,C.blue],["Approval",selectedTask.approvalStatus||"Pending",approvalColor[selectedTask.approvalStatus||"Pending"]]].map(([l,v,c])=>(
                    <div key={l} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:8,padding:"10px",textAlign:"center"}}>
                      <div style={{fontSize:13,fontWeight:800,color:c}}>{v}</div>
                      <div style={{fontSize:10,color:C.textSm,marginTop:2}}>{l}</div>
                    </div>
                  ))}
                </div>
                <div style={{display:"flex",gap:8,marginTop:12}}>
                  <button onClick={()=>handleApproval(selectedTask.id,"Approved")}
                    style={{flex:1,background:selectedTask.approvalStatus==="Approved"?C.accent:"#edfaee",color:selectedTask.approvalStatus==="Approved"?"#fff":C.accent,border:`1px solid ${C.accent}`,borderRadius:7,padding:"9px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:FONT}}>
                    ✓ Approve
                  </button>
                  <button onClick={()=>handleApproval(selectedTask.id,"Declined")}
                    style={{flex:1,background:selectedTask.approvalStatus==="Declined"?C.red:"#fff0f0",color:selectedTask.approvalStatus==="Declined"?"#fff":C.red,border:`1px solid ${C.red}`,borderRadius:7,padding:"9px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:FONT}}>
                    ✕ Decline
                  </button>
                </div>
              </div>
              <div style={{background:C.pageBg,borderRadius:10,padding:14}}>
                <div style={{fontWeight:700,fontSize:11,color:C.textSm,textTransform:"uppercase",letterSpacing:0.8,marginBottom:8}}>Label Set</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {selectedTask.labels.split(",").map(l=><Tag key={l} label={l.trim()} color={C.blue} bg="#eff6ff" size={11}/>)}
                </div>
              </div>
              {selectedTask.blocker && (
                <div style={{background:"#fff0f0",border:"1px solid #fecaca",borderRadius:10,padding:14,borderLeft:`4px solid ${C.red}`}}>
                  <div style={{fontWeight:700,fontSize:11,color:C.red,textTransform:"uppercase",letterSpacing:0.8,marginBottom:5}}>⏸ Blocker</div>
                  <div style={{fontSize:13,color:"#991b1b"}}>{selectedTask.blocker}</div>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// RESOURCE DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
function ResourceDashboard({ user }) {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [punchedOut, setPunchedOut] = useState(false);
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [taskStatusFilter, setTaskStatusFilter] = useState("All");

  const navItems = [
    { id:"dashboard",  label:"Dashboard",   icon:"📊" },
    { id:"attendance", label:"Attendance",  icon:"🕐" },
    { id:"tasks",      label:"My Tasks",    icon:"📋" },
  ];

  const myTasks    = tasks.filter(t=>t.assignee===user.name);
  const att        = ATTENDANCE[user.name] || { punchIn:"09:00 am",punchOut:null,weekHrs:0,weekTarget:46.5,monthHrs:0,monthTarget:186 };
  const weekly     = WEEKLY_TASKS[user.name] || [];
  const weekPct    = Math.round((att.weekHrs/att.weekTarget)*100);
  const monthPct   = Math.round((att.monthHrs/att.monthTarget)*100);
  const doneCount  = myTasks.filter(t=>t.status==="Done").length;
  const totalLogged= myTasks.reduce((s,t)=>s+t.logged,0);
  const totalEst   = myTasks.reduce((s,t)=>s+t.est,0);
  const avgAcc     = myTasks.filter(t=>t.accuracy).length
    ? +(myTasks.filter(t=>t.accuracy).reduce((s,t)=>s+t.accuracy,0)/myTasks.filter(t=>t.accuracy).length).toFixed(1)
    : null;

  // Resource can update task status: To Do → In Progress → Done
  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prev=>prev.map(t=>t.id===taskId?{...t,status:newStatus}:t));
  };

  // Today's tasks: all assigned tasks, filterable
  const todayTasks = myTasks.filter(t=>{
    if (taskStatusFilter==="All") return true;
    return t.status===taskStatusFilter;
  });

  const statusFlow = { "To Do":"In Progress", "In Progress":"Done" };
  const statusFlowLabel = { "To Do":"Start Task", "In Progress":"Mark Done" };

  return (
    <div style={{display:"flex",fontFamily:FONT}}>
      <Sidebar user={user} navItems={navItems} activeNav={activeNav} setActiveNav={setActiveNav} onLogout={()=>window.location.reload()}/>
      <div style={{marginLeft:210,flex:1,background:C.pageBg,minHeight:"100vh"}}>
        <Topbar breadcrumb={navItems.find(n=>n.id===activeNav)?.label} title={`${navItems.find(n=>n.id===activeNav)?.label} — ${user.name}`}/>
        <div style={{padding:24}}>

          {/* ── RESOURCE HOME ── */}
          {activeNav==="dashboard" && (
            <div>
              <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:18,marginBottom:18}}>
                <Card style={{padding:22}}>
                  <SectionTitle label="Attendance"/>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-around",marginBottom:20}}>
                    <CircularTimer punchIn={att.punchIn}/>
                    <div>
                      <button onClick={()=>setPunchedOut(!punchedOut)}
                        style={{background:punchedOut?C.accent:C.red,color:"#fff",border:"none",borderRadius:8,padding:"10px 28px",fontWeight:700,fontSize:13,cursor:"pointer",letterSpacing:0.5,fontFamily:FONT,marginBottom:12}}>
                        {punchedOut?"PUNCHED OUT":"PUNCH OUT"}
                      </button>
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:1,border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden",minWidth:200}}>
                        <div style={{padding:"10px 14px",borderRight:`1px solid ${C.border}`}}>
                          <div style={{fontSize:11,color:C.textSm,marginBottom:3}}>Punch in</div>
                          <div style={{fontWeight:700,fontSize:13,color:C.text}}>{att.punchIn}</div>
                        </div>
                        <div style={{padding:"10px 14px"}}>
                          <div style={{fontSize:11,color:C.textSm,marginBottom:3}}>Punch out</div>
                          <div style={{fontWeight:700,fontSize:13,color:punchedOut?C.accent:C.textSm}}>{punchedOut?"05:30 pm":"Counting..."}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
                <Card style={{padding:22}}>
                  <SectionTitle label="Statistics"/>
                  <div style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.text}}>Previous Day</span>
                      <span style={{fontSize:11,color:C.textSm}}>Your status is pending</span>
                    </div>
                    <ProgressBar pct={0} color={C.red} h={8}/>
                  </div>
                  <div style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.text}}>This Week</span>
                      <span style={{fontSize:11,color:C.textSm}}>{att.weekHrs} hrs / {att.weekTarget} hrs</span>
                    </div>
                    <ProgressBar pct={weekPct} color={C.orange} h={8}/>
                    <div style={{fontSize:10,color:C.orange,marginTop:3,fontWeight:700}}>{weekPct}%</div>
                  </div>
                  <div>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.text}}>This Month</span>
                      <span style={{fontSize:11,color:C.textSm}}>{att.monthHrs} hrs / {att.monthTarget} hrs</span>
                    </div>
                    <ProgressBar pct={monthPct} color={C.red} h={8}/>
                    <div style={{fontSize:10,color:C.red,marginTop:3,fontWeight:700}}>{monthPct}%</div>
                  </div>
                </Card>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:18}}>
                {[
                  {label:"My Tasks",     value:myTasks.length,    color:C.blue,   icon:"📋"},
                  {label:"Completed",    value:doneCount,          color:C.accent, icon:"✅"},
                  {label:"Avg Accuracy", value:avgAcc?`${avgAcc}%`:"—", color:C.purple,icon:"🎯"},
                  {label:"Hours Logged", value:`${totalLogged}h`,  color:C.orange, icon:"⏱"},
                ].map(s=>(
                  <Card key={s.label} style={{padding:"16px 18px",borderTop:`3px solid ${s.color}`}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"start"}}>
                      <div>
                        <div style={{fontSize:26,fontWeight:800,color:s.color,lineHeight:1}}>{s.value}</div>
                        <div style={{fontSize:11,color:C.textSm,marginTop:4,fontWeight:600}}>{s.label}</div>
                      </div>
                      <span style={{fontSize:20,opacity:0.5}}>{s.icon}</span>
                    </div>
                  </Card>
                ))}
              </div>
              {/* Today's Tasks + Hours */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:18}}>
                <Card style={{padding:20}}>
                  <SectionTitle label="📅 Today's Tasks"/>
                  {myTasks.length===0
                    ? <div style={{fontSize:13,color:C.textSm,textAlign:"center",padding:"20px 0"}}>No tasks assigned</div>
                    : myTasks.map(t=>{
                      const pct=t.total>0?Math.round((t.done/t.total)*100):0;
                      return (
                        <div key={t.id} style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:10,padding:"12px 14px",marginBottom:10}}>
                          <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                            <span style={{fontSize:11,fontFamily:MONO,fontWeight:700,color:C.blue}}>{t.id}</span>
                            <Tag label={t.status} color={statusColor[t.status]} bg={statusBg[t.status]} size={10}/>
                          </div>
                          <div style={{fontSize:12,fontWeight:600,color:C.text,marginBottom:3}}>{typeIcon[t.type]} {t.type}</div>
                          <div style={{fontSize:11,color:C.textSm,marginBottom:8}}>{t.project} · Due: {t.due}</div>
                          <ProgressBar pct={pct} color={statusColor[t.status]} h={6} showLabel/>
                          {statusFlow[t.status] && (
                            <button onClick={()=>updateTaskStatus(t.id,statusFlow[t.status])}
                              style={{marginTop:8,background:statusFlow[t.status]==="Done"?C.accent:C.orange,color:"#fff",border:"none",borderRadius:6,padding:"6px 14px",fontWeight:700,fontSize:11,cursor:"pointer",fontFamily:FONT,width:"100%"}}>
                              {statusFlowLabel[t.status]} →
                            </button>
                          )}
                          {t.status==="Done" && (
                            <div style={{marginTop:8,background:"#edfaee",border:"1px solid #86efac",borderRadius:6,padding:"5px 12px",fontSize:11,color:C.accent,fontWeight:600,textAlign:"center"}}>
                              ✅ Completed
                            </div>
                          )}
                        </div>
                      );
                    })
                  }
                </Card>
                <Card style={{padding:20}}>
                  <SectionTitle label="⏱ Hours Logged vs Estimated"/>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
                    <div style={{background:C.pageBg,borderRadius:10,padding:14,textAlign:"center"}}>
                      <div style={{fontSize:28,fontWeight:800,color:C.purple}}>{totalEst}h</div>
                      <div style={{fontSize:11,color:C.textSm,fontWeight:600}}>Total Estimated</div>
                    </div>
                    <div style={{background:C.pageBg,borderRadius:10,padding:14,textAlign:"center"}}>
                      <div style={{fontSize:28,fontWeight:800,color:C.accent}}>{totalLogged}h</div>
                      <div style={{fontSize:11,color:C.textSm,fontWeight:600}}>Total Logged</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gap:10}}>
                    {myTasks.map(t=>{
                      const pct=t.est>0?Math.round((t.logged/t.est)*100):0;
                      return (
                        <div key={t.id}>
                          <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                            <span style={{fontSize:11,fontFamily:MONO,fontWeight:600,color:C.blue}}>{t.id}</span>
                            <span style={{fontSize:11,color:C.textSm}}>{t.logged}h / {t.est}h</span>
                          </div>
                          <ProgressBar pct={pct} color={pct>=100?C.red:pct>=70?C.orange:C.accent} h={6} showLabel/>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* ── ATTENDANCE ── */}
          {activeNav==="attendance" && (
            <div style={{display:"grid",gridTemplateColumns:"1.6fr 1fr",gap:18}}>
              <Card style={{padding:24}}>
                <SectionTitle label="Attendance"/>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom:24}}>
                  <CircularTimer punchIn={att.punchIn}/>
                  <button onClick={()=>setPunchedOut(!punchedOut)}
                    style={{background:punchedOut?C.accent:C.red,color:"#fff",border:"none",borderRadius:8,padding:"11px 36px",fontWeight:700,fontSize:13,cursor:"pointer",fontFamily:FONT,marginTop:12}}>
                    {punchedOut?"PUNCHED OUT":"PUNCH OUT"}
                  </button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:1,border:`1px solid ${C.border}`,borderRadius:10,overflow:"hidden",marginBottom:20}}>
                  <div style={{padding:"14px 18px",borderRight:`1px solid ${C.border}`}}>
                    <div style={{fontSize:12,color:C.textSm,marginBottom:4}}>Punch in</div>
                    <div style={{fontWeight:800,fontSize:16,color:C.text}}>{att.punchIn}</div>
                  </div>
                  <div style={{padding:"14px 18px"}}>
                    <div style={{fontSize:12,color:C.textSm,marginBottom:4}}>Punch out</div>
                    <div style={{fontWeight:800,fontSize:16,color:punchedOut?C.accent:C.textSm}}>{punchedOut?"05:30 pm":"Counting..."}</div>
                  </div>
                </div>
                <div style={{fontWeight:700,fontSize:12,color:C.textMd,marginBottom:10}}>This Week</div>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:8}}>
                  {["Mon","Tue","Wed","Thu","Fri"].map((d,i)=>{
                    const hrs=[8,8,6,4,0][i];
                    return (
                      <div key={d} style={{background:hrs>0?C.pageBg:"#fff0f0",border:`1px solid ${hrs>0?C.border:"#fecaca"}`,borderRadius:8,padding:"10px",textAlign:"center"}}>
                        <div style={{fontSize:10,color:C.textSm,marginBottom:4}}>{d}</div>
                        <div style={{fontSize:16,fontWeight:800,color:hrs>0?C.accent:C.red}}>{hrs}h</div>
                      </div>
                    );
                  })}
                </div>
              </Card>
              <Card style={{padding:22}}>
                <SectionTitle label="Statistics"/>
                {[["Previous Day",0,C.red,"Pending"],["This Week",weekPct,C.orange,`${att.weekHrs} / ${att.weekTarget} hrs`],["This Month",monthPct,C.red,`${att.monthHrs} / ${att.monthTarget} hrs`]].map(([l,p,c,sub])=>(
                  <div key={l} style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.text}}>{l}</span>
                      <span style={{fontSize:11,color:C.textSm}}>{sub}</span>
                    </div>
                    <ProgressBar pct={p} color={c} h={10}/>
                    <div style={{fontSize:10,color:c,marginTop:3,fontWeight:700}}>{p}%</div>
                  </div>
                ))}
              </Card>
            </div>
          )}

          {/* ── MY TASKS (Resource) ── */}
          {activeNav==="tasks" && (
            <div style={{display:"grid",gap:16}}>
              {/* Weekly schedule */}
              <Card style={{padding:20}}>
                <SectionTitle label="📅 Weekly Task Schedule"/>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10}}>
                  {weekly.map(w=>(
                    <div key={w.day} style={{background:C.pageBg,border:`1px solid ${C.border}`,borderRadius:10,padding:14}}>
                      <div style={{fontWeight:800,fontSize:13,color:C.text,marginBottom:8}}>{w.day}</div>
                      <div style={{fontSize:20,fontWeight:800,color:w.hours>0?C.accent:C.red,marginBottom:6}}>{w.hours}h</div>
                      {w.tasks.map(tid=>{
                        const t=tasks.find(x=>x.id===tid);
                        return t?(
                          <div key={tid} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:6,padding:"6px 8px",marginBottom:5}}>
                            <div style={{fontSize:9,fontFamily:MONO,fontWeight:700,color:C.blue}}>{tid}</div>
                            <div style={{fontSize:9,color:C.textSm,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.type}</div>
                            <Tag label={t.status} color={statusColor[t.status]} bg={statusBg[t.status]} size={9}/>
                          </div>
                        ):null;
                      })}
                      {w.tasks.length===0 && <div style={{fontSize:11,color:C.textSm}}>No tasks</div>}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Today's Tasks with status filter & dropdown update */}
              <Card style={{padding:20}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
                  <SectionTitle label="📋 My Assigned Tasks"/>
                  <select value={taskStatusFilter} onChange={e=>setTaskStatusFilter(e.target.value)}
                    style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:7,padding:"7px 12px",fontSize:12,color:C.textMd,outline:"none",fontFamily:FONT,cursor:"pointer"}}>
                    {["All","To Do","In Progress","Done"].map(o=><option key={o}>{o}</option>)}
                  </select>
                </div>
                {todayTasks.length===0
                  ? <div style={{fontSize:13,color:C.textSm,textAlign:"center",padding:"30px 0"}}>No tasks for this filter</div>
                  : <div style={{display:"grid",gap:12}}>
                    {todayTasks.map(t=>{
                      const pct=t.total>0?Math.round((t.done/t.total)*100):0;
                      return (
                        <div key={t.id} style={{background:C.pageBg,border:`1px solid ${statusColor[t.status]}33`,borderRadius:12,padding:"16px 18px",borderLeft:`4px solid ${statusColor[t.status]}`}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"start",marginBottom:8}}>
                            <div>
                              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3}}>
                                <span style={{fontSize:12,fontFamily:MONO,fontWeight:700,color:C.blue}}>{t.id}</span>
                                <Tag label={t.priority} color={priorityColor[t.priority]} bg={priorityBg[t.priority]} size={10}/>
                                <Tag label={t.billable} color={t.billable==="Billable"?C.accent:C.textSm} bg={C.pageBg} size={10}/>
                              </div>
                              <div style={{fontSize:13,fontWeight:700,color:C.text}}>{typeIcon[t.type]} {t.type}</div>
                              <div style={{fontSize:11,color:C.textSm,marginTop:2}}>{t.project} · Due: {t.due}</div>
                            </div>
                            <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:6}}>
                              {/* Status dropdown for resource */}
                              <select value={t.status}
                                onChange={e=>updateTaskStatus(t.id,e.target.value)}
                                style={{background:statusBg[t.status]||C.pageBg,border:`1px solid ${statusColor[t.status]}`,borderRadius:7,padding:"5px 10px",fontSize:11,color:statusColor[t.status],outline:"none",fontFamily:FONT,cursor:"pointer",fontWeight:700}}>
                                {["To Do","In Progress","Done"].map(o=><option key={o} value={o}>{o}</option>)}
                              </select>
                              <Tag label={t.approvalStatus||"Pending"} color={approvalColor[t.approvalStatus||"Pending"]} bg={approvalBg[t.approvalStatus||"Pending"]} size={10}/>
                            </div>
                          </div>
                          <div style={{marginBottom:8}}>
                            <div style={{display:"flex",justifyContent:"space-between",fontSize:10,color:C.textSm,marginBottom:4,fontFamily:MONO}}>
                              <span>Progress: {t.done}/{t.total} items</span>
                              <span style={{fontWeight:700,color:pct===100?C.accent:C.blue}}>{pct}%</span>
                            </div>
                            <ProgressBar pct={pct} color={pct===100?C.accent:statusColor[t.status]} h={7}/>
                          </div>
                          {/* Action button for status progression */}
                          {statusFlow[t.status] && (
                            <button onClick={()=>updateTaskStatus(t.id,statusFlow[t.status])}
                              style={{background:statusFlow[t.status]==="Done"?C.accent:C.orange,color:"#fff",border:"none",borderRadius:7,padding:"8px 18px",fontWeight:700,fontSize:12,cursor:"pointer",fontFamily:FONT}}>
                              {t.status==="To Do"?"▶ Start Task":"✅ Mark as Done"}
                            </button>
                          )}
                          {t.status==="Done" && (
                            <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"#edfaee",border:"1px solid #86efac",borderRadius:7,padding:"7px 14px",fontSize:12,color:C.accent,fontWeight:700}}>
                              ✅ Task Completed
                            </div>
                          )}
                          {t.blocker && (
                            <div style={{marginTop:8,background:"#fff0f0",border:"1px solid #fecaca",borderRadius:6,padding:"6px 10px",fontSize:11,color:C.red}}>
                              ⏸ {t.blocker}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                }
              </Card>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet"/>
      {!user
        ? <LoginScreen onLogin={setUser}/>
        : ["PM","TL"].includes(user.role)
          ? <PMDashboard    user={user}/>
          : <ResourceDashboard user={user}/>
      }
    </>
  );
}
