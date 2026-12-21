let imageInput =document.getElementById("file");
let imagePreview =document.getElementById("imagePreview");

let selectedImages=[];
imageInput.addEventListener("change",()=>{
    selectedImages =Array.from(imageInput.files);

    displayImages();
});

function displayImages(){
    imagePreview.innerHTML="";
    selectedImages.forEach((file,index)=>{

        const container=document.createElement("div");
        container.classList.add("container");

        const img =document.createElement("img");
        img.src =URL.createObjectURL(file);

        const remove =document.createElement("button");
        remove.textContent="X";

        remove.classList.add("removeBtn");
        remove.type ="button";

        remove.addEventListener("click",()=>{
        selectedImages.splice(index,1);
        displayImages();
        });
        container.appendChild(img);
        container.appendChild(remove);

        imagePreview.appendChild(container);
    });
};
