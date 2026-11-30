(() => {
  const KEY = "study-os-data-v1";
  const today = () => new Date().toLocaleDateString("sv-SE");
  const fresh = () => ({tasks:[], knowledge:[], mistakes:[], reviews:[]});
  let data;
  try { data = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch { data = fresh(); }
  const save = () => localStorage.setItem(KEY, JSON.stringify(data));
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const toast = msg => { const el=$("toast"); el.textContent=msg; el.classList.add("show"); setTimeout(()=>el.classList.remove("show"),1800); };
  const dateText = d => new Date(d+"T12:00:00").toLocaleDateString("zh-CN",{month:"long",day:"numeric"});
  $("todayLabel").textContent = new Date().toLocaleDateString("zh-CN",{year:"numeric",month:"long",day:"numeric",weekday:"long"});
  function go(view){ document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view)); document.querySelectorAll(".nav").forEach(n=>n.classList.toggle("active",n.dataset.view===view)); }
  document.querySelectorAll(".nav").forEach(n=>n.addEventListener("click",()=>go(n.dataset.view)));
  document.querySelectorAll("[data-go]").forEach(n=>n.addEventListener("click",()=>go(n.dataset.go)));
  function taskHTML(t){return `<div class="task-item ${t.done?"done":""}"><input class="check" type="checkbox" data-task-check="${t.id}" ${t.done?"checked":""}><div class="task-main"><div class="task-name">${esc(t.title)}</div><div class="meta">${esc(t.course)} · ${t.minutes} 分钟 · 优先级 ${esc(t.priority)}</div></div><span class="tag">${t.done?"已完成":t.priority+"优先"}</span><button class="delete" data-task-delete="${t.id}" aria-label="删除任务">×</button></div>`;}
  function recordHTML(title,sub,note,delType,id){return `<div class="record"><div class="record-content"><div class="record-title">${esc(title)}</div><div class="meta">${esc(sub)}</div>${note?`<div class="record-note">${esc(note)}</div>`:""}</div><button class="delete" data-${delType}-delete="${id}" aria-label="删除记录">×</button></div>`;}
  function render(){
    const todays=data.tasks.filter(t=>t.date===today());
    $("statTotal").textContent=todays.length; $("statDone").textContent=todays.filter(t=>t.done).length;
    $("statHours").textContent=(todays.reduce((s,t)=>s+Number(t.minutes||0),0)/60).toFixed(1)+"h";
    $("statKnowledge").textContent=data.knowledge.length;
    $("dashboardTasks").className="task-list"+(todays.length?"":" empty");
    $("dashboardTasks").innerHTML=todays.length?todays.map(taskHTML).join(""):"今天还没有安排任务。添加一项小任务，开始行动吧。";
    $("taskList").className="task-list"+(data.tasks.length?"":" empty");
    $("taskList").innerHTML=data.tasks.length?[...data.tasks].sort((a,b)=>b.date.localeCompare(a.date)).map(t=>`<div><div class="meta">${dateText(t.date)}</div>${taskHTML(t)}</div>`).join(""):"还没有任务。";
    $("taskCount").textContent=`共 ${data.tasks.length} 项`;
    $("knowledgeList").className="simple-list"+(data.knowledge.length?"":" empty");
    $("knowledgeList").innerHTML=data.knowledge.length?[...data.knowledge].reverse().map(k=>recordHTML(k.title,`${k.course} · L${k.level} · ${dateText(k.date)}`,k.note,"knowledge",k.id)).join(""):"还没有知识点记录。";
    $("recentKnowledge").className="simple-list"+(data.knowledge.length?"":" empty");
    $("recentKnowledge").innerHTML=data.knowledge.length?[...data.knowledge].slice(-3).reverse().map(k=>`<div class="record"><div class="record-content"><div class="record-title">${esc(k.title)}</div><div class="meta">${esc(k.course)} · L${k.level}</div></div></div>`).join(""):"记录一个今天学会的知识点。";
    $("mistakeList").className="simple-list"+(data.mistakes.length?"":" empty");
    $("mistakeList").innerHTML=data.mistakes.length?[...data.mistakes].reverse().map(m=>recordHTML(m.title,`${m.course} · ${m.reason} · ${dateText(m.date)}`,m.note,"mistake",m.id)).join(""):"暂时没有记录。";
    $("reviewList").className="simple-list"+(data.reviews.length?"":" empty");
    $("reviewList").innerHTML=data.reviews.length?[...data.reviews].reverse().map(r=>recordHTML(dateText(r.date)+` · ${r.mood}`, "每日复盘",`完成：${r.done||"未填写"}\n收获/困难：${r.learned||"未填写"}\n明日一步：${r.next||"未填写"}`,"review",r.id)).join(""):"还没有复盘记录。";
  }
  $("taskForm").addEventListener("submit",e=>{e.preventDefault();data.tasks.push({id:crypto.randomUUID(),title:$("taskTitle").value.trim(),course:$("taskCourse").value,minutes:Number($("taskMinutes").value)||60,priority:$("taskPriority").value,date:today(),done:false});save();e.target.reset();$("taskMinutes").value=60;render();toast("任务已添加");});
  $("knowledgeForm").addEventListener("submit",e=>{e.preventDefault();data.knowledge.push({id:crypto.randomUUID(),title:$("knowledgeTitle").value.trim(),course:$("knowledgeCourse").value,note:$("knowledgeNote").value.trim(),level:$("knowledgeLevel").value,date:today()});save();e.target.reset();render();toast("知识点已保存");});
  $("mistakeForm").addEventListener("submit",e=>{e.preventDefault();data.mistakes.push({id:crypto.randomUUID(),title:$("mistakeTitle").value.trim(),course:$("mistakeCourse").value,reason:$("mistakeReason").value,note:$("mistakeNote").value.trim(),date:today()});save();e.target.reset();render();toast("薄弱点已记录");});
  $("reviewForm").addEventListener("submit",e=>{e.preventDefault();const r={id:crypto.randomUUID(),date:today(),mood:$("reviewMood").value,done:$("reviewDone").value.trim(),learned:$("reviewLearned").value.trim(),next:$("reviewNext").value.trim()};data.reviews=data.reviews.filter(x=>x.date!==today());data.reviews.push(r);save();render();toast("今日复盘已保存");});
  document.addEventListener("change",e=>{const id=e.target.dataset.taskCheck;if(id){const t=data.tasks.find(x=>x.id===id);if(t){t.done=e.target.checked;save();render();}}});
  document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;for(const type of ["task","knowledge","mistake","review"]){const id=b.dataset[type+"Delete"];if(id){const key=type==="task"?"tasks":type==="knowledge"?"knowledge":type==="mistake"?"mistakes":"reviews";data[key]=data[key].filter(x=>x.id!==id);save();render();toast("已删除");return;}}});
  $("exportBtn").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`study-os-backup-${today()}.json`;a.click();URL.revokeObjectURL(a.href);toast("备份文件已导出");});
  $("importFile").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const parsed=JSON.parse(await f.text());const incoming=parsed.data||parsed;if(!Array.isArray(incoming.tasks)||!Array.isArray(incoming.knowledge)||!Array.isArray(incoming.mistakes)||!Array.isArray(incoming.reviews))throw Error();if(!confirm("导入会替换当前设备中的全部学习数据，确定继续吗？"))return;data=incoming;save();render();toast("备份导入成功");}catch{alert("文件格式不正确，无法导入。");}finally{e.target.value="";}});
  render();
})();