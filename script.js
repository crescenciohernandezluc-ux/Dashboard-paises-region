async function loadDashboard() {
  try {
    console.log("Iniciando carga de dashboard...");

    // Simulación de usuarios
    document.getElementById("users").textContent = 1250;

    const url = "https://restcountries.com/v3.1/all?fields=region,name";

    console.log("Consultando API:", url);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Respuesta HTTP inválida: " + response.status);
    }

    const data = await response.json();

    console.log("Datos recibidos:", data.length);

    document.getElementById("countries").textContent = data.length;

    // Contar regiones
    const regionCount = {};

    data.forEach(country => {
      const region = country.region || "Other";
      regionCount[region] = (regionCount[region] || 0) + 1;
    });

    document.getElementById("regions").textContent =
      Object.keys(regionCount).length;

    console.log("Regiones procesadas:", regionCount);

    // Chart.js
    const ctx = document.getElementById("regionsChart").getContext("2d");

    new Chart(ctx, {
      type: "bar",
      data: {
        labels: Object.keys(regionCount),
        datasets: [{
          label: "Países por región",
          data: Object.values(regionCount)
        }]
      }
    });

  } catch (error) {
    console.error("❌ Error cargando dashboard:", error);
    alert("Error cargando datos de la API. Revisa consola (F12).");
  }
}

loadDashboard();