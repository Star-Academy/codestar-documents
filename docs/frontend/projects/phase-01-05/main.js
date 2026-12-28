async function loadArticles() {
    try {
        const response = await fetch("./data.json");
        if (!response.ok) {
            throw new Error("Failed to load articles.json");
        }
        const articles = await response.json();
        console.log(articles);
        renderArticles(articles);
    }
    catch (error) {
        console.error("Error loading articles:", error);
    }
}
function renderArticles(articles) {
    const container = document.getElementById("articles-container");
    if (!container) {
        console.error("Container not found");
        return;
    }
    articles.forEach((article) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
      <h3>${article.title}</h3>
      <p>${article.description}</p>
      <img src="${article.imageUrl}" alt="${article.title}">
    `;
        container.appendChild(card);
    });
}
// اجرا بعد از لود شدن صفحه
document.addEventListener("DOMContentLoaded", loadArticles);
export {};
