import fs from 'fs';
const s=fs.readFileSync(new URL('../us/car-loan-calculator/index.html',import.meta.url),'utf8');
const js=s.match(/<script>\n\(function\(\)\{\n"use strict";[\s\S]*?\n<\/script>/)[0].replace(/<\/?script>/g,'');
const m={exports:{}};new Function('module',js)(m);
const {calc,amortize,salesTax}=m.exports;
let ok=0,n=0;const t=(d,c)=>{n++;if(c){ok++;console.log('OK',n,d)}else console.log('FAIL',n,d)};
const near=(a,b,e)=>Math.abs(a-b)<=e;
const base={price:30000,down:3000,trade:0,fees:0,apr:7.54,term:60,extra:0,state:'tx',local:0,custom:0,customTrade:false};
// CFPB worksheet: 15,800 / 3.5% / 48 -> 353.22, interest ~1,155
const c=amortize(15800,3.5,48,0);
t('CFPB example payment 353.22',c.payment===353.22);
t('CFPB example interest ~1,154.79',near(c.interest,1154.79,0.6)&&near(c.paid,16954.79,0.6));
t('schedule ends at 0 balance in 48 months',c.rows.length===48&&c.rows[47].bal===0);
// 0% APR
const z=amortize(12000,0,48,0);
t('0% APR: 250/month, zero interest',z.payment===250&&z.interest===0&&z.months===48);
// Texas example: loan 28,875
const r=calc(base);
t('TX: tax 1,875 and loan 28,875',r.tax===1875&&r.loan===28875);
t('TX payment 579.14',r.payment===579.14);
t('total cost = price + tax + fees + interest',near(r.totalCost,30000+1875+r.interest,0.01));
// 0 down
const d0=calc({...base,down:0});
t('0 down: loan 31,875',d0.loan===31875);
// extra payments
const e=calc({...base,extra:100});
t('extra 100: ends earlier (50 months) and saves interest',e.a.months===50&&e.saved>1000&&e.monthsSaved===10);
t('extra payments: balance ends at 0',e.a.rows[e.a.rows.length-1].bal===0);
// trade-in larger than price
const big=calc({...base,trade:40000,down:0});
t('trade-in > price: loan 0, no interest, tax on 0 in TX',big.loan===0&&big.interest===0&&big.tax===0&&big.a.months===0);
// state rules
t('VA ignores trade-in',salesTax('va',30000,8000,0,0,false)===1245);
t('TX deducts trade-in',salesTax('tx',30000,8000,0,0,false)===1375);
t('VA minimum $75',salesTax('va',1000,0,0,0,false)===75);
t('CA with district 1%',salesTax('ca',30000,0,1,0,false)===2475);
t('other state with trade-in tick',salesTax('other',30000,5000,0,5,true)===1250&&salesTax('other',30000,5000,0,5,false)===1500);
// own term table figures
const tt=[36,48,60,72,84].map(k=>amortize(30000,7.54,k,0));
t('30,000 @7.54%: payments 933.74/725.93/601.71/519.28/460.74',[933.74,725.93,601.71,519.28,460.74].every((v,i)=>near(tt[i].payment,v,0.005)));
t('longer term always costs more interest',tt.every((x,i)=>!i||x.interest>tt[i-1].interest));
// validation
t('invalid price rejected',!!calc({...base,price:0}).err);
t('negative APR rejected',!!calc({...base,apr:-1}).err);
t('fees financed raise loan',calc({...base,fees:500}).loan===29375);
t('over-price flag when fees+tax exceed down',calc({...base,down:0}).over===true&&calc(base).over===false);
console.log(ok+'/'+n);process.exit(ok===n?0:1);
