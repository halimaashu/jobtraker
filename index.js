let appointedList = [];
let rejecttedList = [];
let currentStatus = "all";

//select part
const allSections = document.getElementById("card-container");
const apointed = document.getElementById("apointed");
const rejected = document.getElementById("rejected");

//result parts cards gets
const allShows = document.getElementById("allShow");
const interviewShows = document.getElementById("interviewShow");
const rejectedShows = document.getElementById("rejectedShow");

// display the result in the header
function displayResult() {
  allShows.innerText = allSections.children.length;
  interviewShows.innerText = appointedList.length;
  rejectedShows.innerText = rejecttedList.length;
}
displayResult();
//changes buttons styles and toggle

// select buttons
const allBtn = document.getElementById("all-button");
const interviewBtn = document.getElementById("interview-button");
const rejectBtn = document.getElementById("reject-button");

function changeBtn(id) {
  currentStatus = id;

  const newBtn = document.getElementById(id);

  allBtn.classList.remove("bg-sky-500", "text-white");

  interviewBtn.classList.remove("bg-sky-500", "text-white");
  rejectBtn.classList.remove("bg-sky-500", "text-white");
  newBtn.classList.add("bg-sky-500", "text-white");
  if (id == "interview-button") {
    allSections.classList.add("hidden");
    apointed.classList.remove("hidden");
    rejected.classList.add("hidden");
    showApointed();
   
  } else if (id == "all-button") {
    allSections.classList.remove("hidden");
    apointed.classList.add("hidden");
    rejected.classList.add("hidden");
    
    
  } else {
    allSections.classList.add("hidden");
    apointed.classList.add("hidden");
    rejected.classList.remove("hidden");
    showRejected();
  }
}

//add event listener to buttons

allSections.addEventListener("click", (e) => {
  const target = e.target;
  if (target.classList.contains("apoint-btn")) {
    const parent = target.parentNode.parentNode;
    const jobName = parent.querySelector(".name").innerText;
    const jobType = parent.querySelector(".jobType").innerText;
    const salary = parent.querySelector(".salary").innerText;
    const des = parent.querySelector(".description").innerText;

    // set condition
    const condition = parent.querySelector(".condition");
    condition.innerText = "Apointed";

    // declare a new object to push apointed jobs lists
    const jobInfo = {
      jobName,
      jobType,
      salary,
      des,
    };

    rejecttedList = rejecttedList.filter(
      (job) => job.jobName !== jobInfo.jobName);
   
    const exist = appointedList.find((job) => job.jobName == jobInfo.jobName);
    if (!exist) {
      appointedList.push(jobInfo);
    }
   
  
     
    if (currentStatus == "interview-button") {
         
        showApointed();

    
      
    }

    displayResult();
  } 
  
  
  
  
else if (target.classList.contains("reject-btn")) {
    const parent = target.parentNode.parentNode;
    const jobName = parent.querySelector(".name").innerText;
    const jobType = parent.querySelector(".jobType").innerText;
    const salary = parent.querySelector(".salary").innerText;
    const des = parent.querySelector(".description").innerText;

    // set condition
    const condition = parent.querySelector(".condition");
    condition.innerText = "Rejected";

    // declare a new object to push rejected jobs lists
    const jobInfo = {
      jobName,
      jobType,
      salary,
      des,
    };
     appointedList = appointedList.filter(
      (job) => job.jobName !== jobInfo.jobName);
    const exist = rejecttedList.find((job) => job.jobName == jobInfo.jobName);
    if (!exist) {
      rejecttedList.push(jobInfo);
    }
   
    

    if (currentStatus == "reject-button") {
      
        showRejected();
    
      
    }

    displayResult();
  }
  else if(target.classList.contains("delete-btn")){
     const parent = target.parentNode.parentNode;
     parent.remove();
      showAll();
   
    displayResult();
    
    
  };
});
function showAll(){
    if(allSections.children.length==0){
        const faka=document.getElementById("all-empty");
        faka.classList.remove("hidden");
    }
}

//a function for show apointed jobs
function showApointed() {
       if(appointedList.length==0){
        let faka=document.getElementById("empty");
        faka.classList.remove("hidden")
        return;

    }
  apointed.innerHTML = "";
  for (let job of appointedList) {
    const div = document.createElement("div");
    div.className = "card text-gray-500 space-y-6 bg-base-100 p-5";
    div.innerHTML = `
    <h1 class="name font-bold text-black">${job.jobName}</h1>
            <p class="jobType">${job.jobType}</p>
            <p class="salary">  Los Angeles, CA • Part-time • ${job.salary}</p>
            <p class="condition base p-3 rounded-md bg-green-300 w-[123px]">Apointed</p>
            <p class="description text-gray-700">${job.des}</p>
           <div class="mt-4">
                <button class="apoint-btn btn btn-success btn-soft border border-green-500">INTERVIEW</button>
                <button class="reject-btn btn btn-error btn-soft border border-red-500">REJECT</button>
           </div>
    `;
    apointed.appendChild(div);
  }
}
function showRejected() {
     if(rejecttedList.length==0){
        let faka=document.getElementById("empty1");
        faka.classList.remove("hidden")
        return;

    }
  rejected.innerHTML = "";
  for (let job of rejecttedList) {
    const div = document.createElement("div");
    div.className = "card text-gray-500 space-y-6 bg-base-100 p-5";
    div.innerHTML = `
    <h1 class="name font-bold text-black">${job.jobName}</h1>
            <p class="jobType">${job.jobType}</p>
            <p class="salary">  Los Angeles, CA • Part-time • ${job.salary}</p>
            <p class="condition base p-3 rounded-md bg-red-300 w-[123px]">Rejected</p>
            <p class="description text-gray-700">${job.des}</p>
           <div class="mt-4">
                <button class="apoint-btn btn btn-success btn-soft border border-green-500">INTERVIEW</button>
                <button class="reject-btn btn btn-error btn-soft border border-red-500">REJECT</button>
           </div>
    `;
    rejected.appendChild(div);
  }
}

