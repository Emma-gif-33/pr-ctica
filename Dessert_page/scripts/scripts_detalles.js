document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const recipeId = params.get('id');

    if (!recipeId) {
        document.getElementById('titulo-receta').textContent = 'Receta no encontrada.';
        return;
    }

    async function fetchRecipeDetails(id) {
        const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
        try {
            const response = await fetch(url);
            const data = await response.json();
            return data.meals[0]; 
        } catch (error) {
            console.error('Error al buscar la receta:', error);
        }
    }

    function displayRecipe(recipe) {
        document.getElementById('titulo-receta').textContent = recipe.strMeal;
        document.getElementById('imagen-receta').src = recipe.strMealThumb;
        document.getElementById('texto-instrucciones').textContent = recipe.strInstructions;

        const ingredientsList = document.getElementById('lista-ingredientes');
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];

           
            if (ingredient && ingredient.trim() !== '') {
                const listItem = document.createElement('li');
                listItem.textContent = `${measure} ${ingredient}`;
                ingredientsList.appendChild(listItem);
            }
        }
        
       
        if (recipe.strYoutube) {
            const videoContainer = document.getElementById('video-receta');
            const videoId = recipe.strYoutube.split('v=')[1]; 
            videoContainer.innerHTML = `
                <h2>Video Tutorial</h2>
                <iframe src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>
            `;
        }
    }

    
    async function init() {
        const recipe = await fetchRecipeDetails(recipeId);
        if (recipe) {
            displayRecipe(recipe);
        } else {
            document.getElementById('titulo-receta').textContent = 'No se pudo cargar la receta.';
        }
    }

    init(); 
});