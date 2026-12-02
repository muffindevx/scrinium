// The landing page in two languages. English is the default and lives at the root; Spanish lives
// under /es/. Every text the page shows is here, so both versions always say the same thing.

export type Lang = "en" | "es"

export const LANGS: Lang[] = ["en", "es"]

const en = {
  htmlLang: "en",
  title: "Scrinium · Your code's business rules, explained",
  description:
    "Scrinium reads your repository on your machine, writes each decision in the code as a rule with the line that applies it, and warns you when the code changes.",
  nav: { label: "Sections", how: "How it works", who: "Who it's for", install: "Install", home: "Scrinium, home" },
  switchLabel: "Leer en español",
  switchShort: "ES",
  hero: {
    eyebrow: "Fewer guesses. More context.",
    titleStart: "Your code's business rules, ",
    titleAccent: "explained.",
    lede: "Who approves an order. When a discount applies. What happens if a payment fails. Scrinium finds those decisions in your code and explains them with the exact line that applies them.",
    see: "See how it works",
    install: "Install on your machine",
    ticks: ["Local by default", "Cites the line", "No account, no cloud"],
  },
  card: {
    label: "Example: a line of code and the rule Scrinium writes from it",
    arrow: "Scrinium reads it and writes it as one sentence",
    ruleLabel: "Business rule",
    rule: ["", "Pro", " customers get ", "15%", " off orders of ", "€100", " or more."],
    cite: "discount.ts · line 41",
    caption: "Every rule cites the line that applies it. No citation, no rule.",
  },
  story: {
    eyebrow: "How it works",
    title: "One rule, from start to finish.",
    steps: [
      {
        title: "Reads your code, on your machine",
        text: "Scrinium walks the repository and finds where it decides: conditions, thresholds, tables, validations. Your code stays on your machine, unless you choose an external provider to write the rules.",
      },
      {
        title: "Writes the rule, with its citation",
        text: "A model, local or yours, writes each decision as a sentence the whole team understands, and ties it to the exact line. If the sentence's number is not in the code, the proposal is dropped.",
      },
      {
        title: "A person decides",
        text: "Proposals land in an inbox, the urgent ones first: money, permissions and security. You confirm or discard. What you confirm becomes a verified rule.",
      },
      {
        title: "Warns you when the code changes",
        text: "If someone raises the threshold from 100 to 150, the verified rule is flagged for review, and scrinium check says so in CI before the merge.",
      },
    ],
    labels: ["Reads", "Writes", "You decide", "Watches"],
    stepOf: ["Step", "of 4"],
    found: ["2 decisions", "found in"],
    ruleLabel: "Business rule",
    proposed: "Proposed",
    verified: "✓ Verified",
    changed: "⚠ Its code changed",
    rule: ["Pro customers get 15% off orders of ", "€100", " or more."],
    cite: "discount.ts · line 41",
    ok: "Correct",
    no: "Discard",
    ci: "✗ 1 verified rule changed its value: 100 → 150",
  },
  promises: {
    eyebrow: "What you can expect",
    title: "Built to be trusted.",
    items: [
      {
        title: "Your code, where you decide",
        text: "With a model on your machine, your code never leaves it. If you choose an external provider, the code goes to that provider, and only for the projects that allow it. Isolated mode rules it out entirely.",
      },
      {
        title: "Any model",
        text: "It comes with two models ready to use. For better rules, use a larger one on your machine or your own API key.",
      },
      {
        title: "Nothing without a citation",
        text: "Every rule points to the line that applies it. If its number is not in the code, the proposal never reaches the inbox.",
      },
      {
        title: "You decide",
        text: "The model proposes; a person confirms. Only what is confirmed counts as a verified rule and is exported to the repository.",
      },
    ],
  },
  audience: {
    eyebrow: "Who it's for",
    title: "One rule. The whole team on the same page.",
    eng: {
      who: "For engineering",
      title: "Less archaeology on every change.",
      text: ["Before you touch a file, you know which rules it decides and which processes it runs through. So do your coding agents: ", " gives them the repository's rules, telling verified ones apart from proposals."],
      ticks: ["Every rule leads back to its line", " in CI"],
    },
    product: {
      who: "For product and tech leads",
      title: "Decisions you can explain.",
      text: "What the product does, in sentences you can read without opening the code. And when a change moves a threshold, release notes with the rules that changed.",
      ticks: ["Plain sentences, not code snippets", "The technical detail, one click away"],
    },
  },
  start: {
    title: "The rules already exist. Now they make sense too.",
    try: "Try it in five minutes, with no model, no GPU and no network:",
    small: ["Creates a sample shop with three verified rules, changes one on a branch and shows ", " catching it."],
    install: "How to install it",
  },
  foot: { tag: "Your code's business rules, explained.", links: "Links", top: "Back to top ↑" },
}

const es: typeof en = {
  htmlLang: "es",
  title: "Scrinium · Las reglas de negocio de tu código, explicadas",
  description:
    "Scrinium lee tu repositorio en tu equipo, escribe cada decisión del código como una regla con la línea que la aplica, y avisa cuando el código cambia.",
  nav: { label: "Secciones", how: "Cómo funciona", who: "Para quién", install: "Instalar", home: "Scrinium, inicio" },
  switchLabel: "Read in English",
  switchShort: "EN",
  hero: {
    eyebrow: "Menos suposiciones. Más contexto.",
    titleStart: "Las reglas de negocio de tu código, ",
    titleAccent: "explicadas.",
    lede: "Quién aprueba un pedido. Cuándo vale un descuento. Qué pasa si un pago falla. Scrinium encuentra esas decisiones en tu código y las explica con la línea exacta que las aplica.",
    see: "Ver cómo funciona",
    install: "Instalar en tu equipo",
    ticks: ["Local por defecto", "Con cita a la línea", "Sin cuenta ni nube"],
  },
  card: {
    label: "Ejemplo: una línea de código y la regla que Scrinium escribe a partir de ella",
    arrow: "Scrinium lo lee y lo escribe en una frase",
    ruleLabel: "Regla de negocio",
    rule: ["Los clientes ", "Pro", " tienen un ", "15 %", " de descuento en pedidos de ", "100 €", " o más."],
    cite: "discount.ts · línea 41",
    caption: "Cada regla cita la línea que la aplica. Sin cita, no hay regla.",
  },
  story: {
    eyebrow: "Cómo funciona",
    title: "Una regla, de principio a fin.",
    steps: [
      {
        title: "Lee tu código, en tu equipo",
        text: "Scrinium recorre el repositorio y encuentra dónde decide: condiciones, umbrales, tablas, validaciones. El código no sale de tu máquina, salvo que elijas un proveedor externo para escribir las reglas.",
      },
      {
        title: "Escribe la regla, con su cita",
        text: "Un modelo, local o el tuyo, redacta cada decisión como una frase que entiende todo el equipo, y la ata a la línea exacta. Si el número de la frase no está en el código, la propuesta no entra.",
      },
      {
        title: "Una persona decide",
        text: "Las propuestas llegan a una bandeja, lo urgente primero: dinero, permisos y seguridad. Confirmas o descartas. Lo que confirmas queda como regla verificada.",
      },
      {
        title: "Avisa cuando el código cambia",
        text: "Si alguien sube el umbral de 100 a 150, la regla verificada se marca para revisar, y scrinium check lo dice en la integración continua antes de fusionar.",
      },
    ],
    labels: ["Lee", "Escribe", "Decides", "Vigila"],
    stepOf: ["Paso", "de 4"],
    found: ["2 decisiones", "encontradas en"],
    ruleLabel: "Regla de negocio",
    proposed: "Propuesta",
    verified: "✓ Verificada",
    changed: "⚠ Su código cambió",
    rule: ["Los clientes Pro tienen un 15 % de descuento en pedidos de ", "100 €", " o más."],
    cite: "discount.ts · línea 41",
    ok: "Correcta",
    no: "Descartar",
    ci: "✗ 1 regla verificada cambió de valor: 100 → 150",
  },
  promises: {
    eyebrow: "Lo que puedes esperar",
    title: "Hecho para fiarse de él.",
    items: [
      {
        title: "Tu código, donde tú decidas",
        text: "Con un modelo en tu equipo, el código no sale de él. Si eliges un proveedor externo, el código va a ese proveedor, y solo en los proyectos que lo permitan. El modo aislado lo impide del todo.",
      },
      {
        title: "Cualquier modelo",
        text: "Viene con dos modelos listos para usar. Si quieres mejores reglas, usa uno más grande en tu equipo o tu propia API key.",
      },
      {
        title: "Nada sin cita",
        text: "Cada regla apunta a la línea que la aplica. Si su número no está en el código, la propuesta no entra en la bandeja.",
      },
      {
        title: "Tú decides",
        text: "El modelo propone; una persona confirma. Solo lo confirmado cuenta como regla verificada y se exporta al repositorio.",
      },
    ],
  },
  audience: {
    eyebrow: "Para quién",
    title: "Una misma regla. Todo el equipo en la misma página.",
    eng: {
      who: "Para ingeniería",
      title: "Menos arqueología en cada cambio.",
      text: ["Antes de tocar un archivo, sabes qué reglas decide y qué procesos atraviesa. Tus agentes de código también: ", " les da las reglas del repositorio, separando las verificadas de las propuestas."],
      ticks: ["Cada regla vuelve a su línea", " en la integración continua"],
    },
    product: {
      who: "Para producto y liderazgo técnico",
      title: "Decisiones que se pueden explicar.",
      text: "Lo que hace el producto, en frases que se leen sin abrir el código. Y cuando un cambio mueve un umbral, notas de versión con las reglas que cambiaron.",
      ticks: ["Frases claras, no fragmentos de código", "El detalle técnico, a un clic"],
    },
  },
  start: {
    title: "Las reglas ya existen. Ahora también se entienden.",
    try: "Pruébalo en cinco minutos, sin modelo, sin GPU y sin red:",
    small: ["Crea una tienda de ejemplo con tres reglas verificadas, cambia una en una rama y muestra a ", " detectándolo."],
    install: "Cómo instalarlo",
  },
  foot: { tag: "Las reglas de negocio de tu código, explicadas.", links: "Enlaces", top: "Volver arriba ↑" },
}

export const TEXT: Record<Lang, typeof en> = { en, es }

/** The page of a language: English at the root, the others under their code. */
export function pathFor(lang: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "")
  return lang === "en" ? `${base}/` : `${base}/${lang}/`
}
