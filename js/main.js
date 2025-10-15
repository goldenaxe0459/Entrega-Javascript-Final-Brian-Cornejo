let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

let entrada1 = document.getElementById("input1");

let entrada2 = document.getElementById("input2");

let entrada3 = document.getElementById("input3");

let entrada4 = document.getElementById("input4");

let entrada5 = document.getElementById("input5");

let entrada6 = document.getElementById("input6");

let entrada7 = document.getElementById("input7");

let agendar = document.getElementById("agendar-turno");

let eliminar = document.getElementById("eliminar-turnos");

let agendarContainer = document.getElementById("agendarContainer");




class Turno {
  constructor(dni, nombre, apellido, edad, mes, fecha, hora) {
    this.dni = dni, 
    this.nombre = nombre, 
    this.apellido = apellido, 
    this.edad = edad, 
    this.mes = mes, 
    this.fecha = fecha, 
    this.hora = hora;
  }
}

const cargaTurnos = () => {
  return new Turno(entrada1.value, entrada2.value, entrada3.value, entrada4.value, entrada5.value, entrada6.value, entrada7.value);
};

function renderTurnos() {
  agendarContainer.innerHTML = "";
  turnos.forEach((turno) => {
    const card = document.createElement("div");
    card.innerHTML = `
      <h3>DNI: ${turno.dni}</h3>
      <p>Nombre: ${turno.nombre} ${turno.apellido}</p>
      <p>Edad: ${turno.edad}</p>
      <p>Mes: ${turno.mes}</p>
      <p>Fecha: ${turno.fecha}</p>
      <p>Hora: ${turno.hora} hs</p>`;
    agendarContainer.appendChild(card);
  });
}

renderTurnos(turnos);

agendar.onclick = () => {
  const nuevoTurno = cargaTurnos();
  const existe = turnos.some(esta => esta.dni === nuevoTurno.dni);

  if (existe) {
    const card = document.createElement("div");
      card.innerHTML = `<h3>Ya existe un turno con ese DNI.</h3>`;
      agendarContainer.appendChild(card);
    return;
  }

  turnos.push(nuevoTurno);
  localStorage.setItem("turnos", JSON.stringify(turnos));
  renderTurnos();
};

eliminar.onclick = () => {
  localStorage.removeItem("turnos");
  turnos = [];
  renderTurnos();
};
