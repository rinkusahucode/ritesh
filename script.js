fetch("skills.json")
  .then((response) => response.json())
  .then((data) => {
    let skillsContainer = document.getElementById("skills-container");
    data.skills.forEach((skill) => {
      let skillDiv = document.createElement("div");
      skillDiv.className = "skill"; 
      skillDiv.innerHTML = `
        <img src="${skill.img}" alt="${skill.Name}" class="skill-img"/>
        <p class="skill-name">${skill.Name}</p>
      `;
      skillsContainer.appendChild(skillDiv);
    });
  })
  .catch((error) => console.error("Error loading skills:", error));  
  
// JavaScript for toggling sidebar
document.getElementById("menu-icon").addEventListener("click", function() {
  document.querySelector(".sidebar").style.display = "block";
});
document.getElementById("close-icon").addEventListener("click", function() {
  document.querySelector(".sidebar").style.display = "none";
});

