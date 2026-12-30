// case.js · CALC Fall ROOT / NC / SYNC · Slave, keine eigenen Werte
export const muSharp={nc:{state:"NC-GANZ",meta:"META_1x"}};
export const parties=[1,2,3,4].map(id=>({id,name:"P"+id,op:null}));
const kopie=x=>x===null||typeof x!=="object"?x:(globalThis.structuredClone?structuredClone(x):JSON.parse(JSON.stringify(x)));
export const CASE={
 ROOT:{mode:"RAW",achsen:"keine",link:"Root",trigger:"ROOT.trigger"},
 NC:{mode:"NC",achsen:"12/4/v",link:"Flow",trigger:"NC.trigger"},
 SYNC:{mode:"SYNC",achsen:"19",link:"SyncPoint",trigger:"SYNC.trigger"}
};
export function CALC(input,fall="UNKNOWN"){
 const c=CASE[fall]||null,nc=muSharp.nc;
 parties.forEach(p=>p.op={from:kopie(input),ncState:nc.state,meta:nc.meta,fall:c?fall:"UNKNOWN"});
 return{nc:kopie(nc),fall:c?fall:"UNKNOWN",mode:c?c.mode:"UNKNOWN",achsen:c?c.achsen:"UNKNOWN",link:c?c.link:"UNKNOWN",state:c?"WEITER":"UNKNOWN",parties:parties.map(p=>({id:p.id,name:p.name,op:kopie(p.op)}))};
}
export default CALC;
