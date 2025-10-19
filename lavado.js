// Script para recalcular el total del día automáticamente
document.addEventListener("DOMContentLoaded", () => {
  const filas = document.querySelectorAll("#tablaLavado tbody tr");
  let totalDia = 0;

  filas.forEach(fila => {
    const total = parseInt(fila.cells[6].textContent);
    totalDia += total;
  });

  document.getElementById("totalDia").textContent = totalDia;

  // Simula cambio de turno
  const turnos = document.querySelectorAll(".turno-btn");
  turnos.forEach(btn => {
    btn.addEventListener("click", () => {
      turnos.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
});
