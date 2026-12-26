const dialog =document.getElementById("dialogBox");
const saveBtn =document.querySelector(".save");
const cancelBtn =document.querySelector(".cancel");

const editBtn =document.getElementById("edit");
editBtn.addEventListener("click",()=>{
    dialog.showModal();
});
cancelBtn.addEventListener("click",()=>{
    dialog.close();
})