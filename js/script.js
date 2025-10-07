function displaySkills(skill, years) {
  const container = document.getElementById("skills-container");

  const div = document.createElement("div");
  const img = document.createElement("img");
  const title = document.createElement("h3");
  const experience = document.createElement("p");

  img.src = `img/skills/${skill.toLowerCase()}.jpeg`;
  img.alt = `${skill}'s Logo`;
  img.height = 75;
  
  title.textContent = skill;
  experience.textContent = `${years} Year${years > 1 ? 's' : ''} Experience`;

  div.append(img, title, experience);

  container.appendChild(div);
}

function displayRecommendations(recommendation) {
  const container = document.getElementById("recommendations-container");

  const div = document.createElement("div");
  const acknowledgement = document.createElement("p");

  acknowledgement.style.fontStyle = "italic";

  acknowledgement.textContent = `"${recommendation}"`;

  div.append(acknowledgement);

  container.appendChild(div);
}

function addRecommendation(recommendation) {
  const stored = JSON.parse(localStorage.getItem("recommendations")) || [];
  stored.push(recommendation);
  localStorage.setItem("recommendations", JSON.stringify(stored));
}

fetch("data.json")
.then(response => response.json())
.then(data => {
  document.getElementById("name").textContent = data.name;
  document.getElementById("telephone").textContent = data.telephone;
  document.getElementById("email").href = `mailto:${data.email}`;
  document.getElementById("email").textContent = data.email;

  document.getElementsByClassName("description")[0].textContent = data.description;

  data.skills.map(([skill, years]) => {
    displaySkills(skill, years);
  });

  data.projects.map((projects) => {
    const container = document.getElementById("projects-container");

    const div = document.createElement("div");
    const header = document.createElement("h4");
    const information = document.createElement("p");

    if (projects.link) {
      const hyperlink = document.createElement("a");

      hyperlink.href = projects.link;
      hyperlink.textContent = projects.name;

      header.appendChild(hyperlink);
    } else {
      header.textContent = projects.name;
    }

    information.textContent = projects.description;

    div.append(header, information);

    container.appendChild(div);
  });

  data.recommendations = data.recommendations.concat(JSON.parse(localStorage.getItem("recommendations")) || []);

  data.recommendations.map((recommendation) => {
    displayRecommendations(recommendation);
  });

  const formContainer = document.getElementById("recommendations-form");

  const form = document.createElement("form");

  form.appendChild(document.createElement("br"));

  const name = document.createElement("textarea");
  const recommendation = document.createElement("textarea");

  const submit = document.createElement("input");

  form.method = "POST";
  form.target = "_blank";

  name.name = "name";
  name.rows = 4;
  name.cols = 50;

  recommendation.name = "recommendation";
  recommendation.rows = 4;
  recommendation.cols = 50;
  recommendation.placeholder = "Please write your recommendation here...";
  recommendation.required = true;

  submit.type = "submit";
  submit.value = "Submit";

  const nameLabel = document.createElement("label").textContent = "Name (Optional):";
  
  const labelRecommendation = document.createElement("label").textContent = "Recommendation:";

  form.append(
    nameLabel,
    document.createElement("br"),
    name,
    document.createElement("br"),
    labelRecommendation,
    document.createElement("br"),
    recommendation,
    document.createElement("br"),
    submit
  );

  formContainer.appendChild(form);

  form.addEventListener("submit", (event) => {
      event.preventDefault();

      const confirmation = confirm(`${name.value ? `${name.value}, are` : "Are"} you sure you want to submit this recommendation?`);

      if (confirmation) {
        addRecommendation(recommendation.value);

        location.reload();
      } else {
        alert("Your recommendation submission has been cancelled.");
      }
  });
})
.catch(error => console.error("Error:", error));