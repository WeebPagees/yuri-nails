// 1. NÚMERO DE WHATSAPP DE YURI NAILS
const TELEFONO_YURI = "50360716206";

// 2. REFERENCIAS A LOS ELEMENTOS DEL FORMULARIO
const formCita = document.getElementById("form-cita");
const selectServicio = document.getElementById("servicio");
const selectModalidad = document.getElementById("modalidad");
const campoFoto = document.getElementById("campo-foto");
const inputFoto = document.getElementById("foto-referencia");
const previewFoto = document.getElementById("preview-foto");
const campoDireccion = document.getElementById("campo-direccion");
const inputDireccion = document.getElementById("direccion-cliente");

// 3. MOSTRAR U OCULTAR CAMPOS CONDICIONALES (FOTO Y DIRECCIÓN)
function actualizarCampos() {
  // Mostrar campo de foto si elige "Diseño Personalizado"
  if (selectServicio.value.includes("Personalizado")) {
    if (campoFoto) campoFoto.style.display = "block";
  } else {
    if (campoFoto) campoFoto.style.display = "none";
  }

  // Mostrar campo de dirección si elige "A domicilio"
  if (selectModalidad.value === "A domicilio") {
    if (campoDireccion) {
      campoDireccion.style.display = "flex";
      inputDireccion.required = true;
    }
  } else {
    if (campoDireccion) {
      campoDireccion.style.display = "none";
      inputDireccion.required = false;
    }
  }
}

selectServicio.addEventListener("change", actualizarCampos);
selectModalidad.addEventListener("change", actualizarCampos);

// 4. VISTA PREVIA DE LA IMAGEN DE REFERENCIA SUBIDA
if (inputFoto) {
  inputFoto.addEventListener("change", function () {
    const archivo = this.files[0];
    if (archivo) {
      const lector = new FileReader();
      lector.onload = function (e) {
        previewFoto.src = e.target.result;
        previewFoto.style.display = "block";
      };
      lector.readAsDataURL(archivo);
    } else {
      previewFoto.style.display = "none";
    }
  });
}

// 5. CONECTAR BOTONES "ELEGIR DISEÑO" DE LAS TARJETAS
const botonesElegir = document.querySelectorAll(".btn-elegir");
botonesElegir.forEach((boton) => {
  boton.addEventListener("click", () => {
    const servicioTarjeta = boton.getAttribute("data-servicio");

    if (servicioTarjeta) {
      // Busca la opción que coincida con el data-servicio del botón
      selectServicio.value = servicioTarjeta;
    }

    actualizarCampos();
    document.getElementById("citas").scrollIntoView({ behavior: "smooth" });
  });
});

// 6. ENVIAR CITA ARMADA A WHATSAPP (SIN PRECIOS)
formCita.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const servicio = selectServicio.value;
  const modalidad = selectModalidad.value;
  const direccion = inputDireccion ? inputDireccion.value.trim() : "";
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;

  if (hora < "07:00" || hora > "18:00") {
    alert("Por favor elige una hora dentro de nuestro horario de atención (7:00 AM a 6:00 PM).");
    return;
  }

  let mensaje = `¡Hola Yuri Nails! Me gustaría agendar una cita:\n\n`;
  mensaje += `👤 *Nombre:* ${nombre}\n`;
  mensaje += `💅 *Diseño:* ${servicio}\n`;
  mensaje += `📍 *Modalidad:* ${modalidad}\n`;

  if (modalidad === "A domicilio") {
    mensaje += `🏠 *Dirección:* ${direccion}\n`;
  }

  mensaje += `📅 *Fecha:* ${fecha}\n`;
  mensaje += `🕒 *Hora:* ${hora}\n`;

  if (servicio.includes("Personalizado")) {
    mensaje += `\n📸 *(Te adjunto mi foto de referencia a continuación)*`;
  }

  const urlWhatsApp = `https://wa.me/${TELEFONO_YURI}?text=${encodeURIComponent(mensaje)}`;
  window.open(urlWhatsApp, "_blank");
});