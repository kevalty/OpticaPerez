import type { Metadata } from "next";
import Link from "next/link";
import { Icono } from "@/components/icons";

// Pagina de presentacion del sistema (publica y estatica). Desde aqui se entra al login; si ya hay sesion, el login lleva al panel.
export const metadata: Metadata = {
  title: "GestorOptical · Sistema de gestión para ópticas",
  description:
    "GestorOptical: pacientes, turnos, consulta del doctor, ventas, pedidos con seguimiento para el cliente, inventario con fotos, WhatsApp y reportes en un solo lugar.",
  openGraph: {
    title: "GestorOptical · Sistema de gestión para ópticas",
    description: "Todo el trabajo de la óptica, en orden de principio a fin.",
    locale: "es_EC",
    type: "website",
  },
  // Es un sistema interno: no necesita aparecer en buscadores. Cambiar a { index: true } si se quiere publicar.
  robots: { index: false, follow: false },
};

const boton = "inline-flex min-h-12 items-center justify-center rounded-xl px-6 py-3 text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-iris";
const botonPrimario = `${boton} bg-brand text-white shadow-sm hover:bg-brand-dark`;
const botonClaro = `${boton} bg-white text-brand ring-1 ring-brand/20 hover:bg-iris-light/60`;

const NAV = [
  { href: "#que-es", label: "Qué es" },
  { href: "#modulos", label: "Módulos" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#cliente", label: "Para el cliente" },
  { href: "#seguridad", label: "Seguridad" },
];

const MODULOS = [
  { icono: "pacientes", titulo: "Pacientes y turnos", texto: "Registro con cédula o pasaporte, agenda del día, turnos para otra fecha y control de quién espera y quién está en consulta." },
  { icono: "fichas", titulo: "Consulta y fichas médicas", texto: "El doctor atiende desde una pantalla pensada para ir rápido: consulta rápida o ficha completa, Rx, hoja para el laboratorio y certificado listo para imprimir." },
  { icono: "ventas", titulo: "Ventas y abonos", texto: "Venta en una sola pantalla, descuentos controlados, cobro completo o por abonos, saldos pendientes y comprobante. Los cálculos los hace la base de datos." },
  { icono: "pedidos", titulo: "Pedidos y laboratorio", texto: "Cada trabajo avanza paso a paso —enviado a hacer, laboratorio, sede, listo, entregado— y deja registrado quién lo movió y cuándo." },
  { icono: "inventario", titulo: "Inventario con fotos", texto: "Monturas, gafas, lentes e insumos con marca, modelo y color, alertas de stock bajo, historial de movimientos y foto tomada desde el celular." },
  { icono: "whatsapp", titulo: "WhatsApp automático", texto: "Mensajes cuidados al cerrar la venta, cuando el pedido está listo y al entregarlo; recordatorios de turno, saldo, control y cumpleaños." },
  { icono: "reportes", titulo: "Reportes", texto: "Ventas por periodo, producto, tipo, vendedor y método de pago, con descarga en Excel (CSV) y hoja lista para guardar en PDF." },
  { icono: "auditoria", titulo: "Auditoría y seguridad", texto: "Bitácora de quién vio o editó cada dato, revisión automática de seguridad y control de usuarios y permisos por rol." },
];

const PASOS = [
  { n: 1, titulo: "Recepción registra y da turno", texto: "Se registra al paciente y se le da turno al instante o para otro día." },
  { n: 2, titulo: "El doctor atiende", texto: "Abre la consulta, anota la Rx y guarda la ficha; el sistema avisa a recepción." },
  { n: 3, titulo: "Certificado y venta", texto: "Recepción imprime el certificado y registra la venta con su orden de trabajo." },
  { n: 4, titulo: "Seguimiento del pedido", texto: "El cliente recibe su enlace por WhatsApp y ve cómo avanza su pedido." },
  { n: 5, titulo: "Entrega confirmada", texto: "Se toma la foto de la entrega y el cliente confirma que lo recibió bien y conoce su garantía." },
];

const ROLES = [
  { rol: "Recepción", items: ["Registra pacientes y da turnos", "Vende, cobra abonos y saldos", "Mueve los pedidos y toma la foto de la entrega", "Envía los avisos por WhatsApp"] },
  { rol: "Doctor / optometrista", items: ["Ve su agenda y llama al paciente", "Atiende con ficha rápida o completa", "Consulta el historial por paciente", "Sin acceso a ventas ni a dinero"] },
  { rol: "Administrador", items: ["Todo el negocio en un tablero diario", "Productos, precios, stock y fotos", "Reportes y descargas", "Auditoría y revisión de seguridad"] },
];

const SEGURIDAD = [
  { titulo: "Cada persona ve lo suyo", texto: "La recepcionista no lee las fichas clínicas y el doctor no ve ventas. Las reglas viven en la base de datos, no solo en la pantalla." },
  { titulo: "Datos clínicos protegidos", texto: "Conexión cifrada, sesión protegida, cierre automático por inactividad y bloqueo ante intentos fallidos." },
  { titulo: "Todo queda registrado", texto: "Una bitácora que nadie puede borrar guarda quién vio o editó fichas, ventas, pedidos y más." },
  { titulo: "Fotos y archivos privados", texto: "Las fotos de productos, recetas y entregas no son públicas: solo se ven con sesión o con el enlace exclusivo del pedido." },
  { titulo: "Respaldo diario", texto: "Copias automáticas de la información y un plan de recuperación documentado." },
  { titulo: "El cliente solo ve lo suyo", texto: "Su enlace muestra el estado de su pedido; nunca su cédula, correo ni las medidas de su receta." },
];

// Marca propia de la pagina (ojo estilizado). No usa ningun logo de terceros.
function MarcaGO({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="12" fill="#262d7a" />
      <path d="M6 24c4.5-8 11-12 18-12s13.5 4 18 12c-4.5 8-11 12-18 12S10.5 32 6 24z" fill="#fff" />
      <circle cx="24" cy="24" r="7.5" fill="#2f86d6" />
      <circle cx="24" cy="24" r="3.2" fill="#1b1f4b" />
      <circle cx="26.5" cy="21.5" r="1.4" fill="#fff" />
    </svg>
  );
}

function Nombre({ claro = false }: { claro?: boolean }) {
  return (
    <span className="text-xl font-extrabold tracking-tight">
      <span className={claro ? "text-white" : "text-brand"}>Gestor</span>
      <span className={claro ? "text-iris-light" : "text-iris"}>Optical</span>
    </span>
  );
}

function Titulo({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-iris">{etiqueta}</p>
      <h2 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">{titulo}</h2>
      {texto && <p className="mt-3 text-base text-brand-dark/70 sm:text-lg">{texto}</p>}
    </div>
  );
}

// Maqueta ilustrativa (datos inventados) de lo que se ve dentro del sistema.
function VistaPrevia() {
  const filas = [
    { nombre: "María T.", estado: "En espera", color: "bg-amber-100 text-amber-800" },
    { nombre: "Carlos V.", estado: "En consulta", color: "bg-iris-light text-brand" },
    { nombre: "Ana S.", estado: "Atendido", color: "bg-emerald-100 text-emerald-800" },
  ];
  return (
    <div className="relative mx-auto mb-12 w-full max-w-md" aria-hidden="true">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-iris/20 via-iris-light/50 to-transparent blur-2xl" />
      <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-brand/10">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-semibold text-brand">Agenda de hoy</p>
          <span className="rounded-full bg-iris-light px-2.5 py-0.5 text-xs font-semibold text-brand">3 turnos</span>
        </div>
        <ul className="flex flex-col gap-2">
          {filas.map((f) => (
            <li key={f.nombre} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
              <span className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">{f.nombre[0]}</span>
                <span className="text-sm font-medium text-brand-dark">{f.nombre}</span>
              </span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${f.color}`}>{f.estado}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-2xl bg-iris-light/50 p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand/70">Pedido N.º 000123</p>
          <ol className="flex items-center gap-1.5">
            {[true, true, true, true, false].map((hecho, i) => (
              <li key={i} className="flex flex-1 items-center gap-1.5">
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${hecho ? "bg-emerald-600 text-white" : "bg-white text-brand/50 ring-1 ring-brand/15"}`}>{hecho ? "✓" : i + 1}</span>
                {i < 4 && <span className={`h-0.5 flex-1 rounded ${hecho && i < 3 ? "bg-emerald-300" : "bg-brand/15"}`} />}
              </li>
            ))}
          </ol>
          <p className="mt-2 text-sm font-semibold text-emerald-700">Listo para recibir</p>
        </div>
      </div>
      <div className="absolute -bottom-14 -right-2 w-60 rounded-2xl bg-white p-3 shadow-lg ring-1 ring-brand/10 sm:-right-8">
        <div className="flex items-start gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white"><Icono id="whatsapp" className="size-5" /></span>
          <p className="text-xs leading-snug text-brand-dark/80">
            <span className="font-semibold text-brand">¡Buenas noticias!</span> Tu pedido ya está listo y te espera en nuestro local. Pasa cuando gustes.
          </p>
        </div>
      </div>
    </div>
  );
}

// Maqueta del enlace que recibe el cliente.
function VistaCliente() {
  return (
    <div className="mx-auto w-64 rounded-[2.2rem] bg-brand-dark p-2.5 shadow-xl" aria-hidden="true">
      <div className="rounded-[1.7rem] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <MarcaGO className="size-8" />
          <span className="font-mono text-[10px] text-brand-dark/50">Pedido N.º 000123</span>
        </div>
        <div className="rounded-2xl bg-emerald-50 p-3 text-center ring-1 ring-emerald-200">
          <p className="text-[11px] text-brand-dark/60">Hola, María 👋</p>
          <p className="text-base font-bold text-brand">¡Tu pedido está listo!</p>
        </div>
        <ul className="mt-3 flex flex-col gap-2 text-xs">
          {["Enviado a hacer", "En el laboratorio", "Enviado a la sede", "Listo para recibir"].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <span className="flex size-5 items-center justify-center rounded-full bg-emerald-600 text-[10px] font-bold text-white">✓</span>
              <span className="font-medium text-brand-dark">{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-xl bg-iris-light/50 px-3 py-2 text-center text-[11px] font-semibold text-brand">Confirmar mi entrega</div>
      </div>
    </div>
  );
}

export default function Home() {
  const anio = new Date().getFullYear();
  return (
    <div>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-brand focus:shadow">
        Saltar al contenido
      </a>

      {/* Encabezado */}
      <header className="sticky top-0 z-40 border-b border-brand/10 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/" aria-label="GestorOptical, inicio" className="flex shrink-0 items-center gap-2.5">
            <MarcaGO />
            <Nombre />
          </Link>
          <nav aria-label="Secciones" className="hidden items-center gap-1 lg:flex">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-lg px-3 py-2 text-sm font-medium text-brand/80 hover:bg-iris-light/60 hover:text-brand">{n.label}</a>
            ))}
          </nav>
          <Link href="/login" className="inline-flex min-h-11 items-center rounded-xl bg-brand px-5 text-sm font-semibold text-white shadow-sm hover:bg-brand-dark">Ingresar</Link>
        </div>
      </header>

      <main id="contenido">
        {/* Portada */}
        <section className="relative overflow-hidden bg-gradient-to-b from-iris-light/50 via-white to-white">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:pb-28 lg:pt-20">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-brand shadow-sm ring-1 ring-brand/10">
                <span className="size-2 rounded-full bg-emerald-500" /> Sistema de gestión para ópticas
              </p>
              <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-brand sm:text-5xl lg:text-6xl">
                Toda tu óptica, <span className="text-iris">en orden</span> de principio a fin.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-dark/75">
                Un solo sistema para el consultorio, el mostrador y el laboratorio: pacientes, turnos, fichas, ventas, pedidos, inventario y mensajes por WhatsApp. Menos papeles, menos olvidos y clientes mejor informados.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/login" className={botonPrimario}>Ingresar al sistema</Link>
                <a href="#como-funciona" className={botonClaro}>Ver cómo funciona</a>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-brand-dark/70">
                {["Funciona en celular, tablet y computador", "100 % en español", "Datos protegidos"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><span className="text-emerald-600">✓</span>{t}</li>
                ))}
              </ul>
            </div>
            <VistaPrevia />
          </div>
        </section>

        {/* Qué es */}
        <section id="que-es" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo
              etiqueta="Qué es"
              titulo="GestorOptical: tu óptica en un solo sistema"
              texto="Reúne en un solo lugar lo que antes estaba en cuadernos, hojas sueltas y mensajes: cada paciente, cada consulta, cada venta y cada pedido, con su historial."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icono: "fichas", titulo: "Consultorio", texto: "El doctor atiende con la ficha digital del paciente, su historial ordenado por fecha y la hoja RX lista para el laboratorio." },
                { icono: "ventas", titulo: "Mostrador", texto: "Recepción da turnos, vende, cobra por abonos y entrega, siempre con el saldo y el estado a la vista." },
                { icono: "whatsapp", titulo: "Comunicación", texto: "El cliente recibe mensajes amables y un enlace para seguir su pedido, sin tener que llamar para preguntar." },
              ].map((c) => (
                <article key={c.titulo} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-brand/10">
                  <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-iris-light text-brand"><Icono id={c.icono} className="size-8" /></span>
                  <h3 className="text-xl font-semibold text-brand">{c.titulo}</h3>
                  <p className="mt-2 leading-relaxed text-brand-dark/70">{c.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Módulos */}
        <section id="modulos" className="scroll-mt-20 bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo etiqueta="Módulos" titulo="Todo lo que necesita la óptica" texto="Cada pieza trabaja con las demás: lo que se registra una vez aparece donde hace falta." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MODULOS.map((m) => (
                <article key={m.titulo} className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand/10 transition hover:-translate-y-1 hover:shadow-md hover:ring-iris/50">
                  <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-iris-light text-brand transition group-hover:bg-brand group-hover:text-white"><Icono id={m.icono} className="size-7" /></span>
                  <h3 className="font-semibold text-brand">{m.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-dark/70">{m.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cómo funciona */}
        <section id="como-funciona" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo etiqueta="Cómo funciona" titulo="Del primer turno a la entrega" texto="Así acompaña el sistema a una persona desde que llega hasta que recibe sus lentes." />
            <ol className="grid gap-5 md:grid-cols-5">
              {PASOS.map((p) => (
                <li key={p.n} className="relative rounded-3xl bg-slate-50 p-6 ring-1 ring-brand/10">
                  <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">{p.n}</span>
                  <h3 className="font-semibold text-brand">{p.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-dark/70">{p.texto}</p>
                </li>
              ))}
            </ol>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {ROLES.map((r) => (
                <article key={r.rol} className="rounded-3xl bg-gradient-to-b from-iris-light/50 to-white p-7 ring-1 ring-brand/10">
                  <h3 className="text-lg font-semibold text-brand">{r.rol}</h3>
                  <ul className="mt-3 flex flex-col gap-2.5 text-sm text-brand-dark/80">
                    {r.items.map((i) => (
                      <li key={i} className="flex gap-2.5"><span className="mt-0.5 text-emerald-600">✓</span>{i}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Para el cliente */}
        <section id="cliente" className="scroll-mt-20 overflow-hidden bg-brand py-20 text-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-iris-light">Para el cliente</p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Sabe siempre cómo va su pedido</h2>
              <p className="mt-4 text-lg leading-relaxed text-white/80">
                Al cerrar la venta, el cliente recibe un mensaje de WhatsApp con un enlace exclusivo. Sin crear cuentas ni contraseñas, ve en qué paso está su pedido, cuándo estará listo y dónde retirarlo.
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-white/90">
                {["Aviso cuando su pedido está en el laboratorio, en camino y listo", "Foto de cómo se le entrega su pedido", "Confirmación de recepción y condiciones de su garantía, desde su celular o en la óptica"].map((t) => (
                  <li key={t} className="flex gap-3"><span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[11px] font-bold text-brand-dark">✓</span>{t}</li>
                ))}
              </ul>
              <p className="mt-6 rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/85">
                ¿Eres cliente y tienes un pedido? Usa el enlace que te enviamos por WhatsApp: es personal y solo muestra tu pedido.
              </p>
            </div>
            <VistaCliente />
          </div>
        </section>

        {/* Seguridad */}
        <section id="seguridad" className="scroll-mt-20 bg-white py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Titulo etiqueta="Seguridad" titulo="La información de tus pacientes, bien cuidada" texto="Los datos de salud y de venta son sensibles. El sistema se diseñó para protegerlos desde el primer día." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {SEGURIDAD.map((s) => (
                <article key={s.titulo} className="rounded-3xl bg-slate-50 p-6 ring-1 ring-brand/10">
                  <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm"><Icono id="auditoria" className="size-6" /></span>
                  <h3 className="font-semibold text-brand">{s.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-dark/70">{s.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Llamado final */}
        <section className="bg-gradient-to-b from-iris-light/50 to-white py-20">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-brand sm:text-4xl">¿Listo para empezar el día?</h2>
            <p className="mt-3 text-lg text-brand-dark/70">Ingresa con tu usuario para ver tu agenda, tus pedidos y todo lo de hoy.</p>
            <div className="mt-8 flex justify-center">
              <Link href="/login" className={botonPrimario}>Ingresar al sistema</Link>
            </div>
          </div>
        </section>
      </main>

      {/* Pie */}
      <footer className="bg-brand-dark py-12 text-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <MarcaGO className="size-10" />
              <Nombre claro />
            </div>
            <p className="mt-3 max-w-md text-sm text-white/60">Sistema de gestión para ópticas: consultorio, mostrador, laboratorio e inventario en un solo lugar.</p>
          </div>
          <Link href="/login" className={`${boton} bg-white text-brand hover:bg-iris-light`}>Ingresar al sistema</Link>
        </div>
        <div className="mx-auto mt-10 max-w-6xl border-t border-white/10 px-4 pt-6 text-xs text-white/50 sm:px-6">
          <p>© {anio} GestorOptical. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
