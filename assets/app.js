
document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.mobile-menu'),side=document.querySelector('.sidebar');
 if(menu&&side)menu.addEventListener('click',()=>side.classList.toggle('open'));
 document.querySelectorAll('.toggle').forEach(t=>t.addEventListener('click',()=>t.classList.toggle('on')));
 document.querySelectorAll('[data-filter]').forEach(el=>el.addEventListener('input',()=>{
  const q=el.value.toLowerCase(),target=document.querySelector(el.dataset.filter);
  if(target)target.querySelectorAll('[data-searchable]').forEach(r=>r.style.display=r.innerText.toLowerCase().includes(q)?'':'none');
 }));
 document.querySelectorAll('[data-toast]').forEach(b=>b.addEventListener('click',()=>{
  let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}
  t.textContent=b.dataset.toast;Object.assign(t.style,{position:'fixed',bottom:'24px',right:'24px',background:'#173e2a',color:'#fff',padding:'13px 18px',borderRadius:'10px',zIndex:50});setTimeout(()=>t.remove(),2600);
 }));
 const up=document.querySelector('#imageUpload');if(up)up.addEventListener('change',()=>{document.querySelector('#uploadName').textContent=up.files[0]?.name||'No file selected'});
 if(window.Chart){Chart.defaults.font.family="'DM Sans',sans-serif";Chart.defaults.color='#87948b';
 document.querySelectorAll('canvas[data-chart]').forEach(c=>{let type=c.dataset.chart;
 if(type==='health')new Chart(c,{type:'line',data:{labels:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],datasets:[{label:'Health',data:[78,82,79,86,84,91,94],borderColor:'#2b8053',backgroundColor:'#dcefe1',fill:true,tension:.4},{label:'Risk',data:[22,19,24,18,21,14,12],borderColor:'#e6a13b',tension:.4}]},options:{maintainAspectRatio:false,responsive:true,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{min:0,max:100,grid:{color:'#edf1ed'}}}}});
 if(type==='doughnut')new Chart(c,{type:'doughnut',data:{labels:['Healthy','At risk','Affected'],datasets:[{data:[68,22,10],backgroundColor:['#3c8b5e','#efb34e','#df6c61'],borderWidth:0}]},options:{maintainAspectRatio:false,cutout:'72%',plugins:{legend:{position:'bottom',labels:{usePointStyle:true,boxWidth:7,padding:17}}}}});
 if(type==='bar')new Chart(c,{type:'bar',data:{labels:['Wheat','Rice','Maize','Cotton','Tomato','Chilli'],datasets:[{data:[42,36,28,31,23,18],backgroundColor:'#6aa77c',borderRadius:6}]},options:{maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{grid:{display:false}},y:{grid:{color:'#edf1ed'}}}}});
 });}
});
