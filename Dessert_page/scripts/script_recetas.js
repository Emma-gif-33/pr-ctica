document.addEventListener('DOMContentLoaded', () => {
    
    const numeroDePostres = 60;
    const galeria = document.querySelector('.galeria-postres');
    const apiUrl = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Dessert';

    async function fetchAllDesserts() {
        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            return data.meals;
        } catch (error) {
            console.error('Error al obtener los postres:', error);
        }
    }

    async function populateGallery() {
        let desserts = await fetchAllDesserts();

        if (desserts) {
            const limitedDesserts = desserts.slice(0, numeroDePostres);
            galeria.innerHTML = ''; 

            limitedDesserts.forEach(dessert => {
                const link = document.createElement('a');
                link.href = `detalles.html?id=${dessert.idMeal}`;
                link.classList.add('tarjeta-postre');

                link.innerHTML = `
                    <img src="${dessert.strMealThumb}" alt="${dessert.strMeal}">
                    <p>${dessert.strMeal}</p>
                `;
                
                galeria.appendChild(link);
            });
        }
    }
    
    populateGallery();
});