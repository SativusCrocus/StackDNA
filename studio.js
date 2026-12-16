const $=s=>document.querySelector(s), fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:3}), symbol=()=>$('#currency').value==='GBP'?'£':'$', cash=n=>(n<0?'−':'')+symbol()+Math.abs(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const fields=[['Monthly page views',10000,10000000,10000,1500000,''],['Data per page view',0.1,10,.1,3,' MB'],['Page size reduction',0,100,1,40,'%'],['Rate per GB',0,.3,.001,.085,' USD']]
const sliders=fields.map(([title,min,max,step,value,unit],i)=>{
 const label=document.createElement('label'),input=document.createElement('input')
 Object.assign(input,{type:'range',min,max,step,value,id:'s'+i})
 label.htmlFor=input.id
 label.textContent=title
 label.append(document.createElement('output'))
 $('#inputs').append(label,input)
 input.oninput=render
 return input
})
const rates={USD:0.085,GBP:0.07}
let csv,active='USD'
const budgets={USD:'250',GBP:'250'}
$('#budget').oninput=render
function render(){
 const code=$('#currency').value
 if(code!==active){$('#budget').value=budgets[code];active=code}
 budgets[code]=$('#budget').value
 $('#unit').textContent=symbol()
 $('#code').textContent=code
 fields[3][5]=' '+code
 rates[code]=+sliders[3].value
 const [views,mb,pct,rate]=sliders.map((s,i)=>{
 s.style.setProperty('--fill',100*(s.value-s.min)/(s.max-s.min)+'%')
 s.previousSibling.lastChild.value=fmt(+s.value)+fields[i][5]
 return +s.value
 })
 const months=+$('#period').value,gb=views*mb/1000*months,cost=gb*rate,saved=cost*pct/100
 $('#amount').textContent=cash(saved)
 $('#caption').textContent=fmt(gb*pct/100)+' GB less transfer  ·  '+pct+'% reduction'
 $('#before').textContent=cash(cost)
 $('#after').textContent=cash(cost-saved)
 $('#newbar').style.width=(100-pct)+'%'
 $('#math').textContent=fmt(views)+' views × '+mb+' MB ÷ 1,000 × '+months+' mo = '+fmt(gb)+' GB → '+fmt(gb)+' GB × '+symbol()+rate+' × '+pct+'% = '+cash(saved)
 const valid=$('#budget').validity.valid && $('#budget').value!==''
 const project=+$('#budget').value,monthly=saved/months,net=monthly*12-project
 const time=project===0?0:monthly>0?project/monthly:Infinity
 $('#net').textContent=valid?cash(net):'—'
 $('#time').textContent=!valid?'Check cost':time===0?'Immediate':!isFinite(time)?'No payback':time<.1?'< 0.1 months':fmt(+time.toFixed(1))+' months'
 $('#save').disabled=!valid
 csv='monthly_views,MB_per_view,reduction_percent,USD_per_GB,months,current_USD,revised_USD,saved_USD,project_USD,year_one_net_USD\n'.replaceAll('USD',code)+[views,mb,pct,rate,months,cost,cost-saved,saved,project,net].map(n=>Number(n.toPrecision(13))).join(',')
}
$('#currency').onchange=()=>{
 sliders[3].value=rates[$('#currency').value]
 render()
}
$('#period').onchange=render
$('#reset').onclick=()=>{$('#budget').value='250';sliders.forEach((s,i)=>s.value=fields[i][4]);sliders[3].value=$('#currency').value==='GBP'?.07:.085;$('#period').value=1;render()}
$('#save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
 a.download='stackdna-'+$('#currency').value+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
$('#watch').onclick=()=>{$('dialog').showModal();$('video').play()}
$('#closeTour').onclick=()=>$('dialog').close()
$('dialog').onclose=()=>$('video').pause()
render()
const c=$('canvas'),ctx=c.getContext('2d')
c.width=900;c.height=450
for(let i=0;i<115;i++){
 const x=2+i*7.8,t=i*.082,r=Math.min(1,i/18,(115-i)/16),y=238-35*Math.cos(t*.7)
 ctx.strokeStyle='rgba(38,65,57,'+r*.28+')'
 ctx.beginPath();ctx.moveTo(x,y-130*Math.sin(t));ctx.lineTo(x,y+130*Math.sin(t));ctx.stroke()
 for(let j=-1;j<=1;j+=2){
 ctx.beginPath();ctx.fillStyle=j===1?'#fd5924':'#1d4036'
 ctx.arc(x,y+j*130*Math.sin(t),r*(5+3*j*Math.cos(t)),0,7);ctx.fill()
 }
}

