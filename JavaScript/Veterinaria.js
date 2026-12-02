/*Lista*/
array = [];
/*Variables*/
let id = document.getElementById("iD");
let chiamare = document.getElementById("nombre");
let age = document.getElementById("edad");
let race = document.getElementById("raza");
/*Bótones*/
let show = document.getElementById("mostrar");
let save = document.getElementById("guardar");
let result = document.getElementById("resultados");
/*Inicio (del cursor)*/
id.focus();
function guardar(){
    /*Condicionales*/
    if(id.value === ""){
        alert("Complete el campo");
        id.style.background = "#f00";
        id.focus();
        return;
    }else if(id.value < 1){
        alert("No se amite números negativos o iguales a cero");
        id.style.background = "#f00";
        id.focus();
        /*Limpiar*/
        id.value = "";
        return;
    }
    if(chiamare.value === ""){
        alert("Complete el campo");
        chiamare.style.background = "#f00";
        chiamare.focus();
        return;
    }else if(/[0-9]/.test(chiamare.value)){
        alert("No se amite números");
        chiamare.style.background = "#f00";
        chiamare.focus();
        /*Limpiar*/
        chiamare.value = "";
        return;
    }
    if(race.value === ""){
        alert("Complete el campo");
        race.style.background = "#f00";
        race.focus();
        return;
    }else if(/[0-9]/.test(race.value)){
        alert("No se amite números");
        race.style.background = "#f00";
        /*Limpiar*/
        race.value = "";
        return;
    }
    if(age.value === ""){
        alert("Complete el campo");
        age.style.background = "#f00";
        age.focus();
        return;
    }else if(age.value < 1){
        alert("No se amite números negativos o iguales a cero");
        age.style.background = "#f00";
        age.focus();
        /*Limpiar*/
        age.value = "";
        return;
    }else{
        id.style.background = "#fff";
        chiamare.style.background = "#fff";
        race.style.background = "#fff";
        age.style.background = "#fff";
    }
    array.push({
        id: id.value,
        nombre: chiamare.value,
        edad: age.value,
        raza: race.value
    });
    if(array){
        alert("Se guardo correctamente");
        save.style.display = "none";
        show.style.display = "inline-block";
        return;
    }else{
        alert("No se almacenó");
    }
}
function mostrar(){
    result.style.color = "#fff";
    id.value = "";
    chiamare.value = "";
    age.value = "";
    race.value = "";
    id.focus();
        array.forEach(mascotas => {
        result.innerHTML += `
        <thead style="background: #48e;">
            <tr>
                <th colspan="2">Pacientes</th>
            </tr>
        </thead>
        <tbody style="background: #fff; color: #000;">
            <tr>
                <td style="border: 2px outset #000;">ID:</td>
                <td style="border: 2px outset #000;">${mascotas.id}</td>
            </tr>
            <tr>
                <td style="border: 2px outset #000;">Paciente:</td>
                <td style="border: 2px outset #000;">${mascotas.nombre}</td>
            </tr>
            <tr>
                <td style="border: 2px outset #000;">Raza:</td>
                <td style="border: 2px outset #000;">${mascotas.raza}</td>
            </tr>
            <tr>
                <td style="border: 2px outset #000;">Edad:</td>
                <td style="border: 2px outset #000;">${mascotas.edad}</td>
            </tr>
        </tbody>
        `
    });
    
}
function eliminarM(){
    result.innerHTML = "";
    id.value = "";
    chiamare.value = "";
    age.value = "";
    race.value = "";
    show.style.display = "none";
    save.style.display = "inline-block";
}