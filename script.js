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

// === CARRUSEL 3D DESLIZABLE DEL PORTAFOLIO ===
const tarjetasPortafolio = Array.from(document.querySelectorAll(".foto-portafolio"));
const contenedorCarrusel = document.querySelector(".carrusel-contenedor");
const btnPrev = document.querySelector(".carrusel-btn.prev");
const btnNext = document.querySelector(".carrusel-btn.next");
const contenedorPuntos = document.getElementById("carrusel-puntos");

if (tarjetasPortafolio.length > 0 && contenedorCarrusel) {
  let indiceActual = 0;
  const total = tarjetasPortafolio.length;

  // Crear los puntitos de navegación
  tarjetasPortafolio.forEach((_, idx) => {
    const punto = document.createElement("button");
    punto.type = "button";
    punto.classList.add("punto");
    punto.setAttribute("aria-label", `Ver foto ${idx + 1}`);
    punto.addEventListener("click", () => {
      indiceActual = idx;
      actualizarCarrusel();
    });
    contenedorPuntos.appendChild(punto);
  });

  const puntos = Array.from(document.querySelectorAll(".punto"));

  function actualizarCarrusel() {
    tarjetasPortafolio.forEach((tarjeta, idx) => {
      tarjeta.className = "foto-portafolio";

      // Distancia circular respecto a la foto activa
      let diff = (idx - indiceActual + total) % total;

      if (diff === 0) {
        tarjeta.classList.add("activa");
      } else if (diff === 1) {
        tarjeta.classList.add("derecha");
      } else if (diff === total - 1) {
        tarjeta.classList.add("izquierda");
      } else if (diff <= total / 2) {
        tarjeta.classList.add("atras-der");
      } else {
        tarjeta.classList.add("atras-izq");
      }
    });

    puntos.forEach((p, idx) => {
      p.classList.toggle("activo", idx === indiceActual);
    });
  }

  function siguienteFoto() {
    indiceActual = (indiceActual + 1) % total;
    actualizarCarrusel();
  }

  function anteriorFoto() {
    indiceActual = (indiceActual - 1 + total) % total;
    actualizarCarrusel();
  }

  // Botones de flecha
  if (btnNext) btnNext.addEventListener("click", siguienteFoto);
  if (btnPrev) btnPrev.addEventListener("click", anteriorFoto);

  // Permitir tocar la foto de la izquierda o derecha para traerla al frente
  tarjetasPortafolio.forEach((tarjeta) => {
    tarjeta.addEventListener("click", () => {
      if (tarjeta.classList.contains("derecha")) siguienteFoto();
      if (tarjeta.classList.contains("izquierda")) anteriorFoto();
    });
  });

  // Deslizamiento con dedo (Touch en celular) y arrastre (Mouse en PC)
  let inicioX = 0;
  let arrastrando = false;

  contenedorCarrusel.addEventListener("touchstart", (e) => {
    inicioX = e.touches[0].clientX;
  }, { passive: true });

  contenedorCarrusel.addEventListener("touchend", (e) => {
    const finX = e.changedTouches[0].clientX;
    const distancia = inicioX - finX;
    if (distancia > 40) siguienteFoto();
    else if (distancia < -40) anteriorFoto();
  });

  contenedorCarrusel.addEventListener("mousedown", (e) => {
    arrastrando = true;
    inicioX = e.clientX;
  });

  window.addEventListener("mouseup", (e) => {
    if (!arrastrando) return;
    arrastrando = false;
    const distancia = inicioX - e.clientX;
    if (distancia > 40) siguienteFoto();
    else if (distancia < -40) anteriorFoto();
  });

  // Iniciar en la primera foto
  actualizarCarrusel();
}