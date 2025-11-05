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
  constructor(dni, nombre, apellido, edad, especialista, fecha, hora) {
    (this.dni = dni), (this.nombre = nombre), (this.apellido = apellido), (this.edad = edad), (this.especialista = especialista), (this.fecha = fecha), (this.hora = hora);
  }
}

const cargaTurnos = () => {
  return new Turno(entrada1.value, entrada2.value, entrada3.value, entrada4.value, entrada5.value, entrada6.value, entrada7.value);
};

const URL = "./db/data.json";

function cargarEspecialistas() {
  fetch(URL)
    .then((response) => response.json())
    .then((data) => {
      const selectEspecialista = document.getElementById("input5");
      selectEspecialista.innerHTML = `<option value="">Seleccionar especialista</option>`;
      data.especialistas.forEach((especialista) => {
        const option = document.createElement("option");
        option.value = especialista;
        option.textContent = especialista;
        selectEspecialista.appendChild(option);
      });
    })
    .catch((err) => console.error("Error al cargar especialistas:", err));
}

function cargarHorarios() {
  fetch(URL)
    .then((response) => response.json())
    .then((data) => {
      const selectHora = document.getElementById("input7");
      selectHora.innerHTML = `<option value="">Seleccionar hora</option>`;
      data.horarios.forEach((hora) => {
        const option = document.createElement("option");
        option.value = hora;
        option.textContent = hora;
        selectHora.appendChild(option);
      });
    })
    .catch((err) => console.error("Error al cargar horarios:", err));
}

cargarEspecialistas();
cargarHorarios();

function obtenerTurnos() {
  try {
    const turnosAlmacenados = localStorage.getItem("turnos");
    turnos = turnosAlmacenados ? JSON.parse(turnosAlmacenados) : [];
    renderTurnos();
  } catch (error) {
    Swal.fire({
      icon: "error",
      title: "No se pudo obtener los turnos.",
    });
    turnos = [];
  }
}
obtenerTurnos();

function renderTurnos() {
  agendarContainer.innerHTML = "";
  turnos.forEach((turno, index) => {
    const card = document.createElement("div");
    card.classList.add("card-turno");
    card.innerHTML = `
      <h3>DNI: ${turno.dni}</h3>
      <p>Nombre: ${turno.nombre} ${turno.apellido}</p>
      <p>Edad: ${turno.edad}</p>
      <p>Especialista: ${turno.especialista}</p>
      <p>Fecha: ${turno.fecha}</p>
      <p>Hora: ${turno.hora} hs</p>
      <button class="btn-modificar">Modificar</button>
      <button class="btn-eliminar">Eliminar</button>
    `;
    agendarContainer.appendChild(card);

    card.querySelector(".btn-eliminar").addEventListener("click", () => {
      Swal.fire({
        title: "¿Eliminar turno?",
        theme: "dark",
        text: `DNI: ${turno.dni} - ${turno.nombre} ${turno.apellido}`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Sí",
      }).then((result) => {
        if (result.isConfirmed) {
          turnos.splice(index, 1);
          localStorage.setItem("turnos", JSON.stringify(turnos));
          renderTurnos();
          Swal.fire({
            title: "El turno seleccionado ha sido eliminado",
            theme: "dark",
            icon: "success",
          });
        }
      });
    });

    card.querySelector(".btn-modificar").addEventListener("click", () => {
      fetch(URL)
        .then((response) => response.json())
        .then((data) => {
          const opcionesEsp = data.especialistas.map((esp) => `<option value="${esp}" ${turno.especialista === esp ? "selected" : ""}>${esp}</option>`).join("");

          const opcionesHora = data.horarios.map((hora) => `<option value="${hora}" ${turno.hora === hora ? "selected" : ""}>${hora}</option>`).join("");

          Swal.fire({
            title: "Modificar turno",
            theme: "dark",
            html: `
              <input id="swal-nombre" class="swal2-input" placeholder="Nombre" value="${turno.nombre}">
              <input id="swal-apellido" class="swal2-input" placeholder="Apellido" value="${turno.apellido}">
              <input id="swal-edad" class="swal2-input" placeholder="Edad" value="${turno.edad}">
              <select id="swal-especialista" class="swal2-input">
                <option value="">Seleccionar especialista</option>
                ${opcionesEsp}
              </select>
              <input id="swal-fecha" type="date" class="swal2-input" value="${turno.fecha}">
              <select id="swal-hora" class="swal2-input">
                <option value="">Seleccionar hora</option>
                ${opcionesHora}
              </select>
            `,
            confirmButtonText: "Guardar cambios",
            showCancelButton: true,
            preConfirm: () => {
              return {
                nombre: document.getElementById("swal-nombre").value,
                apellido: document.getElementById("swal-apellido").value,
                edad: document.getElementById("swal-edad").value,
                especialista: document.getElementById("swal-especialista").value,
                fecha: document.getElementById("swal-fecha").value,
                hora: document.getElementById("swal-hora").value,
              };
            },
          }).then((result) => {
            if (result.isConfirmed) {
              const datos = result.value;
              turnos[index] = { ...turno, ...datos };
              localStorage.setItem("turnos", JSON.stringify(turnos));
              renderTurnos();
              Swal.fire({
                title: "El turno ha sido modificado correctamente!",
                theme: "dark",
                icon: "success",
              });
            }
          });
        })
        .catch((err) => console.error("Error al cargar datos:", err));
    });
  });
}

renderTurnos();
