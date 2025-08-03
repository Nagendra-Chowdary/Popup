let obj={1:"Open Modal",0:"X"};
let stat=1;
let clck=(stat,obj)=>{
    let modalBox=document.getElementsByClassName("modalBox")[0];
    document.querySelector("#buttn").textContent=`${obj[(stat)?0:1]}`;
    modalBox.classList.toggle("popupDisp");
    console.log(stat);
    document.body.classList.toggle("gry");
  stat=!stat;
  return stat;
 

}
document.querySelector("#buttn").addEventListener("click",()=>{
    console.log("f");
    
    stat=clck(stat,obj)})
document.querySelector(".modalBox").addEventListener("click",()=>{
    console.log("done");
    })
// document.body.addEventListener("click",()=>{
//    stat=clck(stat,obj)});