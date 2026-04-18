const addForm = document.getElementById("addForm");
const editForm = document.getElementById("editForm");

if(document.getElementById("table")){
 fetch("/students").then(r=>r.json()).then(data=>{
  table.innerHTML += data.map(s=>`
   <tr>
    <td>${s.rollNo}</td>
    <td>${s.studentName}</td>
    <td>${s.branch}</td>
    <td>${s.year}</td>
    <td>${s.cgpa}</td>
    <td>
     <a href="edit.html?id=${s._id}">Edit</a>
     <button onclick="del('${s._id}')">Delete</button>
    </td>
   </tr>`).join("");
 });
}

function del(id){
 fetch("/students/"+id,{method:"DELETE"}).then(()=>location.reload());
}

if(addForm){
 addForm.onsubmit=e=>{
  e.preventDefault();
  fetch("/students",{method:"POST",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({
    rollNo:rollNo.value,
    studentName:studentName.value,
    branch:branch.value,
    year:year.value,
    cgpa:cgpa.value
   })
  }).then(()=>location.href="/");
 };
}

if(editForm){
 const id=new URLSearchParams(location.search).get("id");
 fetch("/students/"+id).then(r=>r.json()).then(s=>{
  rollNo.value=s.rollNo;
  studentName.value=s.studentName;
  branch.value=s.branch;
  year.value=s.year;
  cgpa.value=s.cgpa;
 });
 editForm.onsubmit=e=>{
  e.preventDefault();
  fetch("/students/"+id,{method:"PUT",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({
    rollNo:rollNo.value,
    studentName:studentName.value,
    branch:branch.value,
    year:year.value,
    cgpa:cgpa.value
   })
  }).then(()=>location.href="/");
 };
}
