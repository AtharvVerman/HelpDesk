const form= document.getElementById("ticket_form");
const subject= document.getElementById("subject");
const category= document.getElementById("category");
const priority= document.getElementById("priority");
const description= document.getElementById("description");
const attachment = document.getElementById("attachment");


function validateSubject(){

    const value= subject.value.trim();
    const error= document.getElementById("subject_error")

    if(value === ""){
        error.innerText= "Subject is required.";
        return false;
    }

    if(value.length<5){
        error.innerText= "Subject must contain atleast 5 character.";
        return false;
    }

    if(value.length>100){
        error.innerText= "Subject must contain less than 100 character.";
        return false;
    }

    error.textContent = "";
    return true;
}


form.addEventListener("submit", function(event){
    event.preventDefault();

    const isSubjectValid = validateSubject();

    if (!isSubjectValid) {
        return;
    }
})



function validateDescription(){

    const value= description.value.trim();
    const error= document.getElementById("description_error")

    if(value === ""){
        error.innerText= "Description is required.";
        return false;
    }

    if(value.length<10){
        error.innerText= "Description must contain atleast 10 character.";
        return false;
    }

    if(value.length>100){
        error.innerText= "Description must contain less than 100 character.";
        return false;
    }

    error.textContent = "";
    return true;
}


form.addEventListener("submit", function(event){
    event.preventDefault();

    const isDescriptionValid = validateDescription();

    if (!isDescriptionValid) {
        return;
    }
})


function validateAttachment() {
    
    const file = attachment.files[0];
    const error = document.getElementById("attachment_error");
    
    // Attachment is optional
    if (!file) {
        error.innerText = "";
        return true;
    }
    
    // Allowed file formats
    const allowedTypes = ["image/jpeg", "image/png", "application/pdf"];
    
    if (!allowedTypes.includes(file.type)) {
        error.innerText = "Only JPG, PNG and PDF files are allowed.";
        return false;
    }
    
    // Maximum file size: 5 MB
    const maxSize = 5 * 1024 * 1024;
    
    if (file.size > maxSize) {
        error.innerText = "File size must not exceed 5 MB.";
        return false;
    }
    
    error.innerText = "";
    return true;
}

form.addEventListener("submit", function(event){
    event.preventDefault();

    const isAttachmentValid = validateAttachment();

    if (!isAttachmentValid) {
        return;
    }
})