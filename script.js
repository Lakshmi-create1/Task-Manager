const API="http://localhost:5000/api/tasks";

const token=localStorage.getItem("token");

async function loadTasks(){

const res=await fetch(API,{
headers:{Authorization:"Bearer "+token}
});

const data=await res.json();

const list=document.getElementById("taskList");

list.innerHTML="";

data.forEach(t=>{

list.innerHTML+=`

<li>

<b>${t.title}</b> - ${t.description}

<button onclick="deleteTask('${t._id}')">Delete</button>

</li>

`;

});

}

async function addTask(){

const title=document.getElementById("title").value;
const description=document.getElementById("description").value;

await fetch(API,{

method:"POST",

headers:{
"Content-Type":"application/json",
Authorization:"Bearer "+token
},

body:JSON.stringify({title,description})

});

loadTasks();

}

async function deleteTask(id){

await fetch(API+"/"+id,{

method:"DELETE",

headers:{Authorization:"Bearer "+token}

});

loadTasks();

}

loadTasks();