document.addEventListener('DOMContentLoaded', () => {
    let unidadSeleccionada = '';

    const radios = document.querySelectorAll('input[name="induccion"]');
    const drogas = document.querySelectorAll('.droga');

    // Actualizamos la unidad cuando cambia la inducción
    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                unidadSeleccionada = radio.value === 'Endovenosa' ? 'ml' : '%';
                actualizarUnidades();
            }
        });
    });

    // Registramos eventos para cada droga
    drogas.forEach(droga => {
        const checkbox = droga.querySelector('.med-check');
        const labelUnidad = droga.querySelector('.med-unidad');

        if (checkbox) {
            checkbox.addEventListener('change', actualizarUnidades);
        }
    });

    function actualizarUnidades() {
        drogas.forEach(droga => {
            const checkbox = droga.querySelector('.med-check');
            const labelUnidad = droga.querySelector('.med-unidad');

            if (checkbox && labelUnidad) {
                labelUnidad.textContent = (checkbox.checked && unidadSeleccionada) ? unidadSeleccionada : '';
            }
        });
    }
});

/*  CRONOMETRO*/
let cronometroInterval;
let segundos = 0;

function actualizarDisplay() {
    const horas = String(Math.floor(segundos / 3600)).padStart(2, '0');
    const minutos = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
    const seg = String(segundos % 60).padStart(2, '0');

    const display = document.getElementById('cronometro-display');
    if (display) {
        display.textContent = `${horas}:${minutos}:${seg}`;
    }
}

function obtenerTiempoFormateado(segundos) {
    const horas = String(Math.floor(segundos / 3600)).padStart(2, '0');
    const minutos = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
    const seg = String(segundos % 60).padStart(2, '0');
    return `${horas}:${minutos}:${seg}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const iniciarBtn = document.getElementById('iniciar-cronometro');
    const registrarBtn = document.getElementById('registrar-induccion');
    const tiempoInduccion = document.getElementById('tiempo-induccion');

    if (iniciarBtn) {
        iniciarBtn.addEventListener('click', () => {
            if (!cronometroInterval) {
                cronometroInterval = setInterval(() => {
                    segundos++;
                    actualizarDisplay();
                }, 1000);
            }
        });
    }

    if (registrarBtn && tiempoInduccion) {
        registrarBtn.addEventListener('click', () => {
            const tiempoActual = obtenerTiempoFormateado(segundos);
            tiempoInduccion.textContent = `Induccion a los: ${tiempoActual}`;
        });
    }
});

/* funcionesfin de anestesia y detener cronometro */
document.getElementById('registrar-fin').addEventListener('click', () => {
    const tiempoFin = obtenerTiempoFormateado(segundos || 0);
    document.getElementById('fin-anestesia').textContent = tiempoFin;
});

document.getElementById('registrar-despertar').addEventListener('click', () => {
    const tiempoDespertar = obtenerTiempoFormateado(segundos || 0);
    document.getElementById('despertar-animal').textContent = tiempoDespertar;

    if (typeof cronometroInterval !== 'undefined' && cronometroInterval) {
        clearInterval(cronometroInterval);
        cronometroInterval = null;
    }
});

/* MANTENIMIENTO */

function obtenerTiempoFormateado(segundos) {
    const h = String(Math.floor(segundos / 3600)).padStart(2, '0');
    const m = String(Math.floor((segundos % 3600) / 60)).padStart(2, '0');
    const s = String(segundos % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

document.addEventListener('DOMContentLoaded', () => {
    const registrarBtn = document.getElementById('registrar-mantenimiento');
    const tablaBody = document.querySelector('#tabla-mantenimiento tbody');

    registrarBtn.addEventListener('click', () => {
        const drogaDivs = document.querySelectorAll('.droga');
        const tiempo = typeof segundos === 'number' ? obtenerTiempoFormateado(segundos) : '00:00:00';
        const unidadSeleccionada = document.querySelector('input[name="via_mantenimiento"]:checked')?.value || 'ml';
        let registros = 0;

        drogaDivs.forEach(div => {
            const check = div.querySelector('.med-check');
            const cantidadInput = div.querySelector('.med-cantidad');
            const unidadLabel = div.querySelector('.med-unidad');

            let nombre = '';
            const nombreLabel = div.querySelector('label');
            const nombreInput = div.querySelector('.med-nombre');

            if (nombreInput && nombreInput.value.trim() !== '') {
                nombre = nombreInput.value.trim();
            } else if (nombreLabel) {
                nombre = nombreLabel.textContent.trim();
            }

            const cantidad = cantidadInput?.value.trim();
            if (unidadLabel) unidadLabel.textContent = unidadSeleccionada;

            if (check.checked && cantidad !== '' && nombre !== '') {
                const fila = document.createElement('tr');
                fila.innerHTML = `
          <td>${nombre}</td>
          <td>${cantidad}</td>
          <td>${unidadSeleccionada}</td>
          <td>${unidadSeleccionada === 'ml' ? 'Endovenosa' : 'Inhalatoria'}</td>
          <td>${tiempo}</td>
        `;
                tablaBody.appendChild(fila);
                registros++;
            }
        });

        if (registros === 0) {
            alert('No se registró ninguna droga. Completá y tildá al menos un fármaco.');
        } else {
            document.querySelectorAll('.med-check').forEach(c => (c.checked = false));
            document.querySelectorAll('.med-cantidad').forEach(i => (i.value = ''));
            document.querySelectorAll('.med-nombre').forEach(i => (i.value = ''));
            document.querySelectorAll('.med-unidad').forEach(l => (l.textContent = ''));
        }
    });
});

/* descargar formulario*/
/* Lugar y fecha */
function obtenerDatosLugarYFecha() {
    const ciudadSelect = document.getElementById('ciudad');
    const ciudadOtra = document.getElementById('ciudad-otra');
    const veterinariaSelect = document.getElementById('veterinaria');
    const veterinariaOtra = document.getElementById('veterinaria-otra');
    const fechaHora = document.getElementById('fecha-hora');

    const ciudadElegida = ciudadSelect?.value === "Otra" ? ciudadOtra?.value.trim() : ciudadSelect?.value;
    const veterinariaElegida = veterinariaSelect?.value === "Otra" ? veterinariaOtra?.value.trim() : veterinariaSelect?.value;

    return [
        ["Ciudad", ciudadElegida || ""],
        ["Veterinaria", veterinariaElegida || ""],
        ["Fecha y hora", fechaHora?.value || ""]
    ];
}

/* Datos del propietario*/
function obtenerDatosPropietario() {
    const nombre = document.getElementById('propietario-nombre')?.value.trim() || "";
    const dni = document.getElementById('propietario-dni')?.value.trim() || "";
    const telefono = document.getElementById('propietario-telefono')?.value.trim() || "";
    const direccion = document.getElementById('propietario-direccion')?.value.trim() || "";

    return [
        ["Nombre del propietario", nombre],
        ["DNI", dni],
        ["Teléfono", telefono],
        ["Dirección", direccion]
    ];
}

/* Datos del paciente */
function obtenerDatosPaciente() {
    const nombre = document.getElementById('paciente-nombre')?.value.trim() || "";

    // Especie
    const especieSeleccionada = document.querySelector('input[name="especie"]:checked')?.value || "";
    const especieOtra = document.getElementById('especie-otra-texto')?.value.trim() || "";
    const especieFinal = especieSeleccionada === "Otra" ? especieOtra : especieSeleccionada;

    // Edad
    const edad = document.getElementById('paciente-edad')?.value.trim() || "";

    // Raza
    const razaSelect = document.getElementById('paciente-raza')?.value || "";
    const razaOtra = document.getElementById('raza-otra-texto')?.value.trim() || "";
    const razaFinal = razaSelect === "Otra" ? razaOtra : razaSelect;

    // Patologías previas
    const patologias = document.getElementById('patologias-previas')?.value.trim() || "";

    return [
        ["Nombre del paciente", nombre],
        ["Especie", especieFinal],
        ["Edad (años)", edad],
        ["Raza", razaFinal],
        ["Patologías previas", patologias]
    ];
}

/* Examen clinico */
function obtenerDatosExamenPreq() {
    const getNormalOtra = (normalId, otroId, unidad = "") => {
        const esNormal = document.getElementById(normalId)?.checked;
        const valorOtro = document.getElementById(otroId)?.value.trim();
        return esNormal
            ? "Normal"
            : valorOtro !== "" ? `${valorOtro}${unidad}` : "";
    };

    return [
        ["Temperatura", getNormalOtra("temperatura_normal", "temperatura_otro", "°C")],
        ["Frecuencia cardíaca", getNormalOtra("fc_normal", "fc_otro", " lpm")],
        ["Frecuencia respiratoria", getNormalOtra("fr_normal", "fr_otro", " rpm")],
        ["Mucosa", getNormalOtra("mucosa_normal", "mucosa_otro")],
        ["Tiempo de llenado capilar", getNormalOtra("tlc_normal", "tlc_otro", " seg")],
        ["Hidratación", getNormalOtra("hidratacion_normal", "hidratacion_otro")],
        ["Auscultación cardíaca/pulmonar", getNormalOtra("auscultacion_normal", "auscultacion_otro")],
        ["Evaluación general", getNormalOtra("evaluacion_normal", "evaluacion_otro")]
    ];
}

/* Estudios Complementarios */
function obtenerEstudiosComplementarios() {
    const estudios = [
        { label: "Hemograma", selector: "input[type='checkbox']" },
        { label: "Bioquímica", selector: "input[type='checkbox']" },
        { label: "Radiografía", selector: "input[type='checkbox']" },
        { label: "Ecografía", selector: "input[type='checkbox']" },
        { label: "ECG", selector: "input[type='checkbox']" }
    ];

    const listaEstudios = Array.from(document.querySelectorAll("legend.Encabezado + ul li"));

    const resultados = estudios.map((estudio, idx) => {
        const li = listaEstudios[idx];
        const checkbox = li.querySelector("input[type='checkbox']");
        const valor = checkbox?.checked ? "Solicitado" : "Sin estudio";
        return [estudio.label, valor];
    });

    // Otros
    const otrosInput = listaEstudios[5]?.querySelector("input[type='text']");
    const otrosValor = otrosInput?.value.trim() || "";

    resultados.push(["Otros estudios", otrosValor]);

    return resultados;
}

/* Riesgo anestesico */
function obtenerRiesgoAnestesico() {
    const radios = document.querySelectorAll("input[name='riesgo']");
    const opciones = [
        "ASA I (saludable)",
        "ASA II (leve)",
        "ASA III (moderada)",
        "ASA IV (severa)",
        "ASA V (crítica)"
    ];

    let riesgoSeleccionado = "";
    radios.forEach((radio, i) => {
        if (radio.checked) {
            riesgoSeleccionado = opciones[i];
        }
    });

    return [["Riesgo anestésico", riesgoSeleccionado]];
}

/* Pre Anestesia */
function obtenerDatosPreAnestesia() {
    const datos = [];

    // 🔹 Vía de administración
    const viaRadio = document.querySelector('input[name="via_preanes"]:checked');
    const viaSeleccionada = viaRadio ? viaRadio.value : "";
    datos.push(["Pre anestesia =>Vía ad.", viaSeleccionada]);

    // 🔹 Lista de drogas predefinidas
    const drogas = [
        "adrenalina", "atropina", "butorfanol", "dexametasona",
        "dexmedetomidina", "diazepam", "dipirona", "flumazenil",
        "isofluorano", "ketamina", "lidocaina", "midazolam",
        "propofol", "xilacina", "yohinbina"
    ];

    drogas.forEach(nombre => {
        const check = document.getElementById(`${nombre}-check`);
        const cantidad = document.getElementById(`${nombre}-cantidad`);
        const nombreCapitalizado = nombre.charAt(0).toUpperCase() + nombre.slice(1);

        if (check?.checked && cantidad?.value.trim() !== "") {
            datos.push([`Preanestesia: ${nombreCapitalizado}`, `${cantidad.value.trim()} ml`]);
        }
    });

    // 🔹 Droga personalizada ("Otra...")
    const otraNombre = document.getElementById("otra-nombre")?.value.trim();
    const otraCantidad = document.getElementById("otra-cantidad")?.value.trim();

    if (otraNombre !== "" && otraCantidad !== "") {
        datos.push([`Preanestesia: ${otraNombre}`, `${otraCantidad} ml`]);
    }

    return datos;

   
}

/* Induccion Anestesica */
function obtenerDatosInduccion() {
    const datos = [];

    // Vía de administración
    const viaSeleccionada = document.querySelector("input[name='induccion']:checked")?.value || "";
    datos.push(["Vía de inducción", viaSeleccionada]);

    // Drogas tildadas
    const drogaDivs = document.querySelectorAll(".drogai");
    drogaDivs.forEach(div => {
        const check = div.querySelector(".med-checki");
        const nombreLabel = div.querySelector("label");
        const nombreInput = div.querySelector(".med-nombrei");
        const cantidadInput = div.querySelector(".med-cantidadi");

        let nombre = "";
        if (nombreInput) {
            nombre = nombreInput.value.trim();
        } else if (nombreLabel) {
            nombre = nombreLabel.textContent.trim();
        }

        const cantidad = cantidadInput?.value.trim();

        if (check?.checked && nombre !== "" && cantidad !== "") {
            datos.push([`Inducción: ${nombre}`, `${cantidad} ml`]);
        }
    });

    // Tiempo registrado (si ya fue mostrado)
    const tiempoTexto = document.getElementById("tiempo-induccion")?.textContent.trim();
    if (tiempoTexto !== "") {
        datos.push(["Tiempo desde inicio (inducción)", tiempoTexto]);
    }

    return datos;
}

/* Mantenimiento de Anestesia */
function obtenerDatosMantenimiento() {
    const datos = [];

    // Vía de administración
    const viaSeleccionada = document.querySelector('input[name="via_mantenimiento"]:checked')?.value;
    const viaTexto = viaSeleccionada === "%" ? "Inhalatoria" : "Endovenosa";
    datos.push(["Vía de mantenimiento", viaTexto]);

    // Drogas registradas manualmente (si aún no fueron exportadas vía tabla)
    const drogaDivs = document.querySelectorAll(".grupo-dato .droga");
    drogaDivs.forEach(div => {
        const check = div.querySelector(".med-check");
        const cantidadInput = div.querySelector(".med-cantidad");
        const nombreInput = div.querySelector(".med-nombre");
        const nombreLabel = div.querySelector("label");

        const nombre = nombreInput?.value.trim() || nombreLabel?.textContent.trim();
        const cantidad = cantidadInput?.value.trim();

        if (check?.checked && nombre !== "" && cantidad !== "") {
            datos.push([`Mantenimiento: ${nombre}`, `${cantidad} ${viaSeleccionada}`]);
        }
    });

    // También podemos leer directamente la tabla si ya fue registrada
    const filasTabla = document.querySelectorAll("#tabla-mantenimiento tbody tr");
    if (filasTabla.length > 0) {
        datos.push(["--- Registros en tabla de mantenimiento ---", ""]);

        filasTabla.forEach(fila => {
            const columnas = fila.querySelectorAll("td");
            const nombre = columnas[0]?.textContent.trim() || "";
            const cantidad = columnas[1]?.textContent.trim() || "";
            const unidad = columnas[2]?.textContent.trim() || "";
            const via = columnas[3]?.textContent.trim() || "";
            const tiempo = columnas[4]?.textContent.trim() || "";

            datos.push([`Mantenimiento: ${nombre}`, `${cantidad} ${unidad} | Vía: ${via} | ${tiempo}`]);
        });
    }

    return datos;
}

/* Observaciones */
function obtenerObservaciones() {
    const texto = document.getElementById("observaciones")?.value.trim() || "";
    return [["Observaciones clínicas", texto]];
}

/* Cronometro */
function obtenerDatosCronometro() {
    const inicio = document.getElementById("cronometro-display")?.textContent.trim() || "--:--:--";
    const fin = document.getElementById("fin-anestesia")?.textContent.trim() || "--:--:--";
    const despertar = document.getElementById("despertar-animal")?.textContent.trim() || "--:--:--";

    return [
        ["Inicio de preanestesia", inicio],
        ["Fin de anestesia", fin],
        ["Despertar del animal", despertar]
    ];
}
/* ----  */
/* prueba para el nombre */
function generarNombreArchivo() {
    // Fecha en formato YYYYMMDD
    const fecha = document.getElementById("fecha-hora")?.value || "";
    const fechaFormateada = fecha ? fecha.slice(0, 10).replace(/-/g, "") : "sin_fecha";

    // Nombre del paciente
    const nombrePaciente = document.getElementById("paciente-nombre")?.value.trim() || "sin_nombre";

    // Raza
    const razaSelect = document.getElementById("paciente-raza")?.value || "";
    const razaOtra = document.getElementById("raza-otra-texto")?.value.trim() || "";
    const razaFinal = razaSelect === "Otra" ? razaOtra : razaSelect || "sin_raza";

    // Apellido del propietario (suponiendo que es el primer término del campo completo)
    const nombrePropietario = document.getElementById("propietario-nombre")?.value.trim() || "";
    const apellido = nombrePropietario.split(" ")[0] || "sin_apellido";

    // Construir nombre
    return `registro_${nombrePaciente}_${razaFinal}_${apellido}_${fechaFormateada}.xlsx`;
}
/* fin rpueba del nombre */

/* Datos del anestesista */
function obtenerDatosAnestesista() {
    const nombre = document.getElementById("anestesista-nombre")?.textContent.trim() || "Sin nombre";
    const matricula = document.getElementById("anestesista-matricula")?.textContent.trim() || "Sin matrícula";
    const telefono = document.getElementById("anestesista-telefono")?.textContent.trim() || "Sin teléfono";

    return [
        ["--- Datos del profesional anestesista ---", ""],
        ["Nombre", nombre],
        ["Matrícula", matricula],
        ["Teléfono", telefono]
    ];
}
/* Descarga */
function descargarExcel() {
    const wb = XLSX.utils.book_new();

    const datosCompletos = [
        ["Campo", "Valor"],
        ...obtenerDatosLugarYFecha(),
        ...obtenerDatosPropietario(),
        ...obtenerDatosPaciente(),
        ...obtenerDatosExamenPreq(),
        ...obtenerEstudiosComplementarios(),
        ...obtenerRiesgoAnestesico(),
        ...obtenerDatosPreAnestesia(),
        ...obtenerDatosInduccion(),
        ...obtenerDatosMantenimiento(),
        ...obtenerObservaciones(),
        ...obtenerDatosCronometro(),
        ...obtenerDatosAnestesista()
    ];

    const hojaFormulario = XLSX.utils.aoa_to_sheet(datosCompletos);
    XLSX.utils.book_append_sheet(wb, hojaFormulario, "Formulario de anestesia");

    XLSX.writeFile(wb, generarNombreArchivo());
}

document.getElementById("descargar-excel").addEventListener("click", descargarExcel);
