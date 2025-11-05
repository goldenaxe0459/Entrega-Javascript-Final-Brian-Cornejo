const soloNumeros = (valor) => /^\d+$/.test(valor);
const soloLetras = (valor) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor);

agendar.onclick = () => {
  const nuevoTurno = cargaTurnos();
  const existeDni = turnos.some((estaDni) => estaDni.dni === nuevoTurno.dni);
  const existeFecha = turnos.some((estaFecha) => estaFecha.fecha === nuevoTurno.fecha);
  const fechaSeleccionada = new Date(entrada6.value);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (fechaSeleccionada < hoy) {
    Swal.fire({
      icon: "error",
      theme: "dark",
      title: "Fecha inválida",
      text: "No puedes seleccionar una fecha pasada",
    });
    return;
  }

  if (!soloNumeros(nuevoTurno.dni) || !soloLetras(nuevoTurno.nombre) || !soloLetras(nuevoTurno.apellido) || !soloNumeros(nuevoTurno.edad) || !nuevoTurno.especialista || !nuevoTurno.fecha || !nuevoTurno.hora) {
    Swal.fire({
      title: "Turno no asignado",
      theme: "dark",
      text: "Por favor, completa los campos correctamente",
      icon: "info",
    });
    return;
  }

  if (existeDni || existeFecha) {
    Swal.fire({
      icon: "error",
      theme: "dark",
      title: "Error al asignar turno",
      text: "Por favor, corrobore que su dni y/o la fecha no haya sido utilizada",
    });
    return;
  }

  turnos.push(nuevoTurno);
  localStorage.setItem("turnos", JSON.stringify(turnos));
  renderTurnos();

  [entrada1, entrada2, entrada3, entrada4, entrada5, entrada6, entrada7].forEach((input) => (input.value = ""));

  const fechaParts = nuevoTurno.fecha.split("-");
  const fechaFormateada = `${fechaParts[2]}-${fechaParts[1]}-${fechaParts[0]}`;

  Swal.fire({
    title: "Turno asignado exitosamente!",
    theme: "dark",
    html: `
      <p><strong>DNI:</strong> ${nuevoTurno.dni}</p>
      <p><strong>Nombre:</strong> ${nuevoTurno.nombre} ${nuevoTurno.apellido}</p>
      <p><strong>Edad:</strong> ${nuevoTurno.edad}</p>
      <p><strong>Especialista:</strong> ${nuevoTurno.especialista}</p>
      <p><strong>Fecha:</strong> ${fechaFormateada}</p>
      <p><strong>Hora:</strong> ${nuevoTurno.hora}</p>
    `,
    icon: "success",
    confirmButtonText: "Aceptar",
  });
};
