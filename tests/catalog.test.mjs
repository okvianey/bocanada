import test from "node:test";
import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {products, categories, makeItem} from "../data/products.js";
import {shippingEstimate,validDate,orderMessage} from "../data/order.js";
test("all 25 products have unique IDs, valid variants and bounded local photo crops",()=>{
 assert.equal(products.length,25);
 assert.equal(new Set(products.map(p=>p.id)).size,25);
 for(const p of products){
  assert.ok(categories.some(c=>c.id===p.category));
  assert.ok(p.variants.every(v=>v.price>0));
  assert.ok(existsSync("public"+p.image.src));
  let {x,y,w,h,width,height}=p.image;
  assert.ok(x>=0 && y>=0 && x+w<=width && y+h<=height);
 }
});
test("variants, flavors and extras remain distinct and correct",()=>{
 const p=products.find(p=>p.id==="caja-surtida");
 assert.equal(makeItem(p,"12","",true).price,105);
 assert.notEqual(makeItem(p,"12","",true).id,makeItem(p,"12").id);
 const edam=products.find(p=>p.id==="galletas-edam");
 assert.notEqual(makeItem(edam,"10","Cajeta").id,makeItem(edam,"10","Crema de avellanas").id);
 assert.equal(makeItem(edam,"10","Inventado"),null);
 const cake=products.find(p=>p.id==="cheesecake-frutos");
 assert.equal(makeItem(cake,"grande").price,730);
 assert.equal(makeItem(cake,"chico").price,380);
});
test("shipping never silently treats an unselected zone as free",()=>{
 assert.equal(shippingEstimate("pickup","", ""),0);
 assert.equal(shippingEstimate("coatza","Centro",""),20);
 assert.equal(shippingEstimate("coatza","otra",""),null);
 assert.equal(shippingEstimate("outside","","10"),125);
 assert.equal(shippingEstimate("outside","",""),null);
 assert.equal(shippingEstimate("outside","","-3"),null);
});
test("date validation and message: confirmed estimates, variants and unknown shipping",()=>{
 const now=new Date("2026-12-30T12:00:00").getTime();
 assert.equal(validDate("2026-12-31T11:59",24,now),false);
 assert.equal(validDate("2026-12-31T12:00",24,now),true);
 assert.equal(validDate("",24,now),false);
 const p=products.find(p=>p.id==="crookie-biscoff");
 const msg=orderMessage({cart:[{...makeItem(p,"pieza"),qty:2}],method:"coatza",zone:"otra",km:"",requestedDate:"",notes:"Sin envoltura",shipping:null});
 assert.match(msg,/Biscoff/);
 assert.match(msg,/\$190 MXN \+ envío/);
 assert.match(msg,/\$95 MXN \(por confirmar\)/);
 assert.match(msg,/Sin envoltura/);
});
