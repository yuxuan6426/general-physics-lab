"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const series=window.PRODUCT_DATA;
const sourceTimes=()=>series.rows.map(r=>[...r.times]);
let times=sourceTimes(), runNumber=0, focusRecord=series.records[0].id;
const average=a=>a.reduce((m,n)=>m+n,0)/a.length;
const constant=4*Math.PI**2;
function observe(){
 const measurements=times.map(row=>row.map(Number));
 const bad=times.findIndex(row=>row.some(v=>!(/^[0-9]{1,3}([.][0-9]{1,2})?$/.test(v)&&Number(v)>=1&&Number(v)<=120)));
 if(bad>=0)return {error:t("请检查第 "+(bad+1)+" 组。计时范围为 1 至 120 秒，最多保留两位小数。","Check run "+(bad+1)+". Enter 1–120 seconds with at most two decimal places.")};
 const corrected=$("radius").checked;
 const shift=corrected?average(series.diameters)/2:0;
 const rows=series.rows.map((row,i)=>{
  const x=(row.length+shift)/100,period=average(measurements[i])/20,y=period**2;
  return {x,period,y,g:constant*x/y};
 });
 const mean=average(rows.map(r=>r.g)), mx=average(rows.map(r=>r.x)),my=average(rows.map(r=>r.y));
 const sxx=rows.reduce((v,r)=>v+(r.x-mx)**2,0);
 const slope=rows.reduce((v,r)=>v+(r.x-mx)*(r.y-my),0)/sxx,intercept=my-slope*mx;
 if(!Number.isFinite(slope)||slope<=1e-12)return {error:t("斜率不是正数，无法据此估计重力加速度。请核对计时。","A non-positive slope cannot yield gravity. Check the times.")};
 const fit=constant/slope;
 const altered=measurements.some((row,i)=>row.some((v,j)=>v!==Number(series.rows[i].times[j])));
 const errorFit=fit/slope*Math.sqrt(rows.reduce((v,r)=>v+(r.y-(slope*r.x+intercept))**2,0)/(rows.length-2)/sxx);
 return {rows,corrected,mean,slope,intercept,fit,errorFit,altered};
}
function drawLine(data){
 const {rows,slope,intercept}=data, svg=$("graph");
 svg.replaceChildren();
 svg.setAttribute("aria-label",t("六组周期平方与摆长拟合，选中第 "+(runNumber+1)+" 组。","Six squared periods fitted against length. Run "+(runNumber+1)+" selected."));
 const el=(kind,attrs,label)=>{
   const v=document.createElementNS("http://www.w3.org/2000/svg",kind);
   for(const [k,z]of Object.entries(attrs))v.setAttribute(k,z);
   if(label!==undefined)v.textContent=label;
   svg.appendChild(v);
 };
 const line=(x1,y1,x2,y2,stroke="#c7cdd2",size=1)=>el("line",{x1,y1,x2,y2,stroke,"stroke-width":size});
 const label=(x,y,value,anchor="middle",size=19)=>el("text",{x,y,"text-anchor":anchor,fill:"#1c2934","font-size":size},value);
 const right=1.05,left=.47;
 const top=Math.max(...rows.map(r=>r.y),slope*right+intercept);
 const bottom=Math.min(...rows.map(r=>r.y),slope*left+intercept);
 const step=Math.max(.01,10**Math.floor(Math.log10((top-bottom)/4)));
 const tick=[1,2,2.5,5,10].map(q=>step*q).find(q=>q>=(top-bottom)/5)||step*10;
 const lo=Math.floor(bottom/tick)*tick,hi=Math.ceil(top/tick)*tick;
 const tx=v=>68+(v-left)*402/(right-left), ty=v=>226-(v-lo)*188/(hi-lo);
 const round=q=>Number(q.toFixed(3));
 for(let n=0;n<=Math.round((hi-lo)/tick);n++){
  const v=lo+n*tick;
  line(68,ty(v),470,ty(v));label(59,ty(v)+6,round(v),"end");
 }
 for(let k=5;k<=10;k++){
   const x=tx(k/10);
   line(x,226,x,232,"#132030",1.5);
   label(x,251,(k/10).toFixed(1));
 }
 label(68,23,"T² / s²","start",21);
 label(270,275,(data.corrected?"L′":"L")+" / m","middle",21);
 line(68,34,68,226,"#132030",1.7);line(68,226,470,226,"#132030",1.7);
 line(68,ty(slope*left+intercept),470,ty(slope*right+intercept),"#254964",2);
 rows.forEach((r,i)=>{
  const a=i===runNumber,cx=tx(r.x),cy=ty(r.y);
  el("circle",{cx,cy,r:a?7:5,fill:"#fff",stroke:a?"#a53900":"#132030","stroke-width":a?3:2});
  if(a){
   const end=cy>126?-45:45,dx=0;
   line(cx,cy+Math.sign(end)*8,cx+dx,cy+end,"#a53900",1.45);
   label(cx,cy+end+(end<0?-7:19),"#"+(i+1),"middle",18);
  }
 });
}
function updateTiming(){
 const z=observe(),ref=series.reference,changed=z.altered||!z.corrected;
 const corrected=$("radius").checked,base=corrected?225:211;
 msg("lengthSymbol",corrected?"L′":"L");
 msg("lengthCaption",corrected?t("图 1 · 有效摆长到球心","Fig. 1 · Length to center"):t("图 1 · 试算只取摆线长","Fig. 1 · String only"));
 $("extension").setAttribute("d","M123 "+base+"H247");
 $("dimension").setAttribute("d","M236 40V"+base+"M231 48L236 40L241 48M231 "+(base-8)+"L236 "+base+"L241 "+(base-8));
 msg("runLabel",t("第 "+(runNumber+1)+" 组","Run "+(runNumber+1))+"   /   6");
 msg("timerTitle",t("第 "+(runNumber+1)+" 组 · 20 次全振动","Run "+(runNumber+1)+" · 20 full oscillations"));
 msg("readings",t("原记录   ","Recorded   ")+series.rows[runNumber].times.join(" / ")+" s");
 $("error").hidden=!z.error;$("csv").disabled=!!z.error;
 $("comparison").replaceChildren();
 $("graph").parentElement.hidden=!!z.error;
 for(const n of [1,2,3]){
  const f=$("t"+n);f.setAttribute("aria-invalid",String(!f.value||!f.validity.valid||!(/^[0-9]{1,3}([.][0-9]{1,2})?$/.test(f.value))));
 }
 if(z.error){
  msg("error",z.error);msg("recordState",z.error);msg("derived","");msg("equation",z.error);
  for(const k of ["meanG","fitG","figureLength","figurePeriod"])msg(k,"—");
  return;
 }
 msg("error","");
 const r=z.rows[runNumber];
 const fmt=(n,d)=>Math.abs(n)>9999?n.toExponential(3):n.toFixed(d);
 msg("figureLength",r.x.toFixed(4)+" m");
 msg("figurePeriod",r.period.toFixed(4)+" s");
 msg("lengthLabel",corrected?"L + d/2":"L");
 msg("meanG",fmt(z.mean,5));msg("fitG",fmt(z.fit,5));
 msg("recordState",changed?t("正在试算。原报告中的逐组平均为 9.797523，拟合值为 9.735218 m/s²。","Edited trial. Source mean 9.797523, fit 9.735218 m/s²."):t("原始记录 · 已计入摆球半径，保留截距。","Recorded values · Radius included, free intercept."));
 msg("derived",(z.corrected?"L′":"L")+" = "+r.x.toFixed(4)+" m  ·  T = "+r.period.toFixed(5)+" s  ·  gᵢ = "+fmt(r.g,5)+" m/s²");
 drawLine(z);
 msg("equation",t("图 2 · 周期平方与摆长。","Fig. 2 · Squared period vs. length. ")+
   "a = "+z.slope.toFixed(6)+" s²/m, b = "+z.intercept.toFixed(6)+" s².");
 for(const [label,value,base] of [[t("逐组平均","Mean of six"),z.mean,ref.gravity_individual_mean],[t("含截距拟合","Free-intercept fit"),z.fit,ref.gravity_fit]]){
   const col=add($("comparison"),"div","");
   add(col,"span",label+" (m/s²)");add(col,"b",fmt(value,6));
   const d=value-base;
   add(col,"small",t("相对原值 ","Change ")+(d>.0000005?"+":"")+(Math.abs(d)<.0000005?"0":fmt(d,6)));
 }
 add($("comparison"),"p",t("回归标准误 ","Regression standard error ")+fmt(z.errorFit,6)+" m/s². "+t("只计拟合残差，未计入仪器误差。","Covers fit residuals only. Instrument limits are unavailable."));
}
function chooseRun(i){
 runNumber=i;
 [...$("groups").children].forEach((b,index)=>toggle(b,index===i));
 times[i].forEach((v,j)=>{$("t"+(j+1)).value=v});
 updateTiming();
}
function exportLab(){
 const z=observe();if(z.error)return;
 const ref="https://github.com/yuxuan6426/general-physics-lab/tree/"+series.revision+"/experiments/course-01/pendulum";
 const records=[["run","string_cm","recorded_t1_s","recorded_t2_s","recorded_t3_s","used_t1_s","used_t2_s","used_t3_s","cycles","radius_included","used_length_m","period_s","period_squared_s2","g_m_s2","mean_g_m_s2","fit_g_m_s2","slope_s2_per_m","intercept_s2","regression_se_m_s2","scenario","author","license","source","changes"]];
 z.rows.forEach((r,i)=>{
  records.push([i+1,series.rows[i].length,...series.rows[i].times,...times[i].map(v=>Number(v).toFixed(2)),20,z.corrected,r.x,r.period,r.y,r.g,z.mean,z.fit,z.slope,z.intercept,z.errorFit,
    z.altered||!z.corrected?"edited_trial":"recorded","缪雨轩","https://creativecommons.org/licenses/by/4.0/",ref,"worksheet recalculation"+(z.altered?" + changed times":"")+(z.corrected?"":" + omitted radius")]);
 });
 const text=records.map(r=>r.join(",")).join("\r\n")+"\r\n";
 const url=URL.createObjectURL(new Blob(["\uFEFF",text],{type:"text/csv;charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download="course-01-pendulum-"+(z.altered||!z.corrected?"trial":"recorded")+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}

const termForLab=value=>norm(value).replace(/迈克[耳尔][逊孙]/gu,"michelson");
let requestedExperiment=loc.searchParams.get("experiment");
if(series.records.some(v=>v.id===requestedExperiment))focusRecord=requestedExperiment;
else requestedExperiment=null;
function linkToExperiment(id){
 const url=new URL(location.href);
 url.searchParams.set("experiment",id);
 url.searchParams.set("lang",en?"en":"zh");
 url.hash="catalog";
 return url.href;
}
function browseExperiments(){
 const field=$("catalogSearch"),list=$("matches"),rec=$("record");
 const parts=field.value.trim().split(/\s+/).map(termForLab).filter(Boolean);
 const results=series.records.filter(o=>{
   const searchable=termForLab([o.id,o.title,o.title_en,...o.aliases,...o.topics,...o.methods,o.summary_zh].join(" "));
   return (!$("course").value||o.course===$("course").value)&&parts.every(q=>searchable.includes(q));
 });
 list.replaceChildren();rec.replaceChildren();
 msg("totals",results.length+" / "+series.records.length);
 if(!results.length){
   add(list,"p",t("无匹配。请换一个词或选择全部课程。","No matches. Change the query or choose all courses."));
   add(rec,"h3",t("试试搜索 “RLC”。","Try a search for “RLC”."));
   const reset=add(rec,"button",t("清除条件","Clear filters"),"textlink");reset.onclick=()=>$("clearCatalog").click();return;
 }
 function selectExperiment(item){
  focusRecord=item.id;
  [...list.children].forEach((btn,i)=>toggle(btn,results[i]===item));
  rec.replaceChildren();
  add(rec,"span",item.id,"tag");
  add(rec,"h3",t(item.title,item.title_en));
  const methods=item.methods.filter(s=>s.includes(" / ")).map(s=>s.split(" / ").pop());
  add(rec,"p",t(item.summary_zh,[item.title,...methods.slice(0,3)].join(" · ")));
  const links=add(rec,"div","","actions");
  for(const [k,label] of [["report",t("看报告","Report")],["notebook",t("跟着算","Calculations")],["simulate",t("做仿真","Simulate")]]){
   const a=add(links,"a","",k==="simulate"?"cta primary":"cta");a.dataset.go=k;link(a,"../"+item[k],label+" ↗");
  }
  const sources=add(rec,"div","","files");
  link(add(sources,"a",""),"../"+item.entry,t("实验说明","Experiment guide"));
  for(const k of ["ipynb","wolfram"])link(add(sources,"a",""),c.repo+"/blob/main/"+item[k],k==="ipynb"?"Jupyter (.ipynb)":"Wolfram (.nb)");
  const cmd="python scripts/agent_catalog.py show "+item.id+" --json";
  add(rec,"code",cmd);
  const actions=add(rec,"div","","labTools");
  const copy=add(actions,"button",t("复制本地查询命令","Copy lookup command"),"textlink");
  copy.onclick=()=>take(cmd);
  const share=add(actions,"button",t("复制本实验链接","Copy experiment link"),"textlink");
  share.dataset.share="experiment";
  share.onclick=()=>take(linkToExperiment(item.id));
 }
 for(const item of results){
   const b=add(list,"button","");
   add(b,"small",item.id);
   add(b,"span",t(item.title,item.title_en));
   b.onclick=()=>{selectExperiment(item);loc.searchParams.set("experiment",item.id);sync();};
 }
 selectExperiment(results.find(i=>i.id===focusRecord)||results[0]);
 const b=list.querySelector('[aria-pressed=true]');
 list.scrollTop=Math.max(0,b.getBoundingClientRect().top-list.getBoundingClientRect().top+list.scrollTop-45);
}
function product(){
 msg("bobLabel",t("球心","Center"));
 $("groups").replaceChildren();
 series.rows.forEach((r,i)=>{
  const b=add($("groups"),"button",r.length.toFixed(2));b.onclick=()=>chooseRun(i);
 });
 for(let k=0;k<3;k++){
  const input=$("t"+(k+1));
  input.oninput=()=>{times[runNumber][k]=input.value;updateTiming()};
 }
 $("radius").onchange=updateTiming;
 $("reset").onclick=()=>{times=sourceTimes();$("radius").checked=true;chooseRun(0)};
 $("csv").onclick=exportLab;
 chooseRun(runNumber);
 const course=$("course"),prev=course.value;
 course.replaceChildren();
 add(course,"option",t("全部课程","All courses")).value="";
 for(const v of ["01","02","03","04"]){
  add(course,"option",t("普通物理实验 ","Course ")+v).value="course-"+v;
 }
 function refreshSearch(){
   loc.searchParams.delete("experiment");sync();browseExperiments();
 }
 course.value=prev;course.onchange=refreshSearch;
 $("catalogSearch").placeholder=t("例：干涉、谐振、RLC","Try interference, density or RLC");
 $("catalogSearch").oninput=refreshSearch;
 function filter(term){course.value="";focusRecord="";$("catalogSearch").value=term;refreshSearch();}
 $("clearCatalog").onclick=()=>filter("");
 for(const b of document.querySelectorAll("[data-filter]"))b.onclick=()=>filter(b.dataset.filter);
 browseExperiments();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
