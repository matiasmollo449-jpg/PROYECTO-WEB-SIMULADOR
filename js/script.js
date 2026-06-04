// ==========================================================================
// 1. SISTEMA DE CONTROL DE MODALES (APERTURA Y CIERRE)
// ==========================================================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "flex";          // Levanta la capa flotante
        document.body.style.overflow = "hidden"; // Bloquea el scroll de atrás
    } else {
        console.error("No se encontró el formulario con el ID: " + modalId);
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = "none";         // Esconde la ventana
        document.body.style.overflow = "auto"; // Libera el scroll de la página
    }
}

function closeModalOnBackdrop(event, modalId) {
    if (event.target.id === modalId) {
        closeModal(modalId);
    }
}

function limpiarFormulario(formId, resultId) {
    document.getElementById(formId).reset();
    const resBox = document.getElementById(resultId);
    if (resBox) {
        resBox.className = "resultado-box";
        resBox.innerHTML = `<h3>Resultados:</h3><p>Introduce datos válidos para procesar.</p>`;
    }
}

// ==========================================================================
// 2. PROCESAMIENTO MATEMÁTICO DE LOS 6 ESCENARIOS
// ==========================================================================

// ESCENARIO A: Abastecimiento de Carburantes
function calcularCarburante() {
    const inicial = parseFloat(document.getElementById('carb-inicial').value);
    const consumoNormal = parseFloat(document.getElementById('carb-consumo').value);
    const reabasto = parseFloat(document.getElementById('carb-reabasto').value);
    const critico = parseFloat(document.getElementById('carb-critico').value);
    const resBox = document.getElementById('res-carburante');

    if (isNaN(inicial) || isNaN(consumoNormal) || isNaN(reabasto) || isNaN(critico)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Todos los campos son obligatorios.</p>";
        return;
    }

    const consumoAlto = consumoNormal * 1.4; 
    const balanceNormal = reabasto - consumoNormal;
    const balanceAlto = reabasto - consumoAlto;

    let txtNormal = "";
    let txtAlto = "";
    let esCritico = false;

    if (balanceNormal >= 0) {
        txtNormal = "📈 <strong>Consumo Normal:</strong> Suministro estable. El reabastecimiento diario cubre la demanda.";
    } else {
        esCritico = true;
        const diasCriticoNormal = Math.max(0, Math.floor((inicial - critico) / Math.abs(balanceNormal)));
        const diasAgotarNormal = Math.floor(inicial / Math.abs(balanceNormal));
        txtNormal = `⚠️ <strong>Consumo Normal:</strong> Reservas en descenso. Nivel crítico en <strong>${diasCriticoNormal} días</strong> y agotamiento en <strong>${diasAgotarNormal} días</strong>.`;
    }

    if (balanceAlto >= 0) {
        txtAlto = "📈 <strong>Consumo Alto (+40%):</strong> Sostenible gracias al volumen de reabastecimiento.";
    } else {
        esCritico = true;
        const diasCriticoAlto = Math.max(0, Math.floor((inicial - critico) / Math.abs(balanceAlto)));
        const diasAgotarAlto = Math.floor(inicial / Math.abs(balanceAlto));
        txtAlto = `🚨 <strong>Consumo Alto (+40%):</strong> Riesgo inminente. Nivel crítico en <strong>${diasCriticoAlto} días</strong> y vaciado total en <strong>${diasAgotarAlto} días</strong>.`;
    }

    resBox.className = esCritico ? "resultado-box estado-critico" : "resultado-box estado-normal";
    resBox.innerHTML = `<h3>Análisis de Autonomía:</h3><p>${txtNormal}</p><hr><p>${txtAlto}</p>`;
}

// ESCENARIO B: Precios de Alimentos
function calcularAlimentos() {
    const producto = document.getElementById('ali-producto').value.trim();
    const inicial = parseFloat(document.getElementById('ali-inicial').value);
    const actual = parseFloat(document.getElementById('ali-actual').value);
    const cantidadSemana = parseFloat(document.getElementById('ali-cantidad').value);
    const semanas = parseInt(document.getElementById('ali-semanas').value);
    const resBox = document.getElementById('res-alimentos');

    if (producto === "" || isNaN(inicial) || isNaN(actual) || isNaN(cantidadSemana) || isNaN(semanas)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Por favor, rellene todos los datos.</p>";
        return;
    }

    const incrementoUnitario = actual - inicial;
    const porcentajeAumento = (incrementoUnitario / inicial) * 100;
    const gastoAnteriorMensual = inicial * cantidadSemana * semanas;
    const gastoActualMensual = actual * cantidadSemana * semanas;
    const sobreprecioMensual = gastoActualMensual - gastoAnteriorMensual;

    if (incrementoUnitario > 0) {
        resBox.className = "resultado-box estado-alerta";
        resBox.innerHTML = `
            <h3>Impacto en: ${producto}</h3>
            <p><strong>Incremento por Unidad:</strong> +${incrementoUnitario.toFixed(2)} Bs (+${porcentajeAumento.toFixed(1)}%)</p>
            <p><strong>Gasto Mensual Anterior:</strong> ${gastoAnteriorMensual.toFixed(2)} Bs</p>
            <p><strong>Gasto Mensual Nuevo:</strong> ${gastoActualMensual.toFixed(2)} Bs</p>
            <hr>
            <p>💸 <strong>Costo Extra al Mes:</strong> La familia gasta <span style="font-weight:bold;">${sobreprecioMensual.toFixed(2)} Bs</span> más para adquirir el mismo volumen.</p>
        `;
    } else {
        resBox.className = "resultado-box estado-normal";
        resBox.innerHTML = `<h3>Precios Estables</h3><p>No se registran variaciones ni incrementos inflacionarios en este producto.</p>`;
    }
}

// ESCENARIO C: Costo de Transporte
function calcularTransporte() {
    const normal = parseFloat(document.getElementById('trans-normal').value);
    const desvio = parseFloat(document.getElementById('trans-desvio').value);
    const costoKm = parseFloat(document.getElementById('trans-costo').value);
    const viajes = parseInt(document.getElementById('trans-viajes').value);
    const resBox = document.getElementById('res-transporte');

    if (isNaN(normal) || isNaN(desvio) || isNaN(costoKm) || isNaN(viajes)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Complete todas las variables logísticas.</p>";
        return;
    }

    const costoSemanalNormal = normal * costoKm * viajes;
    const costoSemanalDesvio = desvio * costoKm * viajes;
    const sobrecostoSemanal = costoSemanalDesvio - costoSemanalNormal;
    const sobrecostoMensual = sobrecostoSemanal * 4;

    if (sobrecostoSemanal > 0) {
        resBox.className = "resultado-box estado-critico";
        resBox.innerHTML = `
            <h3>Impacto por Bloqueos/Desvíos:</h3>
            <p><strong>Costo Ruta Regular:</strong> ${costoSemanalNormal.toFixed(2)} Bs / semana.</p>
            <p><strong>Costo Ruta Alternativa:</strong> ${costoSemanalDesvio.toFixed(2)} Bs / semana.</p>
            <hr>
            <p>🔀 <strong>Pérdida Semanal:</strong> +${sobrecostoSemanal.toFixed(2)} Bs</p>
            <p>🗓️ <strong>Pérdida Mensual Proyectada:</strong> <strong>${sobrecostoMensual.toFixed(2)} Bs</strong></p>
        `;
    } else {
        resBox.className = "resultado-box estado-normal";
        resBox.innerHTML = "<h3>Sin variaciones</h3><p>Las rutas se encuentran transitables. No hay pérdidas logísticas.</p>";
    }
}

// ESCENARIO D: Compras Familiares
function calcularCompras() {
    const presupuesto = parseFloat(document.getElementById('comp-presupuesto').value);
    const totalCompra = parseFloat(document.getElementById('comp-total').value);
    const resBox = document.getElementById('res-compras');

    if (isNaN(presupuesto) || isNaN(totalCompra)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Ingrese montos financieros válidos.</p>";
        return;
    }

    const porcentajeDelSueldo = (totalCompra / presupuesto) * 100;
    let claseGasto = "";

    if (porcentajeDelSueldo <= 40) claseGasto = "Gasto Bajo";
    else if (porcentajeDelSueldo <= 80) claseGasto = "Gasto Medio";
    else claseGasto = "Gasto Alto";

    if (presupuesto >= totalCompra) {
        const saldoRestante = presupuesto - totalCompra;
        resBox.className = "resultado-box estado-normal";
        resBox.innerHTML = `
            <h3>✅ Presupuesto Suficiente (${claseGasto})</h3>
            <p>La adquisición planteada es viable con tus fondos actuales.</p>
            <p><strong>Total de la Compra:</strong> ${totalCompra.toFixed(2)} Bs</p>
            <p><strong>Saldo Restante:</strong> ${saldoRestante.toFixed(2)} Bs</p>
        `;
    } else {
        const deficit = totalCompra - presupuesto;
        resBox.className = "resultado-box estado-critico";
        resBox.innerHTML = `
            <h3>🚨 Presupuesto Insuficiente (${claseGasto})</h3>
            <p>Los fondos disponibles son insuficientes para cubrir el carrito básico.</p>
            <p><strong>Total Requerido:</strong> ${totalCompra.toFixed(2)} Bs</p>
            <p><strong>Monto Faltante:</strong> <span style="font-weight:bold;">${deficit.toFixed(2)} Bs</span></p>
        `;
    }
}

// ESCENARIO E: Rumor de Escasez y Compras por Pánico
function calcularEscasez() {
    const demanNormal = parseFloat(document.getElementById('esc-demanda').value);
    const porceRumor = parseFloat(document.getElementById('esc-porcentaje').value);
    const stockTotal = parseFloat(document.getElementById('esc-stock').value);
    const totalFamilias = parseInt(document.getElementById('esc-familias').value) || 1;
    const resBox = document.getElementById('res-escasez');

    if (isNaN(demanNormal) || isNaN(porceRumor) || isNaN(stockTotal)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Complete las variables de inventario.</p>";
        return;
    }

    const demandaModificadaUnitario = demanNormal + (demanNormal * (porceRumor / 100));
    const demandaTotalColectiva = demandaModificadaUnitario * totalFamilias;
    const stockRestante = stockTotal - demandaTotalColectiva;

    if (stockRestante >= 0) {
        resBox.className = "resultado-box estado-normal";
        resBox.innerHTML = `
            <h3>📉 Stock Sostenible</h3>
            <p><strong>Nueva Demanda Colectiva:</strong> ${demandaTotalColectiva.toFixed(0)} unidades.</p>
            <p><strong>Inventario Remanente:</strong> Quedan <strong>${stockRestante.toFixed(0)} unidades</strong> en almacén.</p>
        `;
    } else {
        resBox.className = "resultado-box estado-critico";
        resBox.innerHTML = `
            <h3>🚨 Quiebre de Stock (Desabastecido)</h3>
            <p>Las compras por pánico desbordaron la capacidad física del establecimiento.</p>
            <p><strong>Demanda Colectiva por Rumor:</strong> ${demandaTotalColectiva.toFixed(0)} unidades.</p>
            <hr>
            <p>❌  Faltaron <strong>${Math.abs(stockRestante).toFixed(0)} unidades</strong> para abastecer la sobredemanda.</p>
        `;
    }
}

// ESCENARIO F: Pérdida del Poder Adquisitivo
function calcularPoderAdquisitivo() {
    const sueldoNeto = parseFloat(document.getElementById('pod-ingreso').value);
    const canastaAnterior = parseFloat(document.getElementById('pod-gasto-ant').value);
    const canastaActual = parseFloat(document.getElementById('pod-gasto-act').value);
    const resBox = document.getElementById('res-poder');

    if (isNaN(sueldoNeto) || isNaN(canastaAnterior) || isNaN(canastaActual)) {
        resBox.innerHTML = "<p style='color:var(--danger); font-weight:bold;'>⚠️ Todos los campos son necesarios.</p>";
        return;
    }

    const incrementoCostoVida = canastaActual - canastaAnterior;
    const perdidaPoderAdquisitivo = (incrementoCostoVida / sueldoNeto) * 100;
    const saldoActual = sueldoNeto - canastaActual;

    let nivelAfectacion = "";
    if (perdidaPoderAdquisitivo <= 10) nivelAfectacion = "Bajo";
    else if (perdidaPoderAdquisitivo <= 25) nivelAfectacion = "Moderado";
    else nivelAfectacion = "Crítico";

    if (saldoActual < 0) {
        resBox.className = "resultado-box estado-critico";
        resBox.innerHTML = `
            <h3>🚨 Pérdida Crítica del Poder Compra</h3>
            <p><strong>Pérdida del Salario Real:</strong> La inflación absorbió el <strong>${perdidaPoderAdquisitivo.toFixed(1)}%</strong> de tus ingresos.</p>
            <p><strong>Déficit Doméstico Mensual:</strong> ${saldoActual.toFixed(2)} Bs (Endeudamiento familiar).</p>
            <p><strong>Nivel de Afectación:</strong> <span style="font-weight:bold;">${nivelAfectacion}</span></p>
        `;
    } else {
        resBox.className = "resultado-box estado-alerta";
        resBox.innerHTML = `
            <h3>Análisis de Poder de Compra:</h3>
            <p><strong>Pérdida del Salario Real:</strong> Capacidad de compra reducida en un <strong>${perdidaPoderAdquisitivo.toFixed(1)}%</strong>.</p>
            <p><strong>Ahorro Neto Mensual:</strong> +${saldoActual.toFixed(2)} Bs al mes.</p>
            <p><strong>Nivel de Afectación:</strong> <span style="font-weight:bold;">${nivelAfectacion}</span></p>
        `;
    }
}