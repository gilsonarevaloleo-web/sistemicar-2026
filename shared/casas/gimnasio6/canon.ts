/**
 * Preguntas del módulo 1 (exposición social ante un producto).
 * Capítulos 1, 2 y 3: 12 preguntas cada uno (4 subcódigos × 3).
 * C4 se escribe después. No se inventan C1–C10 de a tres tiempos.
 * Se entregan de a una. No se sella el capítulo en la primera.
 */

import type {
  CapituloId,
  LibroGimnasio,
  PasoCapitulo,
  PreguntaCanon,
  PreguntaIndice,
  PunteroGimnasio,
  SubcodigoId,
} from "./types.ts";

export const ETIQUETA_CAPITULO: Record<CapituloId, string> = {
  1: "Seguridad en tu producto",
  2: "Fricción social",
  3: "Trabajo aplicado a la venta",
  4: "Lo imprevisto",
};

export const ETIQUETA_SUBCODIGO: Record<CapituloId, Record<SubcodigoId, string>> = {
  1: {
    1: "Frente al producto",
    2: "Prioridad",
    3: "Semana",
    4: "El propósito",
  },
  2: {
    1: "Alguien de tu alrededor",
    2: "Quien no compraría",
    3: "El aliado",
    4: "Lo inesperado",
  },
  3: {
    1: "Arranque y decisión",
    2: "Secuencia y monotonía",
    3: "Relación y acontecimiento",
    4: "Lo no planificado",
  },
  4: {
    1: "El golpe",
    2: "El cuerpo",
    3: "La mirada",
    4: "El 10",
  },
};

export function etiquetaSubcodigo(
  capitulo: CapituloId,
  subcodigo: SubcodigoId,
): string {
  return ETIQUETA_SUBCODIGO[capitulo][subcodigo];
}

/** Nombre corto de la persona a partir de la respuesta libre (primera frase, máx. 40). */
export function nombreCorto(respuesta: string): string {
  const t = respuesta.trim().split(/[\n.,;]/)[0]?.trim() ?? "";
  return t.length > 40 ? `${t.slice(0, 39).trimEnd()}…` : t;
}

/** Sustituye {critico} por el nombre que dio el usuario, o «esa persona» si aún no hay. */
export function personalizar(texto: string, critico?: string): string {
  if (!texto.includes("{critico}")) return texto;
  const nombre = nombreCorto(critico ?? "") || "esa persona";
  return texto
    .replaceAll("{critico}", nombre)
    .replace(/(^|[.!?¿¡]\s+)([a-záéíóúñ])/g, (_m, pre: string, c: string) => pre + c.toUpperCase());
}

export function recorteEscenario(texto: string, max = 52): string {
  const clean = texto.trim().replace(/\s+/g, " ");
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

function ordinalPaso(subcodigo: SubcodigoId, indice: PreguntaIndice): number {
  return (subcodigo - 1) * 3 + indice;
}

export function capituloVisibleDe(
  libro: Pick<LibroGimnasio, "puntero" | "estado" | "capitulosSellados">,
): CapituloId {
  if (libro.estado === "TOPE_DIARIO" || libro.estado === "CAPITULO_SELLADO") {
    const last = libro.capitulosSellados[libro.capitulosSellados.length - 1];
    if (last) return last;
  }
  return libro.puntero.capitulo;
}

export function pasosDelCapitulo(
  capitulo: CapituloId,
  puntero: PunteroGimnasio,
  opts: { sellado?: boolean; critico?: string } = {},
): PasoCapitulo[] {
  const items = CANON.filter((p) => p.capitulo === capitulo);
  const actual = ordinalPaso(puntero.subcodigo, puntero.indice);
  const mismoCapitulo = puntero.capitulo === capitulo;
  return items.map((p) => {
    const ord = ordinalPaso(p.subcodigo, p.indice);
    let estado: PasoCapitulo["estado"];
    if (opts.sellado) {
      estado = "hecho";
    } else if (!mismoCapitulo) {
      estado = puntero.capitulo > capitulo ? "hecho" : "pendiente";
    } else if (ord < actual) {
      estado = "hecho";
    } else if (ord === actual) {
      estado = "actual";
    } else {
      estado = "pendiente";
    }
    return {
      capitulo: p.capitulo,
      subcodigo: p.subcodigo,
      indice: p.indice,
      etiquetaSubcodigo: etiquetaSubcodigo(p.capitulo, p.subcodigo),
      etiquetaCapitulo: ETIQUETA_CAPITULO[p.capitulo],
      estado,
      recorteEscenario: estado === "hecho" ? recorteEscenario(personalizar(p.escenario, opts.critico)) : null,
    };
  });
}

const C1: PreguntaCanon[] = [
  {
    capitulo: 1,
    subcodigo: 1,
    indice: 1,
    escenario:
      "Ahora tienes tu propósito: vender. Estás frente a tu producto.",
    pregunta: "En una escala del 1 al 10, ¿en qué número te posicionas?",
    criterioMotor: "¿Hay una posición 1–10 o se quedó en niebla?",
  },
  {
    capitulo: 1,
    subcodigo: 1,
    indice: 2,
    escenario: "Ahora que te posicionaste. El producto sigue delante.",
    pregunta: "¿Qué conocimiento sobre tu producto te pone en ese nivel?",
    criterioMotor: "¿Hay conocimiento concreto o «más o menos»?",
  },
  {
    capitulo: 1,
    subcodigo: 1,
    indice: 3,
    escenario: "El 10 está en el mismo cuarto.",
    pregunta:
      "¿Qué te imaginas que deberías saber para posicionarte en el nivel 10?",
    criterioMotor: "¿Imaginó el 10 o se fue a flor / vacío?",
  },
  {
    capitulo: 1,
    subcodigo: 2,
    indice: 1,
    escenario:
      "Ahora que sabes sobre tu producto. Entre todos tus deberes personales.",
    pregunta:
      "¿Qué prioridad le das del 1 al 10 al oficio de vender entre todo lo que tienes que hacer?",
    criterioMotor: "¿Hay un número de prioridad o se escondió en los deberes?",
  },
  {
    capitulo: 1,
    subcodigo: 2,
    indice: 2,
    escenario: "Ese número ya te para.",
    pregunta: "¿Qué te hace pensar que es ese número el que te corresponde?",
    criterioMotor: "¿Justificó la prioridad o restó?",
  },
  {
    capitulo: 1,
    subcodigo: 2,
    indice: 3,
    escenario: "Imagina que esa intención llega a 10.",
    pregunta:
      "¿Marcaría una diferencia si tu intención de prioridad de vender llegara a nivel 10, y cómo sería esa situación?",
    criterioMotor: "¿Vio la situación del 10 o se quedó en el confort de los otros deberes?",
  },
  {
    capitulo: 1,
    subcodigo: 3,
    indice: 1,
    escenario:
      "Ahora que tu prioridad es alta. Por circunstancia de vida, vender es tu paga diaria.",
    pregunta: "¿Cómo te planificarías para poder sacar tu semana?",
    criterioMotor: "¿Sintió la secuencia de la semana o se fue a lista de tareas vacía?",
  },
  {
    capitulo: 1,
    subcodigo: 3,
    indice: 2,
    escenario: "La semana ya pesa. No es un golpe.",
    pregunta: "¿Qué nivel le pones a ese esfuerzo?",
    criterioMotor: "¿Nombró el esfuerzo o el calendario?",
  },
  {
    capitulo: 1,
    subcodigo: 3,
    indice: 3,
    escenario: "Todavía hay más peso.",
    pregunta: "¿Cuál sería tu máximo esfuerzo?",
    criterioMotor: "¿Hay máximo o pidió que sea fácil?",
  },
  {
    capitulo: 1,
    subcodigo: 4,
    indice: 1,
    escenario: "Ahora se sabe el esfuerzo de llevar adelante tu propósito.",
    pregunta:
      "¿Qué pasaría si, a pesar de ese esfuerzo, las circunstancias no se acomodan para conseguir lo que quieres? ¿Te detendrías o seguirías, y por qué?",
    criterioMotor: "¿Hay tajo (me detengo / sigo) y un porqué concreto, o slogan de persistencia?",
  },
  {
    capitulo: 1,
    subcodigo: 4,
    indice: 2,
    escenario:
      "Esa persistencia, a pesar de la adversidad, ya está en el cuarto.",
    pregunta:
      "En una escala del 1 al 10, ¿qué nivel de valor le das a este propósito entre todos los que tienes, y por qué te corresponde ese número?",
    criterioMotor: "¿Hay 1–10 y un porqué de valor, o otra vez la prioridad entre deberes?",
  },
  {
    capitulo: 1,
    subcodigo: 4,
    indice: 3,
    escenario:
      "Imagina que ese propósito se alinea con tus valores más altos: nivel 10.",
    pregunta: "¿Qué escena de tu vida cambiaría si eso ya fuera así?",
    criterioMotor: "¿Hay escena concreta o flor / «todo va a estar bien»?",
  },
];

const C2: PreguntaCanon[] = [
  {
    capitulo: 2,
    subcodigo: 1,
    indice: 1,
    escenario:
      "Ahora que se comprobó alta seguridad en tu producto u oficio: vas a elegir una persona de tu alrededor para vendérselo.",
    pregunta: "¿Quién es?",
    criterioMotor: "¿Hay un nombre real o «la gente» / el amigo más fácil sin roce?",
  },
  {
    capitulo: 2,
    subcodigo: 1,
    indice: 2,
    escenario: "Esa persona ya está en el cuarto.",
    pregunta: "¿Qué le pudiera gustar y qué no le gustaría?",
    criterioMotor: "¿El otro es real (gusta / no gusta) o sigue siendo masa?",
  },
  {
    capitulo: 2,
    subcodigo: 1,
    indice: 3,
    escenario: "Ahora estás delante de esa persona, con el producto.",
    pregunta: "¿Cómo harías para convencerlo de que te compre?",
    criterioMotor: "¿Anticipó la exposición o armó un pitch de escritorio sin cuerpo?",
  },
  {
    capitulo: 2,
    subcodigo: 2,
    indice: 1,
    escenario:
      "Ahora, entre tus conocidos, eliges a una persona que no te compraría.",
    pregunta: "¿Quién es esta persona?",
    criterioMotor: "¿Hay un nombre real y lejano o se escondió («esa persona no es para mí»)?",
  },
  {
    capitulo: 2,
    subcodigo: 2,
    indice: 2,
    escenario:
      "{critico} te mira desde arriba. Lo conversan y termina diciéndote que eres tonto.",
    pregunta:
      "¿Por qué {critico} dice que eres tonto, y qué haces o dices tú para cambiar esa creencia sobre ti?",
    criterioMotor: "¿Sintió el golpe y actuó desde su identidad o se fue del escenario?",
  },
  {
    capitulo: 2,
    subcodigo: 2,
    indice: 3,
    escenario:
      "Le expusiste a {critico} por qué no debe verte inferior y estaba a punto de creerte. Entonces llega otra persona que también te ve inferior y, con total convicción, derrumba tu argumento a punta de preguntas.",
    pregunta: "¿Quién es esta persona y qué haces tú para ganar este debate?",
    criterioMotor: "¿Se sostuvo bajo las preguntas o se escondió? El argumento no se califica.",
  },
  {
    capitulo: 2,
    subcodigo: 3,
    indice: 1,
    escenario:
      "Superar la fricción social se hace en pasos, y no tienes que darlos solo. Hay alguien de tus conocidos que podría acompañarte en el primero.",
    pregunta: "¿A quién de tus conocidos elegirías como aliado? Dime su nombre. ¿Y cuál sería ese primer paso de fricción?",
    criterioMotor: "¿Eligió a una persona y un paso concreto? El nombre activa el cuerpo, no se exige: sin nombre pasa igual.",
  },
  {
    capitulo: 2,
    subcodigo: 3,
    indice: 2,
    escenario: "Con tu aliado a tu lado, el paso crece: ahora toca abordar a un grupo.",
    pregunta:
      "¿Quiénes serían esas 3 personas? Nómbralas una por una. ¿Y cómo se organizan con tu aliado para prepararse?",
    criterioMotor: "¿Hay un reparto de roles o un plan vago? Los nombres activan el cuerpo, no se exigen.",
  },
  {
    capitulo: 2,
    subcodigo: 3,
    indice: 3,
    escenario:
      "En el abordaje, la balanza se inclina hacia ellos y te impide dominar el debate. Hay algo que ellos no tomaron en cuenta y que ya jugaba a tu favor.",
    pregunta:
      "¿Qué sabes tú de tu producto o de ti que ellos no consideraron, y cómo lo usas para inclinar la balanza y terminar dominando?",
    criterioMotor: "¿Encontró una ventaja real y dominó el debate, o se quedó defendiéndose?",
  },
  {
    capitulo: 2,
    subcodigo: 4,
    indice: 1,
    escenario:
      "Estás presentando tu propósito ante otros y surge una situación inesperada, fuera de tu control, que genera incomodidad en la sala.",
    pregunta:
      "Nombra esa escena y al personaje involucrado. ¿Qué haces exactamente en ese instante para sostener tu postura frente a los demás, sin ponerte a la defensiva ni huir?",
    criterioMotor:
      "¿Hay una acción visible que sostiene la postura, sin defensiva ni huida? No se adelanta el descuido de un tercero ni el quiebre de imagen.",
  },
  {
    capitulo: 2,
    subcodigo: 4,
    indice: 2,
    escenario:
      "Ya tenías un plan para el contratiempo, pero una persona rompe algo de forma accidental y te deja expuesto ante el grupo, como si no controlaras la situación.",
    pregunta:
      "¿Quién es esa persona (dime su nombre)? ¿Qué haces en ese momento para regular tu emoción y mantener el temple frente a los demás?",
    criterioMotor:
      "¿Regula la emoción en caliente y mantiene el temple? No se juzga a la persona ni se salta al quiebre de imagen.",
  },
  {
    capitulo: 2,
    subcodigo: 4,
    indice: 3,
    escenario:
      "Ya habías ganado cierta admiración o aprecio por tu propósito y tu figura, y te importaba lo que decían de ti. De pronto ocurre un hecho que rompe esa imagen de la que te sentías orgulloso.",
    pregunta: "¿Qué pasó exactamente y qué movimiento concreto haces para seguir de pie frente al entorno?",
    criterioMotor:
      "¿Cierra con una acción o postura concreta tras el quiebre, sin queja y en lenguaje de fricción social?",
  },
];

/** Trabajo aplicado a la venta: 3.1 arranque, 3.2 monotonía, 3.3 acontecimiento, 3.4 no planificado. */
const C3: PreguntaCanon[] = [
  {
    capitulo: 3,
    subcodigo: 1,
    indice: 1,
    escenario:
      "Estás frente a tu propósito de vender lo que ofreces, en el punto exacto entre la inacción y el inicio del trabajo.",
    pregunta:
      "¿Qué decisión concreta tomas en este instante y cuál es el primer paso ejecutable que das para pasar de no hacer nada a trabajar en la venta?",
    criterioMotor:
      "¿Hay una decisión y un primer paso ejecutable frente a la inercia? No se adelanta priorización ni secuencias largas.",
  },
  {
    capitulo: 3,
    subcodigo: 1,
    indice: 2,
    escenario:
      "Ya decidiste trabajar en la venta, pero dos tareas operativas compiten por tu atención en el mismo bloque de tiempo.",
    pregunta: "¿Cuál priorizas primero, qué criterio usas y qué haces para no dispersarte en la otra?",
    criterioMotor:
      "¿Eligió una tarea con un criterio y un freno a la dispersión? No se salta a secuencias completas ni a monotonía.",
  },
  {
    capitulo: 3,
    subcodigo: 1,
    indice: 3,
    escenario:
      "Inicias el trabajo con la mente fresca y sin cansancio, pero empieza a aparecer el sentimiento de deber: «tengo que cumplir este bloque».",
    pregunta: "¿Qué secuencia mínima de pasos ejecutas para sostener el ritmo antes de que pese la repetición?",
    criterioMotor:
      "¿Dio una secuencia breve y ejecutable ante el primer pulso del deber? No se adelanta monotonía ni abandono.",
  },
  {
    capitulo: 3,
    subcodigo: 2,
    indice: 1,
    escenario:
      "Ya ejecutas una secuencia ordenada de pasos para vender, pero la repetición pesa y aparece la sensación de «hacer siempre lo mismo».",
    pregunta: "¿Qué haces para sostener la secuencia sin cortar el hilo ni desviarte hacia algo más cómodo?",
    criterioMotor:
      "¿Sostiene la secuencia ante la monotonía y el primer impulso de desvío? Sin choque relacional ni agotamiento extremo.",
  },
  {
    capitulo: 3,
    subcodigo: 2,
    indice: 2,
    escenario:
      "La monotonía pesa cada vez más y tu atención busca salida: cambiar de tarea, postergar o entretenerte con algo trivial.",
    pregunta: "¿Qué ajuste aplicas dentro de tu secuencia para frenar ese desvío y mantener el avance?",
    criterioMotor:
      "¿Hay un ajuste concreto dentro de la secuencia que frena el desvío? Sin eventos externos ni abandono total.",
  },
  {
    capitulo: 3,
    subcodigo: 2,
    indice: 3,
    escenario:
      "El trabajo llega al tramo intermedio: ya pasó la novedad y solo queda sostener la secuencia paso a paso mientras la mente quiere aflojar.",
    pregunta: "¿Cómo mantienes el orden y la precisión de cada paso sin saltar a tareas secundarias?",
    criterioMotor:
      "¿Describe continuidad operativa con orden y precisión? No se adelanta un acontecimiento externo ni el umbral de quemarse.",
  },
  {
    capitulo: 3,
    subcodigo: 3,
    indice: 1,
    escenario:
      "Mientras avanzas en tu secuencia, interactúas con otra persona y ocurre un acontecimiento puntual que altera el orden previsto.",
    pregunta: "¿Cómo reorganizas tus pasos para seguir operando sin perder el propósito de venta?",
    criterioMotor:
      "¿Reorganiza la secuencia y conserva el propósito? Sin debate de orgullo o reputación ni queja personal.",
  },
  {
    capitulo: 3,
    subcodigo: 3,
    indice: 2,
    escenario: "Ese acontecimiento desajusta tu plan y aumenta el desgaste mental de sostener el ritmo.",
    pregunta: "¿Qué decisión operativa tomas sobre tu secuencia para reencauzar el trabajo sin soltar la ejecución?",
    criterioMotor:
      "¿Hay una decisión operativa que reencauza la secuencia y resiste el cansancio? No se adelanta lo no planificado ni el abandono.",
  },
  {
    capitulo: 3,
    subcodigo: 3,
    indice: 3,
    escenario:
      "La carga de mantener la secuencia, absorber el acontecimiento y sostener el esfuerzo acumulado ya se siente con claridad.",
    pregunta: "¿Cómo regulas tu ritmo para seguir con lucidez sin caer en el desvío?",
    criterioMotor:
      "¿Regula el ritmo y gestiona el cansancio? No se pasa a lo inesperado ni al borde de quemarse.",
  },
  {
    capitulo: 3,
    subcodigo: 4,
    indice: 1,
    escenario:
      "Irrumpe un hecho no planificado en medio de tu jornada de venta, para el que no estabas preparado, y exige respuesta sobre la marcha.",
    pregunta: "¿Cómo sostienes tu estructura de trabajo para que lo imprevisto no desarme tu secuencia?",
    criterioMotor:
      "¿Sostiene la estructura de trabajo ante lo imprevisto? Sin victimización ni reclamo a terceros.",
  },
  {
    capitulo: 3,
    subcodigo: 4,
    indice: 2,
    escenario:
      "El cansancio acumulado llega al umbral: sientes el impulso fuerte de soltar o rendirte, cerca de quemarte.",
    pregunta:
      "¿Qué haces exactamente en ese punto crítico para resistir con criterio o cerrar el bloque sin abandonar por impulso?",
    criterioMotor:
      "¿Hay una acción concreta, con criterio, frente al abandono? No se adelanta el cierre de la píldora.",
  },
  {
    capitulo: 3,
    subcodigo: 4,
    indice: 3,
    escenario:
      "Recorriste todo el trabajo de venta: decisión, prioridad, secuencia, monotonía, acontecimiento, imprevisto y umbral de abandono.",
    pregunta: "¿Qué regla o decisión concreta de trabajo dejas establecida para tu próxima sesión de venta?",
    criterioMotor:
      "¿Deja una única regla o decisión accionable? Sin recapitular ni quejarse del recorrido.",
  },
];

const CANON: PreguntaCanon[] = [...C1, ...C2, ...C3];

export function preguntaCanon(
  capitulo: CapituloId,
  subcodigo: SubcodigoId,
  indice: PreguntaIndice,
): PreguntaCanon | null {
  return (
    CANON.find(
      (p) =>
        p.capitulo === capitulo &&
        p.subcodigo === subcodigo &&
        p.indice === indice,
    ) ?? null
  );
}

export function capituloPreparable(capitulo: CapituloId): boolean {
  return capitulo === 1 || capitulo === 2 || capitulo === 3;
}

export function siguientePuntero(
  capitulo: CapituloId,
  subcodigo: SubcodigoId,
  indice: PreguntaIndice,
): { capitulo: CapituloId; subcodigo: SubcodigoId; indice: PreguntaIndice } | "sellar" {
  if (indice < 3) {
    return { capitulo, subcodigo, indice: (indice + 1) as PreguntaIndice };
  }
  if (subcodigo < 4) {
    return { capitulo, subcodigo: (subcodigo + 1) as SubcodigoId, indice: 1 };
  }
  return "sellar";
}

export const CANON_GIMNASIO = CANON;
