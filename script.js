const apiKey = "6a68a8509e374e11dbc74c619f0910ba";

document.getElementById("searchWeather").addEventListener("click", () => {
    const cityInput = document.getElementById("cityInput");
    const city = cityInput.value; 
    const weatherResult = document.getElementById("weatherResult");
    const loadingText = document.getElementById("loading");

    if (city === ""){
        alert("Por favor, insira o nome de uma cidade!");
        return;
    }

    weatherResult.classList.add("hidden");
    loadingText.classList.remove("hidden");
    
    // Limpa o campo de entrada
    cityInput.value = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=pt_br&appid=${apiKey}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Cidade não encontrada ou erro na API!");
            }
            return response.json();
        })
        .then(data => {
            loadingText.classList.add("hidden");
            weatherResult.classList.remove("hidden");

            // Estrutura HTML aprimorada com ícones e classes para o novo CSS
            weatherResult.innerHTML = `
                <div class="weather-header">
                    <h3>${data.name}, ${data.sys.country}</h3>
                </div>
                <div class="weather-details">
                    <div class="detail-item">
                        <i class="fas fa-thermometer-half"></i>
                        <div>
                            <span class="detail-label">Temperatura</span>
                            <span class="detail-value">${data.main.temp}°C</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-cloud"></i>
                        <div>
                            <span class="detail-label">Clima</span>
                            <span class="detail-value">${data.weather[0].description}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-wind"></i>
                        <div>
                            <span class="detail-label">Vento</span>
                            <span class="detail-value">${data.wind.speed} m/s</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-tint"></i>
                        <div>
                            <span class="detail-label">Umidade</span>
                            <span class="detail-value">${data.main.humidity}%</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-cloud-sun"></i>
                        <div>
                            <span class="detail-label">Nebulosidade</span>
                            <span class="detail-value">${data.clouds.all}%</span>
                        </div>
                    </div>
                </div>
            `;
        })
        .catch(error => {
            loadingText.classList.add("hidden");
            alert(error.message);
        });
});
