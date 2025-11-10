class Estudiante {
    constructor(nombre, curso ,nota1, nota2,nota3,){
        this.nombre = nombre
        this.curso = curso
        this.nota1 = nota1
        this.nota2 = nota2
        this.nota3=nota3
        
    }
    getNombre(){
        return this.nombre
    }

    getCurso(){
        return this.curso
    }
    getPromedio(){
        var promedio = (this.nota1 + this.nota2 + this.nota3) / 3
        return promedio
    }

    getEstudiantes(){
        return this.Listaestudiantes
    }

    getMejorNota(){
        if (this.nota1>this.nota2 && this.nota1>this.nota3){
            return this.nota1
        }else if  (this.nota2>this.nota1 && this.nota2>this.nota3){
            return this.nota2
        }else{
            return this.nota3
        }
    }

    getPeorNota(){
        if (this.nota1<this.nota2 && this.nota1<this.nota3){
            return this.nota1
        }else if  (this.nota2<this.nota1 && this.nota2<this.nota3){
            return this.nota2
        }else{
            return this.nota3
        }
    }


    
}

class Escuela{
    constructor(){
        this.Listaestudiantes = []
    }
    agregarEstudiante(estudiante){
        this.Listaestudiantes.push(estudiante)
    }

    getEstudiantePorCurso(curso){
        var lista = []
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            if (estudiante.getCurso() == curso){
                lista.push(estudiante)
            }
        }

        return lista
    }

    getEstudiantePorPromedio(promedio){
        var lista = []
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            if (estudiante.getPromedio() >= promedio){
                lista.push(estudiante)
            }
        }

        return lista
            
    }
    getEstudiantePorNombre(nombre){
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            if (estudiante.getNombre() == nombre){
                return estudiante
            }
        }

        return "No se encuentra"
            
    }
    getPeorNota(){
        var peorEstu = this.Listaestudiantes[0]
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            if (estudiante.getPeorNota() < peorEstu.getPeorNota()){
                peorEstu= estudiante
            }

        }
        return peorEstu

    }


    getMejorNota(){
        var mejorEstu = this.Listaestudiantes[0]
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            if (estudiante.getMejorNota() > mejorEstu.getMejorNota()){
                mejorEstu= estudiante
            }
        }
        return mejorEstu
    }
    

    getPromedioGeneral(){
        var suma = 0
        for (var i = 0; i< this.Listaestudiantes.length; i ++){
            var estudiante = this.Listaestudiantes[i]
            suma += estudiante.getPromedio()
        }
        var promedioGeneral = suma/this.Listaestudiantes.length
        return promedioGeneral


    }

}

var escuela = new Escuela()

function crear(){
    document.getElementById("crear").style.display="block"
    document.getElementById("listar").style.display="none"
    document.getElementById("buscar").style.display="none"
}
function listar(){
    document.getElementById("crear").style.display="none"
    document.getElementById("listar").style.display="block"
    document.getElementById("buscar").style.display="none"

    document.getElementById("mTodo").style.display="none"
    document.getElementById("mPromedio").style.display="none"
    document.getElementById("mCurso").style.display="none"
    }

function buscar(){
    document.getElementById("crear").style.display="none"
    document.getElementById("listar").style.display="none"
    document.getElementById("buscar").style.display="block"
}


function Enviar(){
    var nombre=document.getElementById("nombre").value;
    var curso=document.getElementById("curso").value;
    var nota1=parseInt (document.getElementById("nota1").value);
    var nota2=parseInt (document.getElementById("nota2").value);
    var nota3=parseInt (document.getElementById("nota3").value);

    var estudiante = new Estudiante(nombre,curso,nota1,nota2,nota3)
    escuela.agregarEstudiante(estudiante)

    alert("Estudiante agregado")

}

function curso(){
    document.getElementById("mTodo").style.display="none"
    document.getElementById("mPromedio").style.display="none"
    document.getElementById("mCurso").style.display="block"
}
function mostrarCurso(){
    var estudiantes= escuela.getEstudiantePorCurso(document.getElementById("curso2").value)
    if (estudiantes.length >0){
        document.getElementById("mmCurso").innerHTML= ""
        for (var i=0 ; i < estudiantes.length; i++){
            var estudiante= estudiantes[i]
            document.getElementById("mmCurso").innerHTML += estudiante.getNombre()+" - Curso: " + estudiante.getCurso()+" - Promedio: "+ estudiante.getPromedio()+"<br>"
        } 
        } 

    }

    function todo() {
        document.getElementById("mTodo").style.display = "block"
        document.getElementById("mCurso").style.display = "none"
        document.getElementById("mPromedio").style.display = "none"
    
        var lista = escuela.Listaestudiantes
        var contenedor = document.getElementById("mTodo")
        contenedor.innerHTML = ""
    
        if (lista.length == 0) {
            contenedor.innerHTML = "<p>No hay estudiantes cargados.</p>"
        } else {
            for (var i = 0; i < lista.length; i++) {
                var e = lista[i]
                contenedor.innerHTML += `
                    <p><strong>${e.getNombre()}</strong> - Curso: ${e.getCurso()} - Promedio: ${e.getPromedio().toFixed(2)}</p>
                `
            }
        }
    }
    
    
function promedio() {
    document.getElementById("mTodo").style.display = "none"
    document.getElementById("mCurso").style.display = "none"
    document.getElementById("mPromedio").style.display = "block"
    
    document.getElementById("mPromedio").innerHTML = `
        <form>
            <label>Promedio mínimo:</label>
            <input type="number" id="promedioMin" step="0.01">
            <button type="button" onclick="mostrarPromedio()">Buscar</button>
        </form>
        <div id="mmPromedio"></div>
        `
    }
    
function mostrarPromedio() {
        var promedioMin = parseFloat(document.getElementById("promedioMin").value)
        var lista = escuela.getEstudiantePorPromedio(promedioMin)
        var contenedor = document.getElementById("mmPromedio")
    
        contenedor.innerHTML = ""
    
        if (lista.length == 0) {
            contenedor.innerHTML = "<p>No hay estudiantes con ese promedio o superior.</p>"
        } else {
            for (var i = 0; i < lista.length; i++) {
                var e = lista[i]
                contenedor.innerHTML += `
                    <p><strong>${e.getNombre()}</strong> - Curso: ${e.getCurso()} - Promedio: ${e.getPromedio().toFixed(2)}</p>
                `
            }
        }
 }

    
 function mejorPromedio() {
    document.getElementById("mMejorPromedio").style.display = "block"
    document.getElementById("mBuscarNombre").style.display = "none"
    document.getElementById("mGeneral").style.display = "none"

    var lista = escuela.Listaestudiantes
    if (lista.length == 0) {
        document.getElementById("mMejorPromedio").innerHTML = "<p>No hay estudiantes cargados.</p>"
        return
    }

    var mejor = lista[0]
    for (var i = 1; i < lista.length; i++) {
        if (lista[i].getPromedio() > mejor.getPromedio()) {
            mejor = lista[i]
        }
    }

    document.getElementById("mMejorPromedio").innerHTML = `
        <p><strong>Estudiante con mejor promedio:</strong><br>
        ${mejor.getNombre()} - Curso: ${mejor.getCurso()} - Promedio: ${mejor.getPromedio().toFixed(2)}</p>
    `
}

function buscarNombre() {
    document.getElementById("mMejorPromedio").style.display = "none"
    document.getElementById("mBuscarNombre").style.display = "block"
    document.getElementById("mGeneral").style.display = "none"

    document.getElementById("mBuscarNombre").innerHTML = `
        <form>
            <label>Nombre del estudiante:</label>
            <input type="text" id="nombreBuscar">
            <button type="button" onclick="mostrarNombre()">Buscar</button>
        </form>
        <div id="mmNombre"></div>
    `
}

function mostrarNombre() {
    var nombre = document.getElementById("nombreBuscar").value
    var est = escuela.getEstudiantePorNombre(nombre)
    var contenedor = document.getElementById("mmNombre")

    if (typeof est === "string") {
        contenedor.innerHTML = "<p>Estudiante no encontrado</p>"
    } else {
        contenedor.innerHTML = `
            <p><strong>${est.getNombre()}</strong><br>
            Curso: ${est.getCurso()}<br>
            Promedio: ${est.getPromedio().toFixed(2)}<br>
            Mejor nota: ${est.getMejorNota()}<br>
            Peor nota: ${est.getPeorNota()}</p>
        `
    }
}

function infoGeneral() {
    document.getElementById("mMejorPromedio").style.display = "none"
    document.getElementById("mBuscarNombre").style.display = "none"
    document.getElementById("mGeneral").style.display = "block"

    var lista = escuela.Listaestudiantes
    if (lista.length == 0) {
        document.getElementById("mGeneral").innerHTML = "<p>No hay estudiantes cargados.</p>"
        return
    }

    var promedioGeneral = escuela.getPromedioGeneral()
    var mejorNota = escuela.getMejorNota()
    var peorNota = escuela.getPeorNota()

   

    document.getElementById("mGeneral").innerHTML = `
        <p><strong>Información general:</strong></p>
        <p>Promedio general: ${promedioGeneral.toFixed(2)}</p>
        <p>Mejor promedio de la escuela: ${mejorNota.getNombre()} promedio: ${mejorNota.getPromedio()}</p>
        <p>Peor promedio de la escuela: ${peorNota.getNombre()} promedio: ${peorNota.getPromedio()}</p>
        <p>Cantidad de estudiantes: ${lista.length}</p>
    `
}

