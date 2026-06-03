
        
function consumirApi() {

    var url = 'https://api.jikan.moe/v4/seasons/2011/fall?sfws'

    fetch(url)
        .then(respuesta => respuesta.json())

        .then(animes =>  poblarTabla(animes))}

        


function poblarTabla(animes){
    var tablaAnimes = document.getElementById("tablaAnimes");
    for (const anime of animes.data){

        var fila = tablaAnimes.insertRow(-1);
        var nombreIngles = fila.insertCell(0);
        var filaSynopsis = fila.insertCell(1);
        var filaYear = fila.insertCell(2);
        var filaEpisodios = fila.insertCell(3);

        nombreIngles.innerHTML = anime.title
        filaSynopsis.innerHTML = anime.synopsis
        filaYear.innerHTML = anime.year
        filaEpisodios.innerHTML = anime.episodes
       
    }
}






























function poblarAnimes(animes){
        var divPadre = document.getElementById('divPadre')
        for (const anime of animes) {

            var divHijo = crearElemento('div')
            var p  = crearElementoTexto('p', anime.name.common)
  
           





            adicionarElementoAContenedor(p, divHijo)
            adicionarElementoAContenedor(divHijo, divPadre)
    
        }
}

function mostrarDatosPais(anime){
var region = document.getElementById('region')
var subregion = document.getElementById('subregion')
var poblacion = document.getElementById('poblacion')


region.innerHTML = pais.region
subregion.innerHTML = pais.subregion
poblacion.innerHTML = pais.population
}

