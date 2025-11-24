let btnChange = document.querySelector("#submitBtn");

btnChange.addEventListener("click", generateProfile);

function generateProfile() {
    

    let name = document.querySelector("#nameInput").value;
    let age = document.querySelector("#ageInput").value;
    let color = document.querySelector("#colorInput").value;
    document.getElementById("output").innerHTML = "name"  + name + "age"  + age + "color"  + color; 
  

}
