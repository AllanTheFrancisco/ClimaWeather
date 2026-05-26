# ☁️ Sistema de Consulta Climática

## 📖 Descrição
Um sistema web intuitivo e responsivo desenvolvido para consultar as condições climáticas de qualquer cidade em tempo real. A aplicação consome os dados da API do OpenWeatherMap e apresenta as informações de forma clara e visualmente agradável, incluindo dicas de bem-estar.

## ✨ Funcionalidades
* **Busca em Tempo Real:** Consulta de clima atualizado buscando pelo nome da cidade.
* **Informações Detalhadas:** Exibição precisa de dados como:
  * Temperatura (°C)
  * Descrição do Clima
  * Velocidade do Vento (m/s)
  * Umidade (%)
  * Nebulosidade (%)
* **Feedback de Carregamento:** Indicador visual de "Carregando..." para melhor experiência do usuário (UX) enquanto a API processa a requisição.
* **Tratamento de Erros:** Alertas amigáveis caso o campo de busca esteja vazio ou a cidade não seja encontrada.
* **Interface Responsiva:** Layout adaptável para dispositivos móveis e desktops, utilizando CSS Grid e Flexbox.

## 🚀 Tecnologias Utilizadas
* **HTML5:** Estruturação semântica.
* **CSS3:** Estilização com gradientes, layout em Grid/Flexbox e design em formato de cartões (Glassmorphism sutil).
* **JavaScript (Vanilla):** Manipulação do DOM e consumo de API via `fetch`.
* **APIs e Bibliotecas:**
  * [OpenWeatherMap API](https://openweathermap.org/api): Para os dados meteorológicos.
  * [Font Awesome](https://fontawesome.com/): Para a iconografia da interface.
  * [Google Fonts](https://fonts.google.com/): Tipografia 'Poppins'.
