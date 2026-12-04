const str = "ankit";
const str1 = 'ankit kumar';
const str2 = `ankit kumar 
chaubey`;
console.log(str,str1,str2)
// /////////////////////
let na = "vikash";
let age = 22;

console.log(`my name is ${na} or age ${age}`);
console.log(na.length)
console.log(na[2])
na[3] = "baba ji bikash"
console.log(na)
// not convert original number
console.log(na.toUpperCase());
console.log(na.toLowerCase())
// //////////////////
let v = "sasaram bihar"
console.log(na.indexOf("r"))
console.log(v.lastIndexOf("bi"))
console.log(v.includes("bih"))
// ///////////////////sclicing///////////(start,end)
const b = "jai ram ji ki"
console.log(b.slice(1,6))
console.log(b.split(3))
// /////////////jon two string
var f = "mona";
var f1 = "sona";
console.log(f+f1);
console.log(f+" "+f1);
// ////// replace string (old,new)
console.log(f.replace("mo","mi"));
console.log(f.replaceAll("mona","mohan chand karamchand"));
// /////////////// trim remove extra part /////////////
const tr1 = "     ankir kumar";
console.log(tr1.length);
console.log(tr1.trim());
// ///////////////////
const ss = "ankit,bikash,alock,bajrangi,baliram,baba ji"
console.log(ss.split(","))