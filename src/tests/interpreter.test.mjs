import test from 'node:test';
import assert from 'node:assert/strict';
import { ARCANOS, ARCANOS_MAP } from '../data/arcanos.js';
import { AMBITOS, ARCANO_PERFILES } from '../data/enfoques.js';
import { TIRADAS, generarLectura } from '../js/interpreter.js';
import { analizarPregunta } from '../js/questionAnalyzer.js';

test('contiene exactamente los 22 arcanos mayores del 0 al 21', () => {
  assert.equal(ARCANOS.length, 22);
  for (let i = 0; i < 22; i += 1) {
    const arcano = ARCANOS_MAP.get(i);
    assert.ok(arcano, `Falta el arcano con id ${i}`);
    assert.ok(arcano.nombre.length > 0);
    assert.ok(arcano.ecoPoetico.length > 0);
    assert.ok(arcano.svg.includes('<'), `Falta SVG en ${arcano.nombre}`);
  }
});

test('todos los 22 arcanos tienen perfiles temáticos completos', () => {
  const domainKeys = Object.keys(AMBITOS);
  for (let i = 0; i < 22; i += 1) {
    const perfil = ARCANO_PERFILES[i];
    assert.ok(perfil, `Falta perfil temático para arcano ${i}`);
    assert.ok(['activo', 'pausa', 'ajuste'].includes(perfil.ritmo));
    assert.ok(['favorable', 'cautela', 'transformacion'].includes(perfil.inclinacion));
    assert.ok(perfil.pasoPractico.yo.length > 15);
    assert.ok(perfil.pasoPractico.otro.length > 15);
    for (const key of domainKeys) {
      assert.ok(
        perfil.enfoques[key] && perfil.enfoques[key].length > 20,
        `Falta enfoque "${key}" en arcano ${i}`
      );
    }
  }
});

test('ofrece exactamente 3 opciones de tirada (1, 2 y 3 cartas)', () => {
  assert.equal(TIRADAS.length, 3);
  assert.deepEqual(
    TIRADAS.map((t) => t.cantidad),
    [1, 2, 3]
  );
});

test('genera interpretaciones válidas para cada arcano y cada posición en modos "yo" y "otro"', () => {
  for (const arcano of ARCANOS) {
    for (const mode of ['yo', 'otro']) {
      const r1 = generarLectura({
        spreadId: 'esencia-1',
        cards: [arcano.id],
        mode,
        recipientName: mode === 'otro' ? 'Lucía' : '',
        question: '¿Qué necesito ver hoy?'
      });
      assert.equal(r1.cartasInterpretadas.length, 1);
      assert.ok(r1.cartasInterpretadas[0].textoPrincipal.length > 40);
      assert.ok(r1.sintesis.cuerpo.length > 40);
      assert.ok(r1.orientacionPregunta);
      assert.equal(r1.orientacionPregunta.parrafos.length, 2);
      assert.ok(r1.textoCompartible.includes(arcano.nombre));

      const second = (arcano.id + 5) % 22;
      const r2 = generarLectura({
        spreadId: 'contraste-2',
        cards: [arcano.id, second],
        mode,
        recipientName: mode === 'otro' ? 'Mateo' : ''
      });
      assert.equal(r2.cartasInterpretadas.length, 2);
      assert.equal(r2.orientacionPregunta, null);
      assert.ok(r2.sintesis.cuerpo.includes(arcano.nombre));
      assert.ok(r2.sintesis.cuerpo.includes(ARCANOS_MAP.get(second).nombre));

      const third = (arcano.id + 11) % 22;
      const r3 = generarLectura({
        spreadId: 'camino-3',
        cards: [arcano.id, second, third],
        mode,
        recipientName: mode === 'otro' ? 'Camila' : '',
        question: '¿Me conviene aceptar ese nuevo trabajo o quedarme aquí?'
      });
      assert.equal(r3.cartasInterpretadas.length, 3);
      assert.ok(r3.orientacionPregunta);
      assert.equal(r3.orientacionPregunta.analisis.ambito.id, 'trabajo');
      assert.equal(r3.orientacionPregunta.analisis.intencion.id, 'eleccion');
      assert.ok(r3.sintesis.resumenBreve.includes(ARCANOS_MAP.get(third).nombre));
    }
  }
});

test('analiza ámbitos, intenciones, alternativas y notas de cuidado con precisión', () => {
  const qTrabajo = analizarPregunta('¿Debería aceptar el ascenso o cambiar de empresa?');
  assert.equal(qTrabajo.ambito.id, 'trabajo');
  assert.equal(qTrabajo.intencion.id, 'eleccion');
  assert.deepEqual(qTrabajo.alternativas, ['aceptar el ascenso', 'cambiar de empresa']);

  const qVinculo = analizarPregunta('¿Cómo mejorar la relación con mi pareja?');
  assert.equal(qVinculo.ambito.id, 'vinculos');
  assert.equal(qVinculo.intencion.id, 'accion');
  assert.equal(qVinculo.alternativas, null);

  const qDinero = analizarPregunta('¿Es buen momento para invertir mis ahorros?');
  assert.equal(qDinero.ambito.id, 'dinero');
  assert.equal(qDinero.intencion.id, 'tiempo');

  const qCreatividad = analizarPregunta('¿Por qué estoy bloqueado para escribir mi libro?');
  assert.equal(qCreatividad.ambito.id, 'creatividad');
  assert.equal(qCreatividad.intencion.id, 'comprension');

  const qChip = analizarPregunta('¿Qué necesito ver o entender hoy?');
  assert.equal(qChip.ambito.id, 'general');
  assert.equal(qChip.intencion.id, 'comprension');
  assert.equal(qChip.alternativas, null);

  const qAnsiosa = analizarPregunta('¿Me va a ir mal en el examen?');
  assert.equal(qAnsiosa.ambito.id, 'trabajo');
  assert.equal(qAnsiosa.intencion.id, 'pronostico');
  assert.equal(qAnsiosa.tonoAnsioso, true);

  const qMedica = analizarPregunta('¿Qué pasará con este síntoma médico?');
  assert.equal(qMedica.requiereNotaCuidado, true);
});

test('genera orientación específica con alternativas y nota tranquila cuando aplica', () => {
  const lectura = generarLectura({
    spreadId: 'camino-3',
    cards: [4, 18, 1],
    mode: 'yo',
    question: '¿Debería aceptar la oferta nueva o seguir en mi trabajo actual?'
  });

  const o = lectura.orientacionPregunta;
  assert.ok(o);
  assert.equal(o.titulo, 'Orientación sobre tu pregunta');
  assert.match(o.senalSimbolica, /Favorable si cuidas primero el freno/i);
  assert.match(o.parrafos[0], /El Emperador/);
  assert.match(o.parrafos[0], /La Luna/);
  assert.match(o.parrafos[0], /El Mago/);
  assert.match(o.parrafos[1], /aceptar la oferta nueva/);
  assert.match(o.parrafos[1], /seguir en mi trabajo actual/);
  assert.match(o.parrafos[1], /recursos e iniciativa/);
  assert.deepEqual(o.etiquetas, ['Trabajo y proyectos', 'Decisión']);
  assert.ok(lectura.textoCompartible.includes('Orientación sobre tu pregunta'));

  const lecturaAnsiosa = generarLectura({
    spreadId: 'esencia-1',
    cards: [17],
    mode: 'yo',
    question: '¿Me va a ir mal en el examen?'
  });
  assert.ok(lecturaAnsiosa.orientacionPregunta.notaCuidado);
  assert.match(lecturaAnsiosa.orientacionPregunta.notaCuidado, /tranquilidad/i);
});

test('rechaza cartas duplicadas o cantidad incorrecta de cartas', () => {
  assert.throws(() =>
    generarLectura({
      spreadId: 'camino-3',
      cards: [0, 0, 1],
      mode: 'yo'
    })
  );

  assert.throws(() =>
    generarLectura({
      spreadId: 'contraste-2',
      cards: [1],
      mode: 'yo'
    })
  );
});

test('incluye nota tranquila en cartas intensas', () => {
  const lecturaMuerte = generarLectura({
    spreadId: 'esencia-1',
    cards: [13],
    mode: 'yo'
  });
  assert.ok(lecturaMuerte.cartasInterpretadas[0].notaTranquila);
  assert.match(lecturaMuerte.sintesis.climaConjunto, /mal augurio/i);
});
