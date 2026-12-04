import { AMBITOS, ARCANO_PERFILES } from '../data/enfoques.js';

function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function capFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function ensurePeriod(str) {
  const s = String(str || '').trim();
  if (!s) return '';
  return /[.!?…]$/.test(s) ? s : `${s}.`;
}

function unirConY(a, b) {
  const conj = /^h?[ií]/i.test(b) && !/^hie/i.test(b) ? 'e' : 'y';
  return `${a} ${conj} ${b}`;
}

const DOMAIN_RULES = {
  vinculos: [
    { re: /\b(pareja|novi[oa]|espos[oa]|marido|polol[oa]|enamorad[oa]s?|romance|romantic[oa]|amor|amar|corazon)\b/g, w: 3 },
    { re: /\b(relacion(es)?|vinculo(s)?|amistad(es)?|amig[oa]s?|familia|familiar(es)?|madre|mama|padre|papa|herman[oa]s?|hij[oa]s?|suegr[oa]s?|tio|tia|abuel[oa])\b/g, w: 3 },
    { re: /\b(ex\b|volver con|salir con|cita|citas|celos|infidelidad|divorcio|separacion|separarme|casar(me|nos)?|convivir|convivencia|reconciliar(me|nos)?)\b/g, w: 3 },
    { re: /\b(me quiere|le gusto|me gusta|siente por mi|piensa de mi|esa persona|con el|con ella|discutimos|pelea|perdonar(lo|la|le)?)\b/g, w: 2.5 }
  ],
  trabajo: [
    { re: /\b(trabajo|trabajar|laboral(es)?|empleo|oficina|jefe|jefa|lider|ascenso|entrevista|curriculum|cv|renunciar|renuncia|despido|despedir)\b/g, w: 3 },
    { re: /\b(carrera|profesion(al)?|vocacion|emprend(er|imiento|edor)|empresa|cliente(s)?|socio(s)?|equipo|proyecto(s)?|negocio(s)?)\b/g, w: 2.5 },
    { re: /\b(estudi(o|os|ar|ando)|examen(es)?|parcial(es)?|tesis|facultad|universidad|colegio|curso|materia(s)?|aprobar|beca|postul(ar|acion)|grado|titulo)\b/g, w: 3 }
  ],
  dinero: [
    { re: /\b(dinero|plata|guita|finanzas|financier[oa]s?|econom(ia|ic[oa]s?)|ahorr(o|os|ar)|deuda(s)?|credito|prestamo|hipoteca)\b/g, w: 3.5 },
    { re: /\b(invertir|inversion(es)?|presupuesto|gasto(s)?|ingreso(s)?|sueldo|salario|cobrar|pagar|pago(s)?|alquiler|renta|propiedad)\b/g, w: 3 },
    { re: /\b(comprar|compra|vender|venta|precio|abundancia|estabilidad economica)\b/g, w: 2 }
  ],
  creatividad: [
    { re: /\b(creativ(o|a|idad)|arte|artist(a|ic[oa])|escribir|escritura|libro|novela|poema|poesia|musica|cancion|pintar|dibuj(o|ar)|disen(o|ar)|ilustr(ar|acion))\b/g, w: 3.5 },
    { re: /\b(inspiracion|inspirar(me)?|obra|publicar|exponer|taller|talento|expresar(me)?|proyecto creativo|bloqueo creativo)\b/g, w: 3 }
  ],
  bienestar: [
    { re: /\b(ansiedad|ansios[oa]|estres(ad[oa])?|angustia|miedo(s)?|temor(es)?|triste(za)?|duelo|llorar|insomnio|dormir|cansancio|cansad[oa]|agotad[oa])\b/g, w: 3 },
    { re: /\b(salud|cuerpo|enfermedad|sintoma(s)?|dolor|medico|doctor(a)?|terapia|psicolog[oa]|sanar|sanacion|autoestima|culpa|calma|paz mental)\b/g, w: 3 },
    { re: /\b(emocion(es|al|ales)?|animo|energia|habito(s)?|rutina|descanso|descansar|bloquead[oa]|perdid[oa]|confundid[oa]|superar|siento)\b/g, w: 2 }
  ],
  decision: [
    { re: /\b(decid(ir|iendo|o)|decision(es)?|eleg(ir|iendo)|eleccion|opcion(es)?|encrucijada|dilema|mudanza|mudar(me|nos)?|viaj(e|ar))\b/g, w: 2.5 },
    { re: /\b(cambiar|cambio(s)?|irme|quedarme|aceptar|rechazar|dejar|soltar|seguir|continuar|empezar|arriesgar(me)?|oportunidad)\b/g, w: 1.6 }
  ]
};

const INTENT_PATTERNS = {
  accion: [
    /\b(que actitud|como actuar|que hacer|que hago|que paso|que pasos|que consejo|que me recomiend|que conviene hacer)\b/,
    /\b(como puedo|como hago|como mejorar|como enfrentar|como manejar|como superar|como resolver|como acercar|como hablar|como cuidar)\b/,
    /\b(en que (me )?conviene enfocar|que merece (mas )?cuidado|hacia donde (ir|dirigir))\b/
  ],
  tiempo: [
    /\b(cuando|cuanto tiempo|cuanto falta|cuanto tard|es buen momento|es el momento|ahora o despues|debo esperar|vale la pena esperar|sigo esperando|pronto)\b/
  ],
  eleccion: [
    /\b(me conviene|conviene|deberia|debo|vale la pena|hago bien en|es buena idea|si o no|elijo|elegir|decidir|opcion|entre .+ y .+)\b/,
    /\b(aceptar|rechazar|quedarme|irme|seguir|dejar)\b.+\bo\b/
  ],
  pronostico: [
    /\b(va a|voy a|me ira|nos ira|le ira|saldra|funcionara|pasara|ocurrira|sucedera|lograre|conseguire|volvera|terminara|tiene futuro|que viene|que me espera|que me depara|me querra)\b/
  ],
  comprension: [
    /\b(por que|para que|que pasa|que ocurre|que significa|que necesito (ver|entender|saber|comprender|aprender)|que me (frena|bloquea|detiene)|que esta frenando|que no estoy viendo|cual es el problema|que siente|que piensa|que aprender)\b/
  ]
};

const INTENCIONES_ETIQUETAS = {
  eleccion: 'Decisión',
  tiempo: 'Momento y ritmo',
  pronostico: 'Tendencia',
  accion: 'Actitud y acción',
  comprension: 'Comprensión',
  abierta: 'Intención abierta'
};

const ANXIOUS_RE = /\b(mal|fracas(o|ar|are)|perder|arruinar|error|peligro|mala suerte|malas energias|terrible|peor|desastre|miedo a que|temo que|salga mal)\b/;
const CARE_RE = /\b(medic[oa]|doctor(a)?|enfermedad|diagnostico|sintoma(s)?|tratamiento|medicamento|pastilla(s)?|cirugia|operacion|embaraz(o|ada)|depresion|ataque de panico|suicid|abogad[oa]|demanda|juicio legal)\b/;

function extraerAlternativas(preguntaLimpia, esPreguntaEleccion) {
  const sinSignos = preguntaLimpia.replace(/^[¿¡\s]+|[?!.\s]+$/g, '').trim();

  // Patrón explícito "entre X y Y"
  const matchEntre = sinSignos.match(/\bentre\s+([^,;.?!]{3,42}?)\s+y\s+([^,;.?!]{3,42})$/i);
  if (matchEntre) {
    const a = matchEntre[1].trim();
    const b = matchEntre[2].trim();
    if (a.length >= 3 && b.length >= 3 && normalizeText(a) !== normalizeText(b)) {
      return [a, b];
    }
  }

  // Patrón "... X o Y" únicamente cuando la frase plantea una elección explícita
  const normSinSignos = normalizeText(sinSignos);
  const tieneSenalEleccion =
    esPreguntaEleccion ||
    /^(deberia|debo|me conviene|conviene|es mejor|prefiero|elijo|elegir|decidir|sigo|seguir|quedarme|irme|aceptar|rechazar|cambiar)\b/.test(
      normSinSignos
    );

  if (!tieneSenalEleccion) return null;

  const matchO = sinSignos.match(/^([^,;.?!]{3,52}?)\s+o\s+([^,;.?!]{3,42})$/i);
  if (matchO) {
    const a = matchO[1]
      .replace(/^(que|qu[eé]|si|me conviene|conviene|deber[ií]a|debo|es mejor|prefiero|elijo|elegir|decidir)\s+/i, '')
      .trim();
    const b = matchO[2].trim();
    const normA = normalizeText(a);
    const normB = normalizeText(b);
    const triviales = new Set(['si', 'no', 'ver', 'entender', 'saber', 'hacer', 'mas', 'menos', 'algo']);
    if (
      a.length >= 4 &&
      b.length >= 4 &&
      !triviales.has(normA) &&
      !triviales.has(normB) &&
      !normB.startsWith('no ') &&
      normA !== normB &&
      a.split(/\s+/).length <= 6 &&
      b.split(/\s+/).length <= 6
    ) {
      return [a, b];
    }
  }

  return null;
}

export function analizarPregunta(preguntaRaw) {
  const texto = String(preguntaRaw || '').trim();
  const norm = normalizeText(texto);

  // 1. Puntuar ámbitos
  const scores = {};
  for (const [domain, rules] of Object.entries(DOMAIN_RULES)) {
    let total = 0;
    for (const rule of rules) {
      const matches = norm.match(rule.re);
      if (matches) {
        total += matches.length * rule.w;
      }
    }
    if (total > 0) scores[domain] = total;
  }

  // Priorizar ámbitos concretos de vida frente al meta-ámbito 'decision' cuando ambos aparecen
  const concreteDomains = ['vinculos', 'trabajo', 'dinero', 'creatividad', 'bienestar'];
  const concreteRanked = concreteDomains
    .filter((d) => scores[d] > 0)
    .sort((a, b) => scores[b] - scores[a]);

  let primaryId = 'general';
  let secondaryId = null;

  if (concreteRanked.length > 0) {
    primaryId = concreteRanked[0];
    if (concreteRanked.length > 1 && scores[concreteRanked[1]] >= 2) {
      secondaryId = concreteRanked[1];
    } else if (scores.decision >= 2) {
      secondaryId = 'decision';
    }
  } else if (scores.decision > 0) {
    primaryId = 'decision';
  }

  // 2. Detectar intención (orden de prioridad cuidadoso)
  let intencionId = 'abierta';
  const order = ['accion', 'tiempo', 'eleccion', 'pronostico', 'comprension'];
  for (const intent of order) {
    if (INTENT_PATTERNS[intent].some((re) => re.test(norm))) {
      intencionId = intent;
      break;
    }
  }

  const alternativas = extraerAlternativas(texto, intencionId === 'eleccion');
  if (alternativas && (intencionId === 'abierta' || intencionId === 'pronostico')) {
    intencionId = 'eleccion';
  }

  const tonoAnsioso = ANXIOUS_RE.test(norm);
  const requiereNotaCuidado = CARE_RE.test(norm);

  return {
    texto,
    ambito: AMBITOS[primaryId],
    ambitoSecundario: secondaryId ? AMBITOS[secondaryId] : null,
    intencion: {
      id: intencionId,
      etiqueta: INTENCIONES_ETIQUETAS[intencionId]
    },
    tieneAlternativas: Boolean(alternativas),
    alternativas,
    tonoAnsioso,
    requiereNotaCuidado
  };
}

function evaluarPulsoTirada(tirada, arcanos) {
  // En tirada de 3, la carta de Consejo tiene mayor peso; en 2, el balance entre Luz y Desafío; en 1, esa única carta.
  const perfiles = arcanos.map((a) => ARCANO_PERFILES[a.id]);
  const ancla = arcanos[arcanos.length - 1];
  const perfilAncla = ARCANO_PERFILES[ancla.id];

  let activos = 0;
  let pausas = 0;
  let ajustes = 0;
  let favorables = 0;
  let cautelas = 0;
  let transformaciones = 0;

  for (const p of perfiles) {
    if (p.ritmo === 'activo') activos += 1;
    else if (p.ritmo === 'pausa') pausas += 1;
    else ajustes += 1;

    if (p.inclinacion === 'favorable') favorables += 1;
    else if (p.inclinacion === 'cautela') cautelas += 1;
    else transformaciones += 1;
  }

  // Determinar ritmo dominante dando ligera prioridad a la carta final/consejo en empates
  let ritmo = perfilAncla.ritmo;
  if (arcanos.length >= 2) {
    if (activos > pausas && activos > ajustes) ritmo = 'activo';
    else if (pausas > activos && pausas > ajustes) ritmo = 'pausa';
    else if (ajustes > activos && ajustes > pausas) ritmo = 'ajuste';
  }

  // Determinar inclinación simbólica global
  let inclinacion = perfilAncla.inclinacion;
  if (tirada.id === 'camino-3') {
    const obstaculoPerfil = ARCANO_PERFILES[arcanos[1].id];
    if (perfilAncla.inclinacion === 'favorable' && obstaculoPerfil.inclinacion !== 'favorable') {
      inclinacion = 'favorable_con_cuidado';
    }
  } else if (tirada.id === 'contraste-2') {
    const luzPerfil = ARCANO_PERFILES[arcanos[0].id];
    const desafioPerfil = ARCANO_PERFILES[arcanos[1].id];
    if (luzPerfil.inclinacion === 'favorable' && desafioPerfil.inclinacion !== 'favorable') {
      inclinacion = 'favorable_con_cuidado';
    } else if (luzPerfil.inclinacion === 'favorable' && desafioPerfil.inclinacion === 'favorable') {
      inclinacion = 'favorable';
    } else if (transformaciones > 0) {
      inclinacion = 'transformacion';
    } else {
      inclinacion = 'cautela';
    }
  }

  return {
    ritmo,
    inclinacion,
    ancla,
    perfilAncla,
    conteo: { activos, pausas, ajustes, favorables, cautelas, transformaciones }
  };
}

function obtenerSenalSimbolica(intencionId, pulso) {
  const { ritmo, inclinacion } = pulso;

  if (intencionId === 'eleccion') {
    if (inclinacion === 'favorable') return 'Inclinación favorable para avanzar';
    if (inclinacion === 'favorable_con_cuidado') return 'Favorable si cuidas primero el freno';
    if (inclinacion === 'transformacion') return 'Primero soltar o aclarar lo pendiente';
    return 'Pide pausa antes de decidir';
  }

  if (intencionId === 'tiempo') {
    if (ritmo === 'activo') return 'Ritmo activo · buen impulso ahora';
    if (ritmo === 'pausa') return 'Ritmo pausado · dejar madurar';
    return 'Tiempo de orden y ajuste previo';
  }

  if (intencionId === 'pronostico') {
    if (inclinacion === 'favorable') return 'Tendencia abierta y favorable';
    if (inclinacion === 'favorable_con_cuidado') return 'Buen rumbo con un punto a cuidar';
    if (inclinacion === 'transformacion') return 'Etapa de cambio y renovación';
    return 'Escenario aún en maduración';
  }

  if (intencionId === 'accion') {
    if (ritmo === 'activo') return 'Priorizar movimiento concreto';
    if (ritmo === 'pausa') return 'Priorizar calma y observación';
    return 'Priorizar orden, límites o cierre';
  }

  if (intencionId === 'comprension') {
    if (inclinacion === 'transformacion') return 'Clave de cambio y honestidad';
    if (ritmo === 'pausa') return 'Clave de escucha interior';
    if (ritmo === 'activo') return 'Clave de apertura e iniciativa';
    return 'Clave de equilibrio y orden';
  }

  if (ritmo === 'activo') return 'Energía de avance';
  if (ritmo === 'pausa') return 'Energía de pausa lúcida';
  return 'Energía de ajuste consciente';
}

function construirParrafoAmbito({ analisis, tirada, arcanos, mode, destinatario }) {
  const domainId = analisis.ambito.id;
  const cita = `«${analisis.texto}»`;
  const enContexto =
    mode === 'otro' && domainId === 'bienestar'
      ? `en el plano emocional y el cuidado personal de ${destinatario}`
      : analisis.ambito.enContexto;

  if (tirada.id === 'esencia-1') {
    const [c] = arcanos;
    const lente = ARCANO_PERFILES[c.id].enfoques[domainId];
    return mode === 'yo'
      ? `Respecto a ${cita}, ${c.nombre} responde ${enContexto} con esta clave: ${lente}.`
      : `Respecto a ${cita} para ${destinatario}, ${c.nombre} aporta esta mirada ${enContexto}: ${lente}.`;
  }

  if (tirada.id === 'contraste-2') {
    const [luz, desafio] = arcanos;
    const lenteLuz = ARCANO_PERFILES[luz.id].enfoques[domainId];
    const lenteDesafio = ARCANO_PERFILES[desafio.id].enfoques[domainId];
    return mode === 'yo'
      ? `Al llevar tus cartas a ${cita}, lo que juega a tu favor ${enContexto} llega con ${luz.nombre}: ${lenteLuz}. En contraste, ${desafio.nombre} marca el punto que pide atención: ${lenteDesafio}.`
      : `Aplicando esta tirada a ${cita} para ${destinatario}, el punto de apoyo ${enContexto} llega con ${luz.nombre}: ${lenteLuz}. En cambio, ${desafio.nombre} señala qué conviene cuidar: ${lenteDesafio}.`;
  }

  // camino-3
  const [situacion, obstaculo, consejo] = arcanos;
  const lenteSit = ARCANO_PERFILES[situacion.id].enfoques[domainId];
  const lenteObs = ARCANO_PERFILES[obstaculo.id].enfoques[domainId];
  const lenteCon = ARCANO_PERFILES[consejo.id].enfoques[domainId];

  return mode === 'yo'
    ? `Llevando la tirada a ${cita}, tu punto de partida ${enContexto} aparece en ${situacion.nombre}: ${lenteSit}. La fricción o el punto a revisar llega con ${obstaculo.nombre}: ${lenteObs}. Como orientación principal, ${consejo.nombre} señala: ${lenteCon}.`
    : `Llevando la tirada a ${cita} para ${destinatario}, el punto de partida ${enContexto} aparece en ${situacion.nombre}: ${lenteSit}. El nudo a cuidar se refleja en ${obstaculo.nombre}: ${lenteObs}. Como salida más amable, ${consejo.nombre} apunta a esta clave: ${lenteCon}.`;
}

function construirParrafoIntencion({ analisis, tirada, arcanos, pulso, mode, destinatario }) {
  const { intencion, alternativas } = analisis;
  const { ritmo, inclinacion, ancla } = pulso;
  const obstaculo = tirada.id === 'camino-3' ? arcanos[1] : tirada.id === 'contraste-2' ? arcanos[1] : null;

  const parPalabras = unirConY(
    ancla.palabrasClave[0].toLowerCase(),
    ancla.palabrasClave[1].toLowerCase()
  );

  if (intencion.id === 'eleccion') {
    const mencionOpciones = alternativas
      ? mode === 'yo'
        ? ` Entre «${alternativas[0]}» y «${alternativas[1]}», pregúntate cuál de las dos opciones encaja mejor con la energía de ${ancla.nombre} (${parPalabras}).`
        : ` Entre «${alternativas[0]}» y «${alternativas[1]}», invítale a observar cuál de las dos opciones encaja mejor con la energía de ${ancla.nombre} (${parPalabras}).`
      : '';

    if (inclinacion === 'favorable') {
      return (
        (mode === 'yo'
          ? `Al ser una pregunta de decisión, el tarot no impone un sí o un no cerrado, pero ${ancla.nombre} inclina la balanza de forma favorable hacia avanzar con confianza y coherencia.`
          : `Al ser una pregunta de decisión, ${ancla.nombre} inclina la balanza de forma favorable para ${destinatario}, sugiriendo que hay buena base para dar el paso.`) +
        mencionOpciones
      );
    }
    if (inclinacion === 'favorable_con_cuidado' && obstaculo) {
      return (
        (mode === 'yo'
          ? `La inclinación es favorable gracias a ${ancla.nombre}, pero no a ciegas: conviene atender primero el cuidado que marca ${obstaculo.nombre} para decidir con los pies en la tierra.`
          : `La tendencia es positiva gracias a ${ancla.nombre}, siempre que ${destinatario} atienda primero el punto de cuidado que señala ${obstaculo.nombre} antes de cerrar la decisión.`) +
        mencionOpciones
      );
    }
    if (inclinacion === 'transformacion') {
      return (
        (mode === 'yo'
          ? `Más que apresurarte a elegir sí o no hoy, las cartas muestran que primero hace falta soltar una carga o mirar una verdad de frente (${ancla.nombre}): una vez despejado eso, la elección se volverá mucho más obvia.`
          : `Más que forzar una respuesta inmediata, las cartas sugieren que ${destinatario} necesita primero soltar algo viejo o sincerarse con el escenario (${ancla.nombre}); después la decisión se aclarará sola.`) +
        mencionOpciones
      );
    }
    return (
      (mode === 'yo'
        ? `Como consulta de decisión, las cartas piden no apurar la respuesta bajo presión: ${ancla.nombre} sugiere reunir un dato más o darte un respiro breve antes de comprometerte.`
        : `Ante esta decisión, ${ancla.nombre} sugiere a ${destinatario} darse un margen breve de pausa y observación antes de definir por presión externa.`) +
      mencionOpciones
    );
  }

  if (intencion.id === 'tiempo') {
    if (ritmo === 'activo') {
      return mode === 'yo'
        ? `Sobre el momento y el ritmo, las cartas muestran una energía activa: no hace falta seguir esperando una señal lejana para empezar a mover ficha, aunque conviene avanzar con foco.`
        : `Sobre el momento, la tirada marca un ritmo activo: es una ventana favorable para que ${destinatario} tome iniciativa en lugar de seguir postergando.`;
    }
    if (ritmo === 'pausa') {
      return mode === 'yo'
        ? `Respecto al tiempo, el pulso de la tirada es pausado (${ancla.nombre}): esto no es un rechazo, sino una invitación a dejar madurar el proceso sin forzar fechas.`
        : `Respecto al ritmo, las cartas hablan de maduración gradual (${ancla.nombre}): para ${destinatario} conviene respetar los tiempos naturales en lugar de apurar el resultado.`;
    }
    return mode === 'yo'
      ? `En cuanto al momento, las cartas señalan una etapa de ajuste previo: el buen momento se construye ordenando primero las bases o cerrando pendientes que todavía distraen.`
      : `Sobre el momento oportuno, las cartas sugieren a ${destinatario} ordenar primero detalles prácticos o límites pendientes; en cuanto eso se acomode, el avance será mucho más fluido.`;
  }

  if (intencion.id === 'pronostico') {
    if (inclinacion === 'favorable' || inclinacion === 'favorable_con_cuidado') {
      const matiz =
        inclinacion === 'favorable_con_cuidado' && obstaculo
          ? `, siempre que no se pase por alto la advertencia de ${obstaculo.nombre}`
          : '';
      return mode === 'yo'
        ? `Recuerda que el tarot muestra tendencias vivas, no destinos fijos: si sostienes la actitud de ${ancla.nombre}, el panorama se perfila constructivo y abierto${matiz}.`
        : `Más que predecir algo rígido, las cartas muestran una tendencia favorable para ${destinatario} si cultiva la actitud de ${ancla.nombre}${matiz}.`;
    }
    if (inclinacion === 'transformacion') {
      return mode === 'yo'
        ? `La tendencia apunta a un cambio real que puede mover el plan original, pero con sentido liberador: lo que se ajusta o cae ahora despeja el terreno para algo más honesto.`
        : `La tendencia para ${destinatario} habla de transformación y sinceridad: aunque cambie la forma inicial que imaginaba, ese giro despeja el camino hacia algo más genuino.`;
    }
    return mode === 'yo'
      ? `El desenlace todavía está abierto y en maduración (${ancla.nombre}): hoy importa menos adivinar el resultado final y más cuidar con calma lo que sí está en tus manos.`
      : `El escenario para ${destinatario} sigue abierto y en desarrollo (${ancla.nombre}): conviene enfocar la conversación en qué puede cuidar hoy en lugar de buscar certezas absolutas.`;
  }

  if (intencion.id === 'accion') {
    return mode === 'yo'
      ? `Como respuesta práctica a qué hacer, ${ancla.nombre} resume la postura más útil ahora: priorizar ${parPalabras} por encima de la prisa o la sobreexigencia.`
      : `Como guía práctica de actitud para ${destinatario}, ${ancla.nombre} apunta a apoyarse en ${parPalabras} al dar el próximo paso.`;
  }

  if (intencion.id === 'comprension') {
    const focoExtra = obstaculo
      ? mode === 'yo'
        ? ` Fíjate especialmente en el contraste con ${obstaculo.nombre}: ahí suele estar el detalle que estaba pasando desapercibido.`
        : ` Vale la pena detenerse en el contraste con ${obstaculo.nombre}: ahí suele esconderse el detalle que estaba pasando desapercibido.`
      : '';
    return (
      (mode === 'yo'
        ? `Para comprender el fondo de lo que preguntas, la clave está en mirar cómo se conecta tu momento actual con la enseñanza de ${ancla.nombre} (${ancla.arquetipo.toLowerCase()}).`
        : `Para ayudar a ${destinatario} a ver más claro, conviene destacar el núcleo que trae ${ancla.nombre} (${ancla.arquetipo.toLowerCase()}).`) +
      focoExtra
    );
  }

  // abierta
  return mode === 'yo'
    ? `Tomada como intención abierta, ${ancla.nombre} actúa como hilo conductor para esta etapa: te invita a recordar ${parPalabras} cuando vuelvas a pensar en este tema.`
    : `Como intención abierta para ${destinatario}, ${ancla.nombre} resume el tono principal a recordar: ${parPalabras}.`;
}

export function generarOrientacionPregunta({
  pregunta,
  tirada,
  arcanos,
  mode = 'yo',
  destinatario = 'esta persona'
}) {
  const preguntaLimpia = String(pregunta || '').trim();
  if (!preguntaLimpia) return null;

  const analisis = analizarPregunta(preguntaLimpia);
  const pulso = evaluarPulsoTirada(tirada, arcanos);
  const senalSimbolica = obtenerSenalSimbolica(analisis.intencion.id, pulso);

  const parrafo1 = construirParrafoAmbito({
    analisis,
    tirada,
    arcanos,
    mode,
    destinatario
  });

  const parrafo2 = construirParrafoIntencion({
    analisis,
    tirada,
    arcanos,
    pulso,
    mode,
    destinatario
  });

  const pasoConcreto = ensurePeriod(pulso.perfilAncla.pasoPractico[mode]);

  let notaCuidado = null;
  if (analisis.requiereNotaCuidado) {
    notaCuidado =
      'Recordatorio importante: el tarot acompaña la reflexión personal y emocional, pero no reemplaza orientación médica, psicológica ni legal profesional.';
  } else if (analisis.tonoAnsioso) {
    notaCuidado =
      'Para leer con tranquilidad: las cartas no atraen ni sentencian resultados negativos; úsalas como espejo para recuperar calma y foco en lo que sí puedes cuidar hoy.';
  }

  const etiquetas = [analisis.ambito.etiqueta];
  if (
    analisis.ambitoSecundario &&
    analisis.ambitoSecundario.id !== analisis.ambito.id &&
    !(analisis.ambitoSecundario.id === 'decision' && analisis.intencion.id === 'eleccion')
  ) {
    etiquetas.push(analisis.ambitoSecundario.etiqueta);
  }
  etiquetas.push(analisis.intencion.etiqueta);

  const titulo =
    mode === 'yo'
      ? 'Orientación sobre tu pregunta'
      : destinatario && destinatario !== 'esta persona'
        ? `Orientación sobre la pregunta de ${destinatario}`
        : 'Orientación sobre la pregunta';

  const resumenCorto = `${senalSimbolica} (${analisis.ambito.etiqueta.toLowerCase()}): ${capFirst(
    ARCANO_PERFILES[pulso.ancla.id].enfoques[analisis.ambito.id]
  )}.`;

  return {
    analisis,
    titulo,
    etiquetas,
    senalSimbolica,
    parrafos: [ensurePeriod(parrafo1), ensurePeriod(parrafo2)],
    pasoConcreto,
    notaCuidado,
    resumenCorto
  };
}
