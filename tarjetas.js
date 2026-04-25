


function crearTarjetas() {
    let divTarjetas = document.getElementById("divTarjetas");
    let desde = parseInt(document.getElementById("txtDesde").value);
    let hasta = parseInt(document.getElementById("txtHasta").value);
    let salto = parseInt(document.getElementById("txtSalto").value);

    let contenido = "";


    for (let i = 1; i <= hasta; i++) {
        if (i >= desde && i <= hasta && (i - desde) % salto === 0) {
            contenido += "<div class='item1'>" + i + "</div>";
        } else {
            contenido += "<div class='item'>" + i + "</div>";
        }
    }

    divTarjetas.innerHTML = contenido;
}
