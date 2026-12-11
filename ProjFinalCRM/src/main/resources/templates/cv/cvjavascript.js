function agregarBloque(event, tipo) {
  // Evita que al pulsar "Añadir" se abra/cierre el desplegable por accidente
  event.preventDefault();
  event.stopPropagation();

  // Abre el desplegable automáticamente
  const details = event.currentTarget.closest('details');
  details.open = true;

  // Crea la caja del nuevo formulario
  const bloque = document.createElement('div');
  bloque.className = 'bloque-formulario';
  bloque.style.marginTop = '20px';

  if (tipo === 'exp') {
    bloque.innerHTML = `
      <label class="campo">Empresa</label>
      <input type="text">

      <label class="campo">Puesto</label>
      <input type="text">

      <label class="campo">Periodo de duración</label>
      <input type="date">

      <label class="campo">Más información del puesto</label>
      <textarea></textarea>

      <div class="botones">
        <button type="button" class="btn-cancelar" onclick="cancelarBloque(this)">Cancelar</button>
        <button type="button" class="btn-guardar" onclick="guardarBloque(this)">Guardar</button>
      </div>
    `;
    document.getElementById('contenedor-exp').appendChild(bloque);

  } else if (tipo === 'tit') {
    bloque.innerHTML = `
      <label class="campo">Centro</label>
      <input type="text">

      <label class="campo">Título</label>
      <input type="text">

      <label class="campo">Código Postal</label>
      <input type="number">

      <label class="campo">Fecha</label>
      <input type="date">

      <label class="campo">Más información de la titulación</label>
      <textarea></textarea>

      <input type="file" style="margin-bottom: 18px;">

      <div class="botones">
        <button type="button" class="btn-cancelar" onclick="cancelarBloque(this)">Cancelar</button>
        <button type="button" class="btn-guardar" onclick="guardarBloque(this)">Guardar</button>
      </div>
    `;
    document.getElementById('contenedor-tit').appendChild(bloque);

  } else if (tipo === 'apt') {
    bloque.innerHTML = `
      <label class="campo">Aptitud</label>
      <input type="text" placeholder="Ej. Trabajo en equipo, Java, Spring Boot...">

      <div class="botones">
        <button type="button" class="btn-cancelar" onclick="cancelarBloque(this)">Cancelar</button>
        <button type="button" class="btn-guardar" onclick="guardarBloque(this)">Guardar</button>
      </div>
    `;
    document.getElementById('contenedor-apt').appendChild(bloque);
  }
}

function cancelarBloque(boton) {
  const bloque = boton.closest('.bloque-formulario');
  const contenedor = bloque.parentElement;
  const details = bloque.closest('details');

  // Borra ese bloque
  bloque.remove();

  // Si ya no queda ningún bloque dentro, cierra el desplegable
  if (contenedor.children.length === 0) {
    details.open = false;
  }
}

function guardarBloque(boton) {
  const bloque = boton.closest('.bloque-formulario');
  const inputs = bloque.querySelectorAll('input, textarea');
  const yaGuardado = bloque.classList.contains('guardado');

  if (!yaGuardado) {
    inputs.forEach(campo => campo.disabled = true);
    bloque.classList.add('guardado');
    boton.textContent = 'Editar';
  } else {
    inputs.forEach(campo => campo.disabled = false);
    bloque.classList.remove('guardado');
    boton.textContent = 'Guardar';
  }
}