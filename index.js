let currentTab='all';
const tabActive=["bg-cyan-500","border-navy","rounded-md","p-4","text-white"];
const tabInActive=["bg-transparent","border-navy","text-slate-700","border-slate-200"];
const allContainer=document.getElementById("all-container");
const interviewContainer=document.getElementById("interview-container");
const rejectContainer=document.getElementById("reject-container");
const emptyContainer=document.getElementById("empty");


function switchTab(tab){
    
   const tabs=["all","interview","reject"];
   currentTab=tab;
   for(t of tabs){
   
    const tabName=document.getElementById("tab-"+t);
    if(t==tab){
        tabName.classList.remove(...tabInActive);
        tabName.classList.add(...tabActive)
    }else{
        tabName.classList.add(...tabInActive);
         tabName.classList.remove(...tabActive)
    }

   
   }
let pages=[allContainer,interviewContainer,rejectContainer];
for (const page of pages) {
    page.classList.add("hidden")
}
 emptyContainer.classList.add("hidden")

   if(tab==='all'){
    allContainer.classList.remove("hidden")
    if(allContainer.children.length==0){
        emptyContainer.classList.remove("hidden");
    }
   }
   else if(tab==='interview'){
    interviewContainer.classList.remove("hidden")
     if(interviewContainer.children.length==0){
        emptyContainer.classList.remove("hidden");
    }
   }
   else{
    rejectContainer.classList.remove("hidden")
     if(rejectContainer.children.length==0){
        emptyContainer.classList.remove("hidden");
    }
   }
   setSteat();
}
//get stat
const allStat=document.getElementById("all-stat");
const interviewStat=document.getElementById("interview-stat");
const rejectStat=document.getElementById("reject-stat");
const availabelStat=document.getElementById("availabel");




switchTab(currentTab);



const allJobs=document.getElementById("jobs-section");
allJobs.addEventListener("click",(e)=>{
    const target=e.target;
    const card=target.closest(".card")
    const parent=card.parentNode;
    console.log(parent)
    const status=document.querySelector(".condition");
   
    console.log(card)
    if(target.classList.contains("interview")){
        // console.log("interview clicked")
        interviewContainer.appendChild(card);
         status.innerText='Interviewed'
        
    }
    if(target.classList.contains("reject")){
        // console.log("reject clicked")
        rejectContainer.appendChild(card);
        status.innerText='Rejected'
        
    }
    if(target.classList.contains("delete")){
        // console.log("delete clicked")
        parent.removeChild(card);
        
    }
      setSteat()
})

function setSteat(){
//     allStat.innerText=allContainer.children.length;
//     interviewStat.innerText=interviewContainer.children.length;
//    rejectStat.innerText=rejectContainer.children.length;
//    console.log(rejectContainer.children.length)
   const count={
    all:allContainer.children.length,
    interview:interviewContainer.children.length,
    reject:rejectContainer.children.length
   };
   
   allStat.innerText=count.all;
   interviewStat.innerText=count.interview;
   rejectStat.innerText=count.reject;
   availabelStat.innerText=count[currentTab];
   if(count[currentTab]==0){
    emptyContainer.classList.remove("hidden")
   }else{
    emptyContainer.classList.add("hidden")
   }
}
setSteat()