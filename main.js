let formModal = document.getElementById("formModal");
let textInput = document.getElementById("textInput");
let dateInput = document.getElementById("dateInput");
let descriptionInput = document.getElementById("descriptionInput");

formModal.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("clicked");
    formValidation();
});

let formValidation = () => {
    if(textInput.value.trim() === ''){
        msg.textContent = "El campo no puede estar vacío";
        console.log("Error");
    }else{
        msg.textContent = "";
        console.log("Success");
        acceptData();
    }
}