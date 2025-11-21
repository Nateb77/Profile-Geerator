let btnChange = document.querySelector("#submitBtn");

btnChange.addEventListener("click", generateProfile);

function generateProfile() {
    const formContainer = document.querySelector("#formContainer");
    
    if (formContainer.classList.contains("hidden")) {
        formContainer.classList.remove("hidden");
        return;
    }
    
    const profileHTML = `
    <label>Name:</label>
    <input type="text" id="nameInput"><br><br>

    <label>Age:</label>
    <input type="number" id="ageInput"><br><br>

    <label>Favorite Color:</label>
    <select id="colorInput">
      <option>Red</option>
      <option>Blue</option>
      <option>Green</option>
      <option>Purple</option>
    </select><br><br>

    <label>Favorite Pet:</label><br>
    <input type="radio" name="pet" value="Dog">Dog<br>
    <input type="radio" name="pet" value="Cat">Cat<br>
    <input type="radio" name="pet" value="Fish">Fish<br><br>

    <label>Hobbies:</label><br>
    <input type="checkbox" class="hobby" value="Reading">Reading<br>
    <input type="checkbox" class="hobby" value="Gaming">Gaming<br>
    <input type="checkbox" class="hobby" value="Sports">Sports<br><br>
    `;
    
    formContainer.insertAdjacentHTML("beforeend", profileHTML);
}
