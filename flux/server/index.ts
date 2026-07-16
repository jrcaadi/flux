import express from'express';import cors from'cors';import type{FluxData,Scenario,Simulation}from'../src/types.js';
const data:FluxData={
 shipments:[
  {id:'FX-84921',origin:'Shenzhen',destination:'Rotterdam',mode:'ocean',status:'at-risk',progress:63,eta:'Jul 22',value:284000,co2:4.8,risk:72},
  {id:'FX-84918',origin:'Mumbai',destination:'Frankfurt',mode:'air',status:'on-time',progress:78,eta:'Jul 18',value:512000,co2:8.2,risk:18},
  {id:'FX-84897',origin:'Monterrey',destination:'Chicago',mode:'road',status:'delayed',progress:42,eta:'Jul 19',value:96000,co2:1.4,risk:89},
  {id:'FX-84882',origin:'Warsaw',destination:'Lyon',mode:'rail',status:'on-time',progress:86,eta:'Jul 17',value:178000,co2:.7,risk:12},
  {id:'FX-84864',origin:'Singapore',destination:'Los Angeles',mode:'ocean',status:'on-time',progress:34,eta:'Jul 29',value:426000,co2:5.6,risk:24}
 ],
 nodes:[
  {id:'n1',name:'Los Angeles',type:'port',x:12,y:42,capacity:78,state:'healthy'},{id:'n2',name:'Chicago',type:'warehouse',x:25,y:36,capacity:92,state:'congested'},{id:'n3',name:'Rotterdam',type:'port',x:51,y:27,capacity:96,state:'critical'},{id:'n4',name:'Frankfurt',type:'warehouse',x:55,y:34,capacity:73,state:'healthy'},{id:'n5',name:'Mumbai',type:'factory',x:70,y:51,capacity:61,state:'healthy'},{id:'n6',name:'Singapore',type:'port',x:82,y:66,capacity:85,state:'congested'},{id:'n7',name:'Shenzhen',type:'factory',x:85,y:43,capacity:68,state:'healthy'},{id:'n8',name:'Monterrey',type:'factory',x:17,y:55,capacity:58,state:'healthy'}
 ],
 alerts:[
  {id:'a1',level:'critical',title:'Port congestion threshold exceeded',detail:'Berth wait time increased to 41 hours',location:'Rotterdam, NL',age:'8m'},
  {id:'a2',level:'warning',title:'Severe weather along planned route',detail:'Tropical storm risk affecting vessel KAI 814',location:'South China Sea',age:'24m'},
  {id:'a3',level:'warning',title:'Customs processing anomaly',detail:'Clearance time 2.3× regional baseline',location:'Laredo, US',age:'41m'},
  {id:'a4',level:'info',title:'Capacity opportunity detected',detail:'Consolidation available on FRA → LYS lane',location:'Frankfurt, DE',age:'1h'}
 ],
 history:[{day:'10 Jul',onTime:93,cost:78},{day:'11 Jul',onTime:94,cost:73},{day:'12 Jul',onTime:91,cost:80},{day:'13 Jul',onTime:92,cost:82},{day:'14 Jul',onTime:89,cost:88},{day:'15 Jul',onTime:87,cost:93},{day:'16 Jul',onTime:88,cost:90}]
};
const simulate=(s:Scenario):Simulation=>{const pressure=s.portDelay*.22+s.demandChange*.14+s.weatherRisk*.18;return{onTime:Math.max(54,Math.round(94-pressure)),costDelta:Number((s.fuelChange*.48+s.portDelay*.19+s.demandChange*.12).toFixed(1)),co2Delta:Number((s.portDelay*.08+s.demandChange*.11-s.fuelChange*.02).toFixed(1)),revenueRisk:Math.round((pressure*11800+s.demandChange*3100)),recommendations:[{title:'Reroute 3 ocean shipments via Antwerp',impact:'Recover 2.4 days average lead time',saving:42800},{title:'Shift FX-84918 to available rail capacity',impact:'Reduce emissions by 38%',saving:12400},{title:'Pre-book alternate drayage capacity',impact:'Protect 6 high-value orders',saving:28600}]}};
const app=express();app.use(cors());app.use(express.json());app.get('/api/network',(_q,r)=>r.json(data));app.post('/api/simulate',(q,r)=>setTimeout(()=>r.json(simulate(q.body)),450));app.patch('/api/alerts/:id/resolve',(q,r)=>{data.alerts=data.alerts.filter(a=>a.id!==q.params.id);r.status(204).end()});app.listen(5103,()=>console.log('Flux API on http://localhost:5103'));
