
function renderTable(seriesList:Serie[]) {
    const tbody = document.getElementById("series-body");
    const avgElement = document.getElementById("average-seasons");
    if (!tbody || !avgElement)
        return;
    tbody.innerHTML = "";
    seriesList.forEach((serie:Serie) => {
        const row = document.createElement("tr");
        row.style.cursor = "pointer";
        row.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#" class="text-primary serie-link">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>
    `;
        row.addEventListener("click", (e) => {
            e.preventDefault();
            showDetail(serie);
        });
        tbody.appendChild(row);
    });

    const totalSeasons = seriesList.reduce((sum:number, s:Serie) => sum + s.seasons, 0);
    const average = seriesList.length > 0 ? (totalSeasons / seriesList.length).toFixed(0) : "0";
    avgElement.textContent = `Seasons average: ${average}`;
}
function showDetail(serie:Serie) {
    const card = document.getElementById("serie-card");
    if (!card)
        return;
    card.innerHTML = `
    <div class="card" style="width: 100%;">
      <img class="card-img-top" src="${serie.image}" alt="${serie.name}" style="object-fit: cover; height: 200px;">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.url}" target="_blank" class="text-primary">${serie.url}</a>
      </div>
    </div>
  `;
}
document.addEventListener("DOMContentLoaded", () => {
    renderTable(series);
});