let a=[];
let b=[];
const form=document.getElementById("ball");
form.addEventListener("submit",function dd(e){
e.preventDefault();
let value=document.getElementById("akash").value;
a.push(value);
let ask=document.getElementById("sanjana").value;
b.push(ask);
let result=(a.length+b.length)*45/10;
let bb=document.getElementById("kaka");
bb.textContent=`Result : ${result}%`;
})