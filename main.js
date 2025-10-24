
document.body.style.margin = "0";
document.body.style.fontFamily = "Poppins, sans-serif";
document.body.style.background = "#e38be6"; 
document.body.style.minHeight = "100vh";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.alignItems = "center";

const title = document.createElement("h1");
title.textContent = "projects";
title.style.color = "#0651d2ff";
title.style.fontSize = "2rem";
title.style.textTransform = "capitalize";
title.style.margin = "50px 0";
document.body.appendChild(title);

const container = document.createElement("div");
container.style.display = "grid";
container.style.gridTemplateColumns = "repeat(6, 1fr)"; 
container.style.gridTemplateRows = "repeat(3, auto)";   
container.style.gap = "35px";
container.style.width = "90%";
container.style.maxWidth = "1200px";
container.style.paddingBottom = "40px";
document.body.appendChild(container);

for (let i = 1; i <= 18; i++) {
  const card = document.createElement("div");
  card.style.background = "white";
  card.style.borderRadius = "10px";
  card.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.2)";
  card.style.display = "flex";
  card.style.flexDirection = "column";
  card.style.alignItems = "center";
  card.style.justifyContent = "center";
  card.style.padding = "20px";
  card.style.transition = "transform 0.3s, box-shadow 0.3s";
  card.style.cursor = "pointer";

  card.addEventListener("mouseover", () => {
    card.style.transform = "translateY(-5px)";
    card.style.boxShadow = "0 12px 25px rgba(0, 0, 0, 0.3)";
  });
  card.addEventListener("mouseout", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.2)";
  });

  const projectTitle = document.createElement("h2");
  projectTitle.textContent = `project ${i}`;
  projectTitle.style.color = "#5f02d7ff";
  projectTitle.style.margin = "0";
  projectTitle.style.fontSize = "1.3rem";

  const author = document.createElement("p");
  author.textContent = "youssef";
  author.style.color = "#5800cbff";
  author.style.marginTop = "8px";
  author.style.fontWeight = "500";

  card.appendChild(projectTitle);
  card.appendChild(author);
  container.appendChild(card);
}
