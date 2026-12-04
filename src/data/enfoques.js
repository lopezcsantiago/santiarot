/**
 * Perfiles simbólicos y lentes temáticas para los 22 Arcanos Mayores.
 * Todas las frases de `enfoques` están redactadas en forma neutral/impersonal
 * para encajar con naturalidad tanto en autolectura («Para mí») como al leer
 * para otra persona.
 */

export const AMBITOS = {
  vinculos: {
    id: 'vinculos',
    etiqueta: 'Vínculos y afectos',
    enContexto: 'en este vínculo'
  },
  trabajo: {
    id: 'trabajo',
    etiqueta: 'Trabajo y proyectos',
    enContexto: 'en lo laboral o en este proyecto'
  },
  dinero: {
    id: 'dinero',
    etiqueta: 'Dinero y recursos',
    enContexto: 'en lo económico y material'
  },
  decision: {
    id: 'decision',
    etiqueta: 'Decisión y cambio',
    enContexto: 'frente a este cambio o elección'
  },
  bienestar: {
    id: 'bienestar',
    etiqueta: 'Bienestar y calma',
    enContexto: 'en el plano emocional y el cuidado personal'
  },
  creatividad: {
    id: 'creatividad',
    etiqueta: 'Creatividad e ideas',
    enContexto: 'en este proceso creativo'
  },
  general: {
    id: 'general',
    etiqueta: 'Mirada general',
    enContexto: 'en esta situación'
  }
};

export const ARCANO_PERFILES = {
  0: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'abrirse sin prejuicios ni mochilas de historias anteriores, dejando que el vínculo respire con espontaneidad y sin forzar etiquetas',
      trabajo: 'animarse a explorar una ruta nueva, aprender sobre la marcha o probar un enfoque fresco sin esperar a tener todo garantizado',
      dinero: 'revisar gastos impulsivos y abrirse a ideas nuevas de ingreso, cuidando mantener un mínimo de respaldo antes de saltar',
      decision: 'darse permiso para empezar algo distinto sin exigirse tener resueltos los próximos diez pasos antes de dar el primero',
      bienestar: 'aligerar la carga mental, soltar el perfeccionismo y recuperar curiosidad y aire fresco en la rutina diaria',
      creatividad: 'jugar, bocetar y experimentar sin censura interna, priorizando el impulso genuino antes que el resultado pulido',
      general: 'mirar la situación con ojos nuevos y animarse a dar un primer paso liviano y sincero'
    },
    pasoPractico: {
      yo: 'Haz una prueba pequeña y sin presión hoy mismo en lugar de seguir dándole vueltas en la cabeza.',
      otro: 'Sugiérele dar un primer paso pequeño y reversible para probar el terreno sin exigirse certezas totales.'
    }
  },
  1: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'tomar la iniciativa con claridad y palabras honestas, expresando lo que se siente en lugar de esperar a que la otra persona adivine',
      trabajo: 'confiar en las habilidades propias y pasar del plan a la acción concreta: ya hay recursos suficientes sobre la mesa',
      dinero: 'usar el ingenio práctico para ordenar recursos, negociar con claridad o poner en valor una habilidad que ya existe',
      decision: 'asumir el papel activo en la elección; el resultado depende más del foco y la iniciativa propia que de la suerte externa',
      bienestar: 'redirigir la energía dispersa hacia un solo hábito pequeño y alcanzable que devuelva sensación de agencia',
      creatividad: 'bajar la idea a materia concreta hoy: empezar el primer borrador, prototipo o pieza con las herramientas disponibles',
      general: 'poner manos a la obra con foco, combinando claridad mental y los recursos que ya están disponibles'
    },
    pasoPractico: {
      yo: 'Elige una sola acción concreta que dependa 100% de ti y llévala a cabo en las próximas 24 horas.',
      otro: 'Invítale a identificar una habilidad o recurso que ya tiene a mano y usarlo hoy en un paso puntual.'
    }
  },
  2: {
    ritmo: 'pausa',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'escuchar más allá de las palabras superficiales y dar espacio antes de reaccionar; hay matices que se comprenden mejor en calma',
      trabajo: 'observar el contexto completo, investigar en silencio y no mostrar todas las cartas antes de tener información clara',
      dinero: 'revisar la letra chica con discreción y evitar decisiones financieras apresuradas mientras falten datos',
      decision: 'no decidir por presión externa hoy: conviene hacer una pausa, escuchar la corazonada propia y esperar a que aparezca lo que aún no se ve',
      bienestar: 'bajar estímulos, respetar la necesidad de silencio y prestar atención a lo que el cuerpo y las emociones ya señalan',
      creatividad: 'dejar incubar las ideas en calma, anotar sueños o intuiciones y no forzar la producción antes de tiempo',
      general: 'observar en silencio, confiar en la intuición serena y no apurar respuestas que todavía están madurando'
    },
    pasoPractico: {
      yo: 'Antes de actuar o responder, date un rato en silencio y anota qué te dice tu primera intuición sin filtro.',
      otro: 'Aconséjale tomarse un respiro sin apuro: observar un par de días más traerá una pista que hoy todavía no está visible.'
    }
  },
  3: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'nutrir el afecto con calidez, gestos cotidianos y cuidado mutuo, recordando recibir tanto como se da',
      trabajo: 'hacer crecer un proyecto de forma orgánica y constante, cuidando la calidad, el disfrute y el ambiente de trabajo',
      dinero: 'cultivar estabilidad y bienestar material con paciencia, invirtiendo en lo que realmente suma calidad de vida',
      decision: 'inclinarse por la opción que se sienta más fértil, sostenible y viva a mediano plazo, no solo la más exigente',
      bienestar: 'volver al cuerpo y a los sentidos: descansar bien, disfrutar lo cotidiano y tratarse con hospitalidad',
      creatividad: 'una etapa muy fértil para gestar ideas y crear con placer, dejando que el proyecto crezca sin rigidez excesiva',
      general: 'cuidar con paciencia lo que se quiere ver florecer y darse permiso para disfrutar el proceso'
    },
    pasoPractico: {
      yo: 'Dedica tiempo hoy a nutrir esto con cuidado real y haz algo concreto que te haga sentir bien físicamente.',
      otro: 'Recuérdale cuidar su propia energía primero y darle cariño constante a lo que quiere ver crecer.'
    }
  },
  4: {
    ritmo: 'ajuste',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'aclarar expectativas, compromisos y límites sanos para construir seguridad y confianza mutua sin rigidez',
      trabajo: 'organizar prioridades, definir metas claras y sostener estructura; buen momento para consolidar posición o liderazgo',
      dinero: 'armar presupuesto, poner orden en cuentas y priorizar estabilidad y previsibilidad sobre riesgos innecesarios',
      decision: 'evaluar qué opción ofrece bases más sólidas y sostenibles, definiendo reglas claras antes de comprometerse',
      bienestar: 'ordenar rutinas básicas (horarios, descanso y límites con el tiempo) para recuperar sensación de piso firme',
      creatividad: 'darle calendario y estructura a la inspiración para que el proyecto avance con constancia y no quede solo en ganas',
      general: 'ordenar prioridades, establecer límites claros y construir una base sólida paso a paso'
    },
    pasoPractico: {
      yo: 'Escribe tres prioridades claras (o un límite concreto que necesites decir) y sostén ese orden esta semana.',
      otro: 'Sugiérele aterrizar el tema en un plan simple con pasos claros y decir «no» a lo que hoy solo dispersa.'
    }
  },
  5: {
    ritmo: 'ajuste',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'revisar valores compartidos, acuerdos honestos y si el vínculo responde a deseos genuinos o a mandatos externos',
      trabajo: 'apoyarse en formación, buenas prácticas o el consejo de alguien con más experiencia antes de reinventar la rueda',
      dinero: 'optar por caminos probados, asesoramiento confiable y decisiones prudentes alineadas con objetivos de largo plazo',
      decision: 'contrastar la elección con los principios propios y consultar a una persona de criterio sereno que conozca el terreno',
      bienestar: 'distinguir qué exigencias son genuinas y cuáles son costumbres heredadas que hoy pesan de más',
      creatividad: 'estudiar referentes, pulir el oficio o compartir el proceso en comunidad para enriquecer la voz propia',
      general: 'volver a los valores esenciales, apoyarse en una buena guía y cuestionar rutinas que solo se siguen por inercia'
    },
    pasoPractico: {
      yo: 'Conversa el tema con alguien cuyo criterio respetes o revisa qué principio tuyo es innegociable aquí.',
      otro: 'Invítale a contrastar esta duda con sus propios valores y, si ayuda, pedir orientación a alguien con experiencia.'
    }
  },
  6: {
    ritmo: 'ajuste',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'afinidad, encuentro sincero y elegir al otro (y a uno mismo) desde la honestidad y no desde la duda',
      trabajo: 'elegir un proyecto o colaboración alineado con el deseo real; las alianzas funcionan mejor cuando hay coherencia mutua',
      dinero: 'decidir en qué vale la pena invertir energía y recursos según prioridades reales, evitando dispersarse entre dos metas opuestas',
      decision: 'elegir con conciencia plena, aceptando que comprometerse con un camino implica soltar la fantasía de no renunciar a nada',
      bienestar: 'alinear lo que se piensa, lo que se siente y lo que se hace para reducir el desgaste de la contradicción interna',
      creatividad: 'elegir el proyecto que más entusiasmo genuino despierta y comprometerse con esa línea en lugar de dejar varias a medias',
      general: 'tomar una postura sincera desde el corazón y los propios valores, soltando la indecisión de quedar a medias'
    },
    pasoPractico: {
      yo: 'Nombra en voz alta qué opción te da más paz y coherencia interna, y da un paso concreto para comprometerte con ella.',
      otro: 'Ayúdale a revisar qué opción resuena con su deseo auténtico y no solo con cumplir expectativas ajenas.'
    }
  },
  7: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'definir hacia dónde quieren avanzar juntos y evitar empujar a velocidades distintas sin conversar el rumbo',
      trabajo: 'empuje, progreso visible y tomar el volante de un objetivo ambicioso con foco y determinación',
      dinero: 'avanzar con disciplina hacia una meta financiera concreta sin distraerse con gastos impulsivos en el camino',
      decision: 'un escenario favorable para moverse y tomar las riendas siempre que el destino esté claro antes de acelerar',
      bienestar: 'canalizar tensiones internas hacia movimiento saludable y acción dirigida en lugar de pelear contra las emociones',
      creatividad: 'sacar el proyecto adelante con determinación, manteniendo un ritmo constante hasta cruzar la siguiente meta',
      general: 'tomar las riendas con foco, coordinar fuerzas opuestas y avanzar con determinación hacia un rumbo claro'
    },
    pasoPractico: {
      yo: 'Define el objetivo exacto de las próximas dos semanas y elimina una distracción que hoy te frena.',
      otro: 'Anímale a fijar una sola dirección clara y avanzar con constancia sin desgastarse en frentes secundarios.'
    }
  },
  8: {
    ritmo: 'ajuste',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'buscar reciprocidad real entre lo que se da y lo que se recibe, hablando con franqueza serena y sin reproches acumulados',
      trabajo: 'evaluar hechos objetivos, contratos, responsabilidades y méritos con claridad; conviene dejar acuerdos bien claros por escrito',
      dinero: 'poner cuentas en claro, revisar números reales sin maquillarlos y tomar decisiones equilibradas y responsables',
      decision: 'poner pros y contras sobre la mesa con total honestidad, eligiendo lo más justo y coherente a largo plazo',
      bienestar: 'soltar la autocrítica severa y buscar un balance realista entre exigencia personal y descanso',
      creatividad: 'editar con mirada lúcida, recortar lo que sobra y buscar equilibrio entre forma y fondo sin dureza excesiva',
      general: 'mirar los hechos con objetividad serena, asumir la parte propia y restablecer el equilibrio'
    },
    pasoPractico: {
      yo: 'Haz una lista honesta de hechos (no suposiciones) y revisa qué acuerdo o equilibrio necesita ajustarse.',
      otro: 'Sugiérele mirar los hechos concretos con calma y buscar un trato justo donde también cuide sus propias necesidades.'
    }
  },
  9: {
    ritmo: 'pausa',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'respetar la necesidad de espacio personal para pensar con claridad, sin confundir una pausa sana con desconexión definitiva',
      trabajo: 'trabajar con concentración profunda, revisar el propósito del camino actual y no apresurarse por presión del entorno',
      dinero: 'adoptar una postura sobria y reflexiva, priorizando lo esencial y evitando compras o compromisos por impulso',
      decision: 'tomarse un tiempo a solas para escuchar el criterio propio antes de responder; la claridad llega al bajar el ruido externo',
      bienestar: 'necesidad genuina de retiro tranquilo, silencio y descanso mental para recargar energía',
      creatividad: 'un proceso íntimo de maduración y pulido personal, ideal para investigar o crear sin buscar aplauso inmediato',
      general: 'bajar el ritmo, tomar distancia del ruido externo y confiar en el siguiente paso que ya se ilumina con claridad'
    },
    pasoPractico: {
      yo: 'Reserva un bloque sin pantallas ni opiniones ajenas para escribir qué quieres realmente en el próximo paso.',
      otro: 'Recuérdale que pedir tiempo para pensar con calma es válido y que no hace falta resolver todo de golpe.'
    }
  },
  10: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'un giro o nueva etapa en el vínculo que pide adaptarse al cambio y evitar repetir dinámicas viejas',
      trabajo: 'cambio de escenario, oportunidad imprevista o giro de ciclo que premia la flexibilidad y la rapidez de adaptación',
      dinero: 'movimiento cambiante en ingresos o gastos; conviene aprovechar las buenas rachas con previsión y mantener margen de ajuste',
      decision: 'circunstancias que ya están en movimiento: más que controlar todo, conviene acompañar el cambio con cintura y buen criterio',
      bienestar: 'recordar que las rachas difíciles también giran y pasan, cuidando el centro propio mientras el entorno se mueve',
      creatividad: 'aprovechar coincidencias, cambios de aire e ideas inesperadas para romper rutinas creativas repetitivas',
      general: 'aceptar el cambio de ciclo, soltar la rigidez y aprovechar el movimiento nuevo sin repetir viejos patrones'
    },
    pasoPractico: {
      yo: 'Detecta qué reacción repetitiva sueles tener en situaciones parecidas y prueba responder de una forma distinta esta vez.',
      otro: 'Invítale a mantenerse flexible ante el cambio que viene y a detectar la oportunidad que abre este giro.'
    }
  },
  11: {
    ritmo: 'ajuste',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'sostener conversaciones intensas con paciencia, ternura y firmeza, sin reaccionar desde el orgullo ni el impulso',
      trabajo: 'constancia serena y templanza frente a retos exigentes; se logra más con persistencia tranquila que forzando a golpes',
      dinero: 'autocontrol amable con los impulsos y paciencia para sostener una estrategia ordenada en el tiempo',
      decision: 'decidir desde la calma y la confianza propia, sin dejarse arrastrar por la impaciencia ni por el miedo',
      bienestar: 'tratar las emociones intensas (cansancio, rabia o vulnerabilidad) con compasión en lugar de exigirse aguantar todo en silencio',
      creatividad: 'disciplina amable y constancia apasionada para sostener un proyecto que pide tiempo y corazón',
      general: 'afrontar el reto con valentía tranquila, paciencia firme y trato amable hacia uno mismo'
    },
    pasoPractico: {
      yo: 'Aborda el siguiente paso con calma constante, cuidando no desgastarte intentando forzar resultados en un solo día.',
      otro: 'Recuérdale que su paciencia y firmeza amable son su mayor ventaja ahora; no necesita dureza para avanzar.'
    }
  },
  12: {
    ritmo: 'pausa',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'dejar de forzar una reacción inmediata y mirar el vínculo desde el lugar de la otra persona para destrabar el punto muerto',
      trabajo: 'una demora temporal que invita a replantear la estrategia en lugar de seguir empujando con el mismo método que no destraba',
      dinero: 'pausar movimientos grandes o gastos apresurados y revisar el plan desde un ángulo distinto antes de comprometer fondos',
      decision: 'suspender el apuro y cambiar el enfoque: mirar el dilema desde otro ángulo revelará una opción que aún no se veía',
      bienestar: 'soltar la pelea contra lo que hoy no depende de uno y aceptar una pausa consciente para bajar la tensión',
      creatividad: 'dar la vuelta completa al enfoque o dejar reposar la pieza para destrabar soluciones inesperadas',
      general: 'frenar el forcejeo, aceptar una pausa útil y mirar el asunto completamente desde otra perspectiva'
    },
    pasoPractico: {
      yo: 'Cuestiona tu supuesto principal sobre este tema («¿y si lo mirara al revés?») antes de volver a empujar.',
      otro: 'Sugiérele pausar la insistencia por unos días y mirar el problema desde un ángulo totalmente distinto.'
    }
  },
  13: {
    ritmo: 'ajuste',
    inclinacion: 'transformacion',
    enfoques: {
      vinculos: 'cerrar una etapa o dinámica desgastada con honestidad para permitir una transformación real o una despedida limpia',
      trabajo: 'el final de un ciclo, rol o manera de trabajar que ya cumplió su tiempo y abre espacio limpio para reinventarse',
      dinero: 'cortar gastos, compromisos o hábitos económicos agotados para sanear y empezar una etapa más limpia',
      decision: 'soltar primero lo que ya terminó antes de intentar construir lo nuevo encima de lo viejo',
      bienestar: 'permitirse el alivio de despedir hábitos, expectativas o culpas viejas que ya ocupan demasiado espacio',
      creatividad: 'descartar borradores o formas agotadas sin apego para dar paso a una etapa creativa más auténtica',
      general: 'reconocer con honestidad qué ciclo ya se cumplió y soltarlo para dar paso a una renovación real'
    },
    pasoPractico: {
      yo: 'Identifica una cosa concreta (hábito, pendiente o expectativa) que ya cumplió su ciclo y dalo por cerrado hoy.',
      otro: 'Acompáñale con serenidad a nombrar qué parte de esta etapa ya terminó para que el cambio se sienta como espacio limpio.'
    }
  },
  14: {
    ritmo: 'pausa',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'diálogo sereno, paciencia mutua y búsqueda de acuerdos que integren las necesidades de ambos sin irse a extremos',
      trabajo: 'ritmo sostenible, cooperación fluida y combinar paciencia con constancia para obtener resultados duraderos',
      dinero: 'administración equilibrada y moderada: ni restricción asfixiante ni desorden, sino medida justa y constante',
      decision: 'buscar un punto medio o una transición gradual en lugar de elegir desde el «todo o nada»',
      bienestar: 'sanación paulatina, descanso reparador y volver a un ritmo cotidiano más amable y equilibrado',
      creatividad: 'combinar influencias distintas con paciencia hasta encontrar el tono justo de la obra',
      general: 'evitar extremos, respetar los tiempos naturales de maduración y cultivar un equilibrio sereno'
    },
    pasoPractico: {
      yo: 'Busca hoy el punto medio: combina un paso práctico pequeño con un espacio real de calma y descanso.',
      otro: 'Sugiérele evitar decisiones de todo o nada y apostar por un ajuste gradual y sostenible.'
    }
  },
  15: {
    ritmo: 'ajuste',
    inclinacion: 'transformacion',
    enfoques: {
      vinculos: 'revisar con sinceridad si hay apegos, celos, dependencia o dinámicas de control que estén restando libertad al afecto',
      trabajo: 'observar si el miedo económico, la sobrecarga o la necesidad de aprobación atan a un entorno o exigencia desgastante',
      dinero: 'cuidado con deudas impulsivas, compras para calmar ansiedad o decisiones movidas solo por miedo a la escasez',
      decision: 'verificar si la elección nace de un deseo genuino o de miedo, culpa o una comodidad difícil de soltar',
      bienestar: 'mirar de frente un hábito absorbente o pensamiento recurrente sin culpa, recordando que siempre existe margen para soltarlo',
      creatividad: 'desbloquear la autocensura o el miedo al juicio y canalizar esa intensidad hacia una expresión más libre y honesta',
      general: 'detectar qué apego, miedo o hábito quita libertad y dar un paso firme para recuperar el propio criterio'
    },
    pasoPractico: {
      yo: 'Nombra sin culpa qué miedo o apego te tiene enganchado aquí y haz una acción pequeña que te devuelva libertad.',
      otro: 'Invítale a revisar con honestidad dónde siente que cedió su libertad y recordarle que tiene margen real para elegir distinto.'
    }
  },
  16: {
    ritmo: 'activo',
    inclinacion: 'transformacion',
    enfoques: {
      vinculos: 'una verdad necesaria que sale a la luz o la caída de una apariencia que ya no se sostenía; hablar claro libera tensión acumulada',
      trabajo: 'una sacudida en un plan o estructura inestable que obliga a sincerarse y reconstruir sobre bases mucho más reales',
      dinero: 'revisar imprevistos o supuestos poco realistas cuanto antes para ordenar las bases sin sostener ilusiones',
      decision: 'dejar caer un plan que ya cruje por todos lados en lugar de parcharlo; sincerarse ahora ahorra desgaste futuro',
      bienestar: 'soltar la máscara de «todo está perfecto» y admitir lo que realmente duele o incomoda trae un alivio profundo',
      creatividad: 'romper el molde anterior de golpe para reconstruir una propuesta más honesta, directa y viva',
      general: 'aceptar la caída de una ilusión o expectativa poco sólida y aprovechar esa claridad para reconstruir sobre terreno real'
    },
    pasoPractico: {
      yo: 'Deja de sostener una apariencia que ya pesa y pon sobre la mesa la verdad más simple y directa de la situación.',
      otro: 'Acompáñale con calma: recuérdale que lo que se sacude es una estructura vencida, no su valor personal, y que ahora puede reconstruir más honestamente.'
    }
  },
  17: {
    ritmo: 'pausa',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'una etapa de alivio, transparencia y confianza renovada donde mostrarse con naturalidad fortalece el vínculo',
      trabajo: 'recuperar la inspiración y el sentido de propósito; el rumbo está alineado aunque el resultado madure paso a paso',
      dinero: 'un panorama más despejado y sereno, con buenas perspectivas al combinar optimismo realista y constancia cotidiana',
      decision: 'una buena señal de rumbo hacia la opción que devuelva calma, autenticidad y sentido a futuro',
      bienestar: 'un momento reparador después del desgaste que invita a soltar el estado de alerta y confiar en la recuperación',
      creatividad: 'claridad inspiradora y conexión auténtica con lo que se desea expresar y compartir con otros',
      general: 'confiar en el rumbo, soltar la alerta constante y cuidar con calma la ilusión que se renueva'
    },
    pasoPractico: {
      yo: 'Baja la guardia un momento y haz una acción sencilla que mantenga viva esa dirección que hoy te ilusiona.',
      otro: 'Transmítele tranquilidad: va por buen rumbo y ser fiel a su autenticidad es lo que más le ayuda ahora.'
    }
  },
  18: {
    ritmo: 'pausa',
    inclinacion: 'cautela',
    enfoques: {
      vinculos: 'evitar suponer lo que la otra persona piensa en medio de malentendidos; aclarar con preguntas suaves en lugar de llenar silencios con miedo',
      trabajo: 'piezas todavía poco claras o información incompleta que invitan a verificar datos antes de comprometerse o sacar conclusiones',
      dinero: 'evitar firmar o gastar a ciegas; revisar detalles ocultos y esperar a tener números completamente transparentes',
      decision: 'mientras el panorama siga borroso, evitar decisiones drásticas, dar pasos cortos y confirmar hechos concretos primero',
      bienestar: 'distinguir entre intuición real y ansiedad nocturna que agranda las sombras; descansar bien despeja la mirada',
      creatividad: 'un terreno riquísimo para la imaginación, los sueños y la poesía, cuidando no enredarse en dudas sobre la propia valía',
      general: 'caminar despacio mientras despeja la niebla, contrastar suposiciones con hechos reales y no decidir desde el miedo'
    },
    pasoPractico: {
      yo: 'Separa en dos columnas qué es un hecho comprobado y qué es una suposición del miedo antes de sacar conclusiones.',
      otro: 'Aconséjale no sacar conclusiones apresuradas hoy: verificar un dato concreto o esperar a que baje la niebla aclarará mucho.'
    }
  },
  19: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'claridad afectiva, calidez, alegría compartida y permiso para disfrutar sin rodeos ni juegos ocultos',
      trabajo: 'visibilidad positiva, buenos resultados, acuerdos claros y reconocimiento merecido por el esfuerzo hecho',
      dinero: 'un panorama claro y favorable para ordenar, prosperar y disfrutar frutos concretos con transparencia',
      decision: 'una señal luminosa y despejada hacia lo que trae vitalidad, franqueza y alegría sencilla',
      bienestar: 'recuperación de energía, ánimo claro y el recordatorio de celebrar también lo que ya está funcionando bien',
      creatividad: 'un momento ideal para mostrar la obra, compartir ideas con entusiasmo y confiar en la propia luz',
      general: 'avanzar con transparencia, confiar en la claridad actual y disfrutar sin culpa de lo que ya brilla'
    },
    pasoPractico: {
      yo: 'Habla con franqueza abierta y permítete mostrar o celebrar hoy un avance concreto sin minimizarlo.',
      otro: 'Anímale a confiar en la claridad que tiene enfrente, mostrarse con naturalidad y celebrar lo que ya marcha bien.'
    }
  },
  20: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'perdón, conversaciones definitorias o la posibilidad de renovar un acuerdo dejando atrás viejos reproches',
      trabajo: 'un llamado vocacional claro, una evaluación decisiva o el regreso de una oportunidad importante que pide respuesta firme',
      dinero: 'pasar en limpio cuentas pendientes y tomar decisiones maduras basadas en lo aprendido de experiencias previas',
      decision: 'dejar de postergar y responder con libertad a ese llamado que insiste para abrir una etapa renovada',
      bienestar: 'soltar culpas antiguas y perdonarse errores pasados para levantarse más liviano y presente',
      creatividad: 'dar el paso de sacar a la luz o retomar ese proyecto que viene llamando desde hace tiempo',
      general: 'integrar lo aprendido, soltar reproches viejos y responder con decisión a la nueva etapa que llama'
    },
    pasoPractico: {
      yo: 'Responde hoy a esa decisión o pendiente que ya sabes que te llama, soltando la culpa por no haberlo hecho antes.',
      otro: 'Invítale a cerrar cuentas con errores pasados y animarse a responder al cambio que siente con tanta claridad.'
    }
  },
  21: {
    ritmo: 'activo',
    inclinacion: 'favorable',
    enfoques: {
      vinculos: 'plenitud, integración y cierre armónico de una etapa para abrir un horizonte más amplio y maduro',
      trabajo: 'culminación exitosa de un proyecto, meta alcanzada o expansión hacia nuevos horizontes y aprendizajes',
      dinero: 'cosecha de esfuerzos sostenidos, cierre ordenado de ciclos económicos y sensación de logro sólido',
      decision: 'cerrar bien la etapa actual y abrirse a un escenario más grande sin miedo al siguiente ciclo',
      bienestar: 'sentirse entero con lo recorrido, reconocer cuánto se creció y cerrar ciclos con gratitud',
      creatividad: 'terminar y compartir la obra completa, soltando el perfeccionismo de último minuto para abrir el próximo ciclo',
      general: 'reconocer lo completado, celebrar el cierre bien hecho y mirar con amplitud el nuevo horizonte que se abre'
    },
    pasoPractico: {
      yo: 'Da el cierre concreto que le falta a esta etapa, reconócelo como un logro real y abre espacio para lo siguiente.',
      otro: 'Recuérdale celebrar lo que ya completó: está listo/a para cerrar bien este capítulo y dar un paso más amplio.'
    }
  }
};
