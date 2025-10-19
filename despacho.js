// Script para calcular el total del día automáticamente
document.addEventListener("DOMContentLoaded", () => {
  const filas = document.querySelectorAll("#tablaDespacho tbody tr");
  let totalDia = 0;

  filas.forEach(fila => {
    const total = parseInt(fila.cells[4].textContent);
    totalDia += total;
  });

  document.getElementById("totalDia").textContent = totalDia;

  // Cambiar turno visualmente
  const turnos = document.querySelectorAll(".turno-btn");
  turnos.forEach(btn => {
    btn.addEventListener("click", () => {
      turnos.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});
