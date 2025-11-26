let btnChange = document.querySelector("#submitBtn");

btnChange.addEventListener("click", generateProfile);

function generateProfile() {
    

    let name = document.querySelector("#nameInput").value;
    let age = document.querySelector("#ageInput").value;
    let color = document.querySelector("#colorInput").value;
    getInfo();
    document.getElementById("output").innerHTML = "Name:  "  + name + "  Age:  "  + age + " Color:  "  + color + "  Favorite Pet:  "  + favPet + "  Hobbies:  "  + hobbies; 
  
}
let pet = document.querySelectorAll('input[type="radio"]');
let hobby = document.querySelectorAll('input[type="checkbox"]');

let favPet;
let hobbies = [];

function getInfo() {

    // Check for Pets
    for(let i = 0; i < pet.length; i++) {
        if (pet[i].checked) {
            favPet = pet[i].value;
        }
    }
    console.log(favPet);

    // check hobbies
    for(let i = 0; i < hobby.length; i++) {
        if (hobby[i].checked) {
            hobbies.push("" + hobby[i].value);
}
    }
    console.log(hobbies);
}