const idsDePostres = ['52855', '52891', '52897', "52910", "52859", "52916"]; 


document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.querySelector('.wrap-servicios-section');

  contenedor.innerHTML = '';

  const fetchPostre = async (id) => {
    try {
      const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await response.json();
      return data.meals[0];
    } catch (error) {
      console.error(`Error al buscar el postre con ID ${id}:`, error);
    }
  };

  const crearTarjetaPostre = (postre) => {
    const link = document.createElement('a');
    link.href = `detalles.html?id=${postre.idMeal}`; 
    link.classList.add('item-servicios-section');

    link.innerHTML = `
      <img src="${postre.strMealThumb}" alt="Imagen de ${postre.strMeal}">
      <p>${postre.strMeal}</p>
    `;
    
    return link;
  };

  const mostrarPostres = async () => {
    for (const id of idsDePostres) {
      const postre = await fetchPostre(id);
      if (postre) {
        const tarjeta = crearTarjetaPostre(postre);
        contenedor.appendChild(tarjeta);
      }
    }
  };

  mostrarPostres();
});