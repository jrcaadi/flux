export interface Shipment{id:string;origin:string;destination:string;mode:'ocean'|'air'|'road'|'rail';status:'on-time'|'at-risk'|'delayed';progress:number;eta:string;value:number;co2:number;risk:number}
export interface NetworkNode{id:string;name:string;type:'port'|'warehouse'|'factory';x:number;y:number;capacity:number;state:'healthy'|'congested'|'critical'}
export interface Alert{id:string;level:'critical'|'warning'|'info';title:string;detail:string;location:string;age:string}
export interface FluxData{shipments:Shipment[];nodes:NetworkNode[];alerts:Alert[];history:{day:string,onTime:number,cost:number}[]}
export interface Scenario{portDelay:number;fuelChange:number;demandChange:number;weatherRisk:number}
export interface Simulation{onTime:number;costDelta:number;co2Delta:number;revenueRisk:number;recommendations:{title:string;impact:string;saving:number}[]}
