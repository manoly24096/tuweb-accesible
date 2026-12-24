export type Product = {
  slug: string;
  name: string;
  tag: string;
  audience: string;
  metaTitle: string;
  metaDescription: string;
  description: string;
  origin: string[];
  features: { name: string; detail: string }[];
  // Opcional: sin landing pública, la ficha se muestra sin el botón de demo.
  demoUrl?: string;
  // Opcional: app publicada en Google Play; en la ficha pasa a ser el botón principal.
  playStoreUrl?: string;
  // Opcional: preguntas frecuentes visibles en /software/[slug].
  faqs?: { q: string; a: string }[];
  // Opcional: slug de un artículo del blog que amplía el tema.
  guide?: string;
  // Opcional: secciones de texto propias de la ficha (H2 + párrafos), después de "Origen".
  secciones?: { eyebrow: string; titulo: string; parrafos: string[] }[];
  // Opcional: ícono cuadrado del producto en /public (PNG de 256 px), junto al nombre en la tarjeta y la ficha.
  logo?: string;
  // Opcional: el nombre con su letra de marca, en SVG para fondo claro y para fondo oscuro.
  logoNombre?: { claro: string; oscuro: string; ancho: number; alto: number };
  // Opcional: tema de /whatsapp?tema=... para que el botón abra un mensaje propio de la ficha.
  whatsappTema?: string;
  // Opcional: capturas reales del programa (WebP liviano en /public, con datos de ejemplo).
  // Se muestran en la ficha y en la demo, y van en los datos estructurados.
  capturas?: { src: string; alt: string; ancho: number; alto: number }[];
  // Opcional: video corto del programa (MP4 liviano en /public, sin sonido), primero en la fila de capturas.
  // ancho y alto: medidas del video; si faltan, es vertical de 720x1280.
  // subido: fecha con hora y zona de Perú (2026-12-23T00:00:00-05:00); Google rechaza la fecha sola en uploadDate.
  video?: { src: string; poster: string; titulo: string; descripcion: string; subido: string; duracion: string; ancho?: number; alto?: number };
};

export const products: Product[] = [
  {
    slug: "restaurantsmart",
    name: "RestaurantSmart",
    video: {
      src: "/videos/restaurantsmart.mp4",
      poster: "/videos/restaurantsmart-portada.webp",
      titulo: "Una mesa completa con RestaurantSmart: del pedido al cobro en caja",
      descripcion: "Caso completo en RestaurantSmart, con subtítulos y datos de ejemplo: mesa libre, platos y bebidas, comanda a cocina, pre-cuenta, cobro con Yape, caja del turno y delivery.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT37S",
      ancho: 720,
      alto: 1280,
    },
    logo: "/productos/restaurantsmart.png",
    logoNombre: { claro: "/productos/restaurantsmart-nombre-claro.svg", oscuro: "/productos/restaurantsmart-nombre-oscuro.svg", ancho: 751, alto: 106 },
    tag: "Producto para restaurantes",
    audience: "Restaurantes",
    metaTitle: "Sistema para restaurantes en Lima y Callao | RestaurantSmart",
    metaDescription:
      "Sistema para restaurantes en Lima y Callao: salón, delivery con bot de WhatsApp, caja por turno, crédito corporativo y reportes. Pida su demo.",
    description:
      "El sistema operativo de su restaurante: salón, delivery con bot de WhatsApp, caja, crédito corporativo, reportes y motorizados, todo integrado en un solo panel.",
    origin: [
      "RestaurantSmart nació como el sistema a medida de un restaurante que manejaba pedidos, mesas y caja con cuadernos y grupos de WhatsApp. Hoy es un producto propio, disponible para cualquier restaurante que quiera dejar de operar así.",
      "Un bot de WhatsApp atiende los pedidos de delivery de forma autónoma, calcula montos y genera la comanda de cocina sin que el dueño tenga que estar pendiente de cada mensaje.",
    ],
    features: [
      { name: "Salón", detail: "Mesas, sub-cuentas y combos que se calculan solos. «Enviar a cocina» imprime la comanda directo en la impresora térmica." },
      { name: "Delivery + Bot WhatsApp", detail: "El bot conversa con el cliente, arma el pedido del menú del día, calcula el total con el descuento del combo y manda la comanda a cocina." },
      { name: "Caja", detail: "Apertura, cierre y arqueo por método de pago. Cada cobro de salón, delivery o cobranza entra solo en el turno correcto." },
      { name: "Crédito corporativo", detail: "Empresas con línea de crédito, consumo del mes acumulado y su facturación, sin un Excel aparte de cobranzas." },
      { name: "Reportes", detail: "Utilidad, ventas por canal y los productos que más se mueven, con los números del día listos al cierre." },
      { name: "Motorizados", detail: "Ruta por cercanía, asignación del repartidor y seguimiento en vivo de cada pedido hasta la entrega." },
    ],
    secciones: [
      {
        eyebrow: "Delivery por WhatsApp",
        titulo: "Cómo atiende el bot un pedido de delivery",
        parrafos: [
          "El cliente escribe al WhatsApp del restaurante como si hablara con una persona. Si ya pidió antes, el bot lo saluda por su nombre y le confirma si el pedido va a la misma dirección de la última vez.",
          "Luego le muestra el menú del día, arma el combo con el descuento correcto, le dice el total y le pregunta cómo va a pagar: Yape, efectivo o tarjeta. Así nunca se cobra de más ni de menos por un combo.",
          "Con el pedido confirmado, la comanda se imprime directo en cocina y el pedido queda listo para asignarle un motorizado, sin que nadie del equipo tenga que leer ni transcribir el mensaje.",
        ],
      },
      {
        eyebrow: "En la práctica",
        titulo: "Un turno en su restaurante con RestaurantSmart",
        parrafos: [
          "En el salón, el mesero abre la mesa, separa sub-cuentas si hace falta y envía el pedido a cocina desde el mismo panel. Al mismo tiempo, los pedidos de delivery que toma el bot llegan a la misma cocina, sin un segundo cuaderno.",
          "Cada cobro, sea de una mesa, de un delivery o de una empresa con crédito, entra en el turno de caja con su método de pago. Al cierre, la apertura, el arqueo y las ventas por canal salen del sistema, no de una calculadora.",
        ],
      },
    ],
    demoUrl: "/demos/restaurantsmart",
    faqs: [
      { q: "¿Qué es RestaurantSmart?", a: "Es un sistema de pedidos y gestión para restaurantes en Perú: salón con mesas y sub-cuentas, delivery atendido por un bot de WhatsApp, caja por turno, crédito para clientes corporativos, reportes de ventas y seguimiento de motorizados, todo en un mismo panel." },
      { q: "¿Cómo reciben los pedidos mis clientes?", a: "Por WhatsApp, el canal que ya usan. El bot conversa con el cliente, le muestra el menú del día, arma el pedido con los combos y descuentos correctos, confirma la dirección y el método de pago, y manda la comanda a cocina sin que nadie del equipo tenga que escribir." },
      { q: "¿Los pedidos de salón llegan solos a cocina?", a: "Sí. Desde la mesa se envía el pedido a cocina y la comanda se imprime directo en la impresora térmica, sin transcribir a mano." },
      { q: "¿Cómo se cuadra la caja al final del turno?", a: "Cada cobro de salón, delivery o cobranza corporativa entra solo al turno correcto con su método de pago: efectivo, Yape o tarjeta. La apertura, el cierre y el arqueo salen del sistema, no de una calculadora." },
      { q: "¿El bot recuerda a los clientes que ya pidieron?", a: "Sí. Guarda el nombre, la dirección y la ubicación de cada cliente, así la próxima vez solo confirma si el pedido va al mismo lugar en vez de volver a preguntar todo." },
      { q: "¿Cómo se asignan los pedidos a los motorizados?", a: "El sistema ordena las entregas por cercanía, se asigna el repartidor a cada pedido y se sigue en vivo hasta que llega al cliente, sin tener que llamar al motorizado para saber dónde está." },
      { q: "¿Sirve para un restaurante que solo hace delivery?", a: "Sí. Puede trabajar solo con salón, solo con delivery o con ambos; los módulos se configuran según cómo opera su restaurante." },
      { q: "¿Cuánto demora empezar a usarlo?", a: "No son meses de implementación: nos escribe, cargamos su carta, sus combos y su flujo de cocina, y su equipo puede empezar a usarlo." },
      { q: "¿Puedo verlo funcionando antes de decidir?", a: "Sí. Arriba en esta página está el enlace a la demo en vivo, y por WhatsApp le mostramos cómo se vería con la carta y la operación de su restaurante." },
    ],
    guide: "sistema-para-restaurantes-en-peru",
  },
  {
    slug: "comandachat",
    name: "ComandaChat",
    video: {
      src: "/videos/comandachat.mp4",
      poster: "/videos/comandachat-portada.webp",
      titulo: "Un pedido por WhatsApp con ComandaChat: del saludo a la comanda",
      descripcion: "Caso completo en ComandaChat, con subtítulos y datos de ejemplo: el cliente escribe, recibe la carta con precios, elige, paga con Yape, y el pedido llega al panel con su captura.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT40S",
      ancho: 1280,
      alto: 800,
    },
    capturas: [
      { src: "/capturas/comandachat/comandachat-01-carta.webp", alt: "ComandaChat: conversación de WhatsApp donde el bot envía la carta del día con precios, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/comandachat/comandachat-02-total.webp", alt: "ComandaChat: el bot suma el pedido, confirma el total y pregunta cómo desea pagar, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/comandachat/comandachat-03-pedidos.webp", alt: "ComandaChat: panel de pedidos del restaurante con el total del día y los pedidos de cada canal, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/comandachat/comandachat-04-pago.webp", alt: "ComandaChat: pedido recibido por WhatsApp con la captura del Yape para verificar el pago, con datos de ejemplo", ancho: 1280, alto: 800 },
    ],
    demoUrl: "/demos/comandachat",
    logo: "/productos/comandachat.png",
    logoNombre: { claro: "/productos/comandachat-nombre-claro.svg", oscuro: "/productos/comandachat-nombre-oscuro.svg", ancho: 665, alto: 106 },
    whatsappTema: "comandachat",
    tag: "Producto para restaurantes",
    audience: "Restaurantes",
    metaTitle: "Pedidos por WhatsApp con IA en Lima y Callao | ComandaChat",
    metaDescription:
      "Pedidos por WhatsApp con IA para restaurantes en Lima y Callao: el chat envía la carta, toma el pedido y manda la comanda a cocina. Pida su demo.",
    description:
      "Un chat con inteligencia artificial que atiende el WhatsApp de su restaurante: conoce su carta, sus precios y su menú, toma el pedido del cliente y manda la comanda a cocina sola. Si el cliente paga con Yape, su captura llega a su panel para que usted la verifique.",
    origin: [
      "ComandaChat es un producto propio de Tu Web Accesible, pensado para restaurantes de Lima y Callao que reciben sus pedidos por WhatsApp y hoy los responden uno por uno, a mano.",
      "Nosotros cargamos la carta, los precios y el menú de su restaurante, y el chat responde con esa información. Su equipo deja de copiar pedidos del celular a un cuaderno y se dedica a cocinar y a atender.",
    ],
    features: [
      { name: "Atiende su WhatsApp", detail: "Lee los mensajes de sus clientes y les responde en el mismo chat que ya usan." },
      { name: "Conoce su carta", detail: "Trabaja con la carta, los precios y el menú de su restaurante." },
      { name: "Envía la carta", detail: "Cuando el cliente la pide, se la manda en el momento para que elija." },
      { name: "Comanda a cocina", detail: "Con el pedido elegido, la comanda llega sola a cocina para que se prepare." },
      { name: "Pago con Yape", detail: "El cliente manda la captura de su Yape por WhatsApp y llega a su panel." },
      { name: "Usted verifica", detail: "Desde el panel del administrador revisa cada captura antes de dar el pago por bueno." },
    ],
    secciones: [
      {
        eyebrow: "Paso a paso",
        titulo: "Cómo atiende ComandaChat un pedido por WhatsApp",
        parrafos: [
          "El cliente escribe al WhatsApp de su restaurante y pide la carta. ComandaChat se la envía en el momento, con los platos y los precios que usted tiene.",
          "El cliente elige lo que quiere y la comanda llega automáticamente a cocina, sin que nadie del equipo tenga que leer el mensaje ni volver a escribir el pedido.",
          "Si paga con Yape, el cliente manda la captura por el mismo WhatsApp. La captura aparece en el panel del administrador, y usted la verifica antes de despachar.",
        ],
      },
    ],
    faqs: [
      { q: "¿Qué es ComandaChat?", a: "Es un chat con inteligencia artificial para el WhatsApp de su restaurante. Conoce su carta, sus precios y su menú, le envía la carta al cliente, toma su pedido y manda la comanda a cocina." },
      { q: "¿Mis clientes tienen que instalar algo?", a: "No. Escriben al WhatsApp de su restaurante como siempre." },
      { q: "¿De dónde saca el chat los platos y los precios?", a: "De la carta, los precios y el menú de su restaurante, que nosotros cargamos al empezar." },
      { q: "¿Cómo llega el pedido a cocina?", a: "Cuando el cliente termina de elegir, la comanda llega sola a cocina para que se prepare." },
      { q: "¿Cómo se controla el pago con Yape?", a: "El cliente manda la captura de su Yape por WhatsApp, la captura llega al panel del administrador y usted la verifica." },
      { q: "¿Funciona en mi distrito?", a: "Trabajamos con restaurantes de Lima y Callao. Escríbanos por WhatsApp y le mostramos cómo se vería con la carta de su restaurante." },
    ],
  },
  {
    slug: "tallersmart",
    name: "MecaSoft",
    video: {
      src: "/videos/mecasoft.mp4",
      poster: "/videos/mecasoft-portada.webp",
      titulo: "Un día en el taller con MecaSoft: del ingreso del carro hasta el cobro",
      descripcion: "Caso completo de 55 segundos en MecaSoft, con subtítulos y datos de ejemplo: recepción del cliente y su carro, checklist de ingreso, orden de trabajo, repuestos y mano de obra, mecánico asignado, cobro con Yape en caja y dashboard actualizado.",
      subido: "2026-12-15T00:00:00-05:00",
      duracion: "PT55S",
      ancho: 1280,
      alto: 800,
    },
    capturas: [
      { src: "/capturas/mecasoft/mecasoft-01-dashboard.webp", alt: "MecaSoft: dashboard del taller con órdenes de la semana, pendientes, en proceso, meta del día y balance, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-02-ordenes.webp", alt: "MecaSoft: lista de órdenes de trabajo con placa, vehículo, cliente y estado, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-03-detalle-orden.webp", alt: "MecaSoft: detalle de una orden de trabajo con diagnóstico, repuestos, mano de obra, mecánico asignado y cronómetro, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-04-inventario.webp", alt: "MecaSoft: inventario de repuestos e insumos con stock, precios y alertas de stock bajo, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-05-recepcion.webp", alt: "MecaSoft: recepción de vehículos, primer paso con los datos del cliente", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-06-mecanicos.webp", alt: "MecaSoft: desempeño de mecánicos con ranking, órdenes atendidas, ingresos y tiempo promedio, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-07-reportes.webp", alt: "MecaSoft: reportes del taller con el ranking de clientes por facturación, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/mecasoft/mecasoft-08-celular-dashboard.webp", alt: "MecaSoft en el celular: dashboard del taller adaptado a pantalla pequeña, con datos de ejemplo", ancho: 500, alto: 900 },
    ],
    logo: "/productos/mecasoft.png",
    logoNombre: { claro: "/productos/mecasoft-nombre-claro.svg", oscuro: "/productos/mecasoft-nombre-oscuro.svg", ancho: 425, alto: 106 },
    tag: "Producto para talleres",
    audience: "Talleres mecánicos y de autogas",
    metaTitle: "Software para talleres mecánicos en Lima y Callao | MecaSoft",
    metaDescription:
      "Software para talleres mecánicos y de autogas en Lima y Callao: ingreso con checklist, órdenes de trabajo, caja con Yape y Plin, repuestos y reportes.",
    description:
      "Su taller, bajo control total: recepción, órdenes de trabajo, caja, inventario, rendimiento de mecánicos y reportes en un solo sistema, accesible desde cualquier dispositivo.",
    origin: [
      "MecaSoft es un producto propio, listo para cualquier taller mecánico o de autogas que quiera dejar atrás el cuaderno y el Excel.",
      "El mismo sistema funciona en la recepción del taller y en el celular del mecánico que actualiza el estado de una reparación mientras trabaja, sin duplicar información entre ambos.",
    ],
    features: [
      { name: "Recepción", detail: "Checklist digital de ingreso desde la tablet o el celular, en el patio: kilometraje, combustible, daños previos y firma del cliente." },
      { name: "Órdenes de trabajo", detail: "Diagnóstico, repuestos, mano de obra y estado (pendiente, en proceso, listo). El mecánico lo actualiza y la recepción y la caja lo ven al instante." },
      { name: "Caja", detail: "Cobros en efectivo, Yape, Plin, transferencia o Visa con recargo automático, cada uno con la foto de su comprobante, y cierre de caja." },
      { name: "Inventario", detail: "Stock de repuestos e insumos con alertas de quiebre, importación masiva desde Excel y cada salida registrada en su orden de trabajo." },
      { name: "Rendimiento de mecánicos", detail: "Órdenes atendidas y tiempos promedio por técnico, con reportes mensuales de productividad listos para imprimir." },
      { name: "Reportes", detail: "Ingresos, egresos y metas diarias en gráficos, con los datos reales del taller y no con estimaciones." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Un vehículo en su taller con MecaSoft",
        parrafos: [
          "Llega el vehículo: en recepción se registran el cliente, la placa y el checklist de ingreso (kilometraje, combustible, daños previos y la firma del cliente) en pocos minutos, desde la tablet o el celular. Si la placa ya vino antes, su historial de servicios aparece en segundos.",
          "La orden de trabajo pasa al mecánico, que anota el diagnóstico, los repuestos y la mano de obra desde su celular y la mueve de pendiente a en proceso y a listo. Cada repuesto que sale del almacén queda en esa orden, así no se queda sin cobrar.",
          "Al entregar, el cliente paga por el método que prefiera, el cobro queda con la foto de su comprobante y el reporte del día se arma solo: cuánto se vendió, qué mecánico rindió más y qué repuestos están por agotarse.",
        ],
      },
    ],
    demoUrl: "/demos/mecasoft",
    faqs: [
      { q: "¿Qué es MecaSoft?", a: "Es un software para talleres mecánicos y de autogas en Perú que junta en un solo sistema la recepción del vehículo, las órdenes de trabajo, la caja, el inventario de repuestos, el rendimiento de cada mecánico y los reportes del día." },
      { q: "¿Cómo se registra un vehículo al ingresar?", a: "Con un checklist digital desde una tablet o el celular, en el mismo patio: kilometraje, nivel de combustible, daños previos y la firma del cliente. Así queda constancia del estado en que llegó el vehículo y se evitan discusiones al entregarlo." },
      { q: "¿Puedo ver el historial de un vehículo por su placa?", a: "Sí. Cada placa guarda su historial de órdenes de trabajo, diagnósticos y repuestos usados, para saber qué se le hizo antes y cuándo." },
      { q: "¿Cómo sabe la recepción cómo va cada reparación?", a: "El mecánico actualiza el estado de la orden de trabajo desde su celular (pendiente, en proceso o listo), y la recepción y la caja lo ven al instante, sin llamadas ni idas al patio para preguntar." },
      { q: "¿Qué métodos de pago registra la caja?", a: "Efectivo, Yape, Plin, transferencia y tarjeta Visa con recargo automático. Cada cobro puede llevar la foto del comprobante, y el cierre de caja sale del sistema." },
      { q: "¿Cada trabajador ve toda la información del taller?", a: "No. Hay roles y permisos para administrador, recepción, caja y mecánico, así cada persona ve y hace solo lo que le corresponde." },
      { q: "¿Qué mide el rendimiento de los mecánicos?", a: "Las órdenes que atendió cada técnico y sus tiempos promedio, con reportes mensuales de productividad listos para imprimir. Sirve para repartir mejor el trabajo con datos y no con impresiones." },
      { q: "¿Necesito instalar algo?", a: "No. Funciona en el celular, la tablet o la PC del taller desde el navegador; es el mismo sistema en todos los dispositivos." },
      { q: "¿Puedo cargar mi inventario actual?", a: "Sí. El inventario de repuestos se puede importar de forma masiva desde Excel, y desde ahí el sistema lleva las alertas de stock y el uso de cada repuesto por orden de trabajo." },
    ],
    guide: "sistema-para-taller-mecanico",
  },
  {
    slug: "copilotosmart",
    name: "CopilotoSmart",
    video: {
      src: "/videos/copilotosmart.mp4",
      poster: "/videos/copilotosmart-portada.webp",
      titulo: "Una jornada al volante con CopilotoSmart: de lo cobrado a lo ganado",
      descripcion: "Caso completo en CopilotoSmart, con subtítulos y datos de ejemplo: registro de la jornada con ingresos por app, combustible y cuota del auto, ganancia neta, meta de la semana y vencimiento de documentos.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT37S",
      ancho: 720,
      alto: 1280,
    },
    logo: "/productos/copilotosmart.png",
    logoNombre: { claro: "/productos/copilotosmart-nombre-claro.svg", oscuro: "/productos/copilotosmart-nombre-oscuro.svg", ancho: 704, alto: 106 },
    tag: "Producto para conductores",
    audience: "Conductores independientes",
    metaTitle: "App para conductores de Uber en Lima y Callao | CopilotoSmart",
    metaDescription:
      "App para conductores de InDriver, Uber, DiDi y Cabify en Lima y Callao: junta sus ganancias, descuenta combustible y gastos, y muestra su ganancia real.",
    description:
      "Controle sus ganancias reales como conductor: junta lo que gana en Uber, Cabify, InDriver y DiDi, descuenta gastos reales de combustible y mantenimiento, y muestra su utilidad neta del día, no solo lo bruto.",
    origin: [
      "CopilotoSmart nació como Copiloto, una app pensada para taxistas independientes que necesitaban entender cuánto ganaban realmente después de gastos. Hoy es un producto propio, agnóstico a la plataforma de transporte que use.",
      "Está diseñado específicamente para el ecosistema de conductores en Perú, que suelen operar en más de una plataforma a la vez y pierden de vista su rentabilidad real entre viajes.",
    ],
    features: [
      { name: "Ganancias multiplataforma", detail: "Ingresos de cada plataforma, gastos y kilometraje de la jornada en menos de un minuto, y cuál plataforma le está rindiendo más." },
      { name: "Ganancia neta real", detail: "Descuenta combustible, la cuota del auto y otros gastos, y muestra lo que le queda por día, semana o mes, no solo lo que facturó." },
      { name: "Gastos de combustible", detail: "Costo por kilómetro, con alertas cuando el gasto se sale de su rango normal." },
      { name: "Mantenimiento del vehículo", detail: "Historial de cambios de aceite, llantas y más, con aviso antes de que le tome por sorpresa." },
      { name: "Alertas de documentos", detail: "Aviso antes de que venzan el SOAT, la revisión técnica, el brevete o la certificación de gas." },
      { name: "Asistente con IA", detail: "Preguntas sobre su semana, su horario más rentable o cómo va su mes, respondidas con sus propios datos." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Una jornada con CopilotoSmart",
        parrafos: [
          "Al terminar el turno, el conductor anota el kilometraje, lo que ganó en cada plataforma y lo que gastó. Toma unos 60 segundos y no necesita hojas de cálculo ni cuadernos.",
          "Con eso, la app descuenta el combustible y los demás gastos y le muestra cuánto le quedó de verdad en el día, la semana o el mes. Facturar mil soles en la semana no es lo mismo que ganarlos.",
          "Con los días acumulados aparecen las decisiones: cuál es su mejor día, cuánto le cuesta cada kilómetro, qué plataforma le rinde más y cuándo toca el próximo mantenimiento o vence el SOAT.",
        ],
      },
    ],
    capturas: [
      { src: "/capturas/copilotosmart/copilotosmart-01-inicio.webp", alt: "CopilotoSmart: meta semanal con la ganancia neta, las jornadas y los kilómetros, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/copilotosmart/copilotosmart-02-ganancias.webp", alt: "CopilotoSmart: ganancia neta de la semana con ingresos, egresos y promedio por jornada, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/copilotosmart/copilotosmart-03-combustible.webp", alt: "CopilotoSmart: gasto en combustible del mes, costo por kilómetro y detalle por semana, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/copilotosmart/copilotosmart-04-alertas.webp", alt: "CopilotoSmart: avisos de mantenimiento con los kilómetros que faltan para cada servicio, con datos de ejemplo", ancho: 720, alto: 1440 },
    ],
    demoUrl: "/demos/copilotosmart",
    faqs: [
      { q: "¿Qué es CopilotoSmart?", a: "Es una app para conductores independientes en Perú que junta lo que gana en Uber, Cabify, InDriver y DiDi, descuenta los gastos reales del auto y muestra la ganancia neta del día, la semana o el mes." },
      { q: "¿Funciona si manejo en varias plataformas a la vez?", a: "Sí. Registra por separado el ingreso de cada plataforma y luego lo suma todo, para ver cuánto le deja cada una y cuánto gana en total." },
      { q: "¿Cómo sé qué plataforma me rinde más?", a: "Al registrar por separado lo que gana en cada plataforma en la misma jornada, la app compara cuánto le deja cada una y le muestra cuál le está rindiendo más." },
      { q: "¿Qué gastos descuenta?", a: "Combustible, la cuota del auto y otros gastos que usted registre. También calcula el costo por kilómetro, que es el dato que más se pierde de vista entre viaje y viaje." },
      { q: "¿Me avisa del mantenimiento y los documentos?", a: "Sí. Avisa antes del cambio de aceite o de llantas, y antes de que venzan el SOAT, la revisión técnica, el brevete o la certificación de gas." },
      { q: "¿Cuánto tiempo toma registrar la jornada?", a: "Menos de un minuto: ingresos por plataforma, gastos y kilometraje. Con eso la app arma su ganancia real sin hojas de cálculo." },
      { q: "¿Qué hace el asistente con IA?", a: "Responde preguntas sobre sus propios números, por ejemplo cómo le fue esta semana o en qué horario le resulta más rentable manejar." },
    ],
    guide: "app-para-conductores-transporte",
  },
  {
    slug: "barberiasmart",
    name: "BarberiaSmart",
    video: {
      src: "/videos/barberiasmart.mp4",
      poster: "/videos/barberiasmart-portada.webp",
      titulo: "Un día en la barbería con BarberiaSmart: de la reserva a la comisión",
      descripcion: "Caso completo en BarberiaSmart, con subtítulos y datos de ejemplo: el cliente reserva, la cita aparece en la agenda, se cobra en caja y la comisión del barbero se calcula sola.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT45S",
      ancho: 1280,
      alto: 800,
    },
    logo: "/productos/barberiasmart.png",
    logoNombre: { claro: "/productos/barberiasmart-nombre-claro.svg", oscuro: "/productos/barberiasmart-nombre-oscuro.svg", ancho: 615, alto: 106 },
    tag: "Producto para barberías",
    audience: "Barberías",
    metaTitle: "Software para administrar barberías en Lima | BarberiaSmart",
    metaDescription:
      "Software para administrar su barbería en Lima y Callao: agenda por barbero, clientes sin cita, comisiones automáticas y liquidaciones claras. Vea la demo.",
    description:
      "Su barbería, bajo control total: agenda en tiempo real, comisiones automáticas por barbero, registro de clientes sin cita y ranking de desempeño, reemplazando hojas de cálculo y grupos de chat.",
    origin: [
      "BarberiaSmart nació como el panel de gestión interno de una barbería que coordinaba citas y comisiones manualmente. Hoy es un producto propio, disponible para cualquier barbería con uno o varios barberos trabajando a la vez.",
      "Cada barbero ve solo su propia información dentro del sistema, mientras el dueño mantiene visibilidad completa de la operación y las liquidaciones de todo el equipo.",
    ],
    features: [
      { name: "Agenda en tiempo real", detail: "Cada cita, cambio de hora o cancelación se sincroniza al instante en todos los dispositivos del equipo, sin recargar y sin choques de horario." },
      { name: "Comisiones automáticas", detail: "Se define una vez el porcentaje de cada barbero, y el sistema calcula la comisión de cada cita al completarse y la deja fija." },
      { name: "Clientes sin cita", detail: "Se registran en dos toques y cuentan en los ingresos, el ranking y las comisiones igual que una cita agendada." },
      { name: "Ranking de barberos", detail: "Quién genera más ingresos, quién tiene más clientes recurrentes y quién necesita apoyo, con datos reales del día a día." },
      { name: "Liquidaciones claras", detail: "Cierre de cada periodo de pago por barbero, con el historial de comisiones pendientes y pagadas." },
      { name: "Información separada por rol", detail: "Cada barbero ve solo lo suyo y el dueño ve todo. Los permisos se aplican en la base de datos, no solo en la pantalla." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Un día en su barbería con BarberiaSmart",
        parrafos: [
          "Por la mañana, cada barbero abre su agenda en su propio dispositivo y ve sus citas del día. Si un cliente cancela o cambia de hora, el cambio aparece al instante en los dispositivos de todo el equipo.",
          "Cuando llega alguien sin cita, se registra en dos toques y entra al mismo sistema que las reservas: suma a los ingresos del día, al ranking y a la comisión del barbero que lo atendió.",
          "Al completar cada cita, la comisión se calcula con el porcentaje de ese barbero y queda registrada. Al cerrar el periodo, el dueño liquida a cada barbero con el historial de lo pendiente y lo ya pagado, sin sumar a mano en un cuaderno o una hoja de cálculo.",
        ],
      },
      {
        eyebrow: "Guía rápida",
        titulo: "Lo básico para administrar una barbería en Lima y Callao",
        parrafos: [
          "Administrar una barbería es, sobre todo, ordenar tres cosas que cambian todo el día: quién atiende a quién y a qué hora, cuánto le toca a cada barbero y cuánto entró al cerrar. Cuando eso vive en un cuaderno, en notas del celular o en un grupo de chat, los choques de horario y las diferencias en las comisiones aparecen recién al final de la semana.",
          "Lo primero es una agenda por barbero que todo el equipo vea igual, con las citas y también con los clientes que llegan sin cita a cualquier hora. Lo segundo es fijar una sola vez el porcentaje de cada barbero, para que la comisión se calcule sola con lo que realmente atendió.",
          "Lo tercero es cerrar cada periodo de pago con un historial claro de lo pendiente y lo ya pagado. BarberiaSmart junta las tres cosas en un solo sistema para barberías de Lima y Callao: el dueño ve la barbería completa y cada barbero ve solo lo suyo.",
        ],
      },
    ],
    capturas: [
      { src: "/capturas/barberiasmart/barberiasmart-01-agenda.webp", alt: "BarberiaSmart: agenda del día con las citas, el servicio, el barbero y su estado, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/barberiasmart/barberiasmart-02-barberos.webp", alt: "BarberiaSmart: comisión de cada barbero, saldo pendiente e historial de liquidaciones, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/barberiasmart/barberiasmart-03-stats.webp", alt: "BarberiaSmart: estadísticas del mes con ingresos por día, citas y ticket medio, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/barberiasmart/barberiasmart-04-inicio.webp", alt: "BarberiaSmart: resumen del día con ingresos, comisiones y próximas citas, con datos de ejemplo", ancho: 1280, alto: 800 },
    ],
    demoUrl: "/demos/barberiasmart",
    faqs: [
      { q: "¿Qué hace exactamente BarberiaSmart?", a: "Es un software para administrar una barbería: agenda en tiempo real por barbero, cálculo automático de comisiones, registro rápido de clientes sin cita, ranking de desempeño del equipo e historial de liquidaciones por periodo." },
      { q: "¿Sirve si mi barbería tiene un solo barbero?", a: "Sí. Está pensado para barberías con uno o varios barberos trabajando a la vez. Con un solo barbero ordena la agenda y el registro de clientes; con varios, además resuelve las comisiones y las liquidaciones." },
      { q: "¿Cómo se calculan las comisiones?", a: "Cada barbero tiene su porcentaje configurado y el sistema calcula su comisión según lo que realmente atendió. Las liquidaciones quedan registradas por periodo, sin sumar a mano al final de la semana." },
      { q: "¿Cada barbero ve la información de los demás?", a: "No. Cada barbero ve solo su propia agenda y sus comisiones, mientras el dueño tiene visibilidad completa de la operación y de las liquidaciones de todo el equipo." },
      { q: "¿Los cambios en la agenda se ven en todos los dispositivos?", a: "Sí. Cada cita nueva, cambio de hora o cancelación se sincroniza al instante en los dispositivos de todo el equipo, sin recargar la página, para evitar dos clientes a la misma hora con el mismo barbero." },
      { q: "¿Qué pasa con los clientes que llegan sin cita?", a: "Se registran en segundos y quedan en el mismo sistema que las reservas, así la atención y la comisión de ese corte también cuentan." },
      { q: "¿Puedo verlo funcionando antes de decidir?", a: "Sí. Arriba en esta página está el enlace a la demo en vivo, y por WhatsApp le mostramos cómo se vería con los barberos y servicios de su barbería." },
    ],
    guide: "sistema-para-barberia",
  },
  {
    slug: "controlwash",
    name: "ControlWash",
    video: {
      src: "/videos/controlwash.mp4",
      poster: "/videos/controlwash-portada.webp",
      titulo: "Un lavado completo con ControlWash: de la placa al cierre de caja",
      descripcion: "Caso completo en ControlWash, con subtítulos y datos de ejemplo: ingreso del vehículo con foto, servicio, lavador asignado, cobro, comisión, caja del día y dashboard.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT48S",
      ancho: 1280,
      alto: 800,
    },
    logo: "/productos/controlwash.png",
    logoNombre: { claro: "/productos/controlwash-nombre-claro.svg", oscuro: "/productos/controlwash-nombre-oscuro.svg", ancho: 537, alto: 106 },
    tag: "Producto para car wash",
    audience: "Car wash y lavaderos de autos",
    metaTitle: "Software para car wash y lavaderos en Lima | ControlWash",
    metaDescription:
      "Software para car wash, lavadero de autos o autolavado en Lima y Callao: ingreso por placa, comisiones, ventas, inventario y cierre de caja por turno.",
    description:
      "El sistema operativo de su car wash: ingreso y monitor de vehículos, comisiones del personal, ventas de mostrador, inventario, mantenimiento de equipos y cierre de caja por turno, todo en un solo tablero.",
    origin: [
      "ControlWash nació como el sistema a medida de un car wash que llevaba comisiones, ventas y cierre de caja en un cuaderno y una calculadora. Hoy es un producto propio, disponible para cualquier car wash que quiera dejar de operar así.",
      "Está pensado para el patio, no para la oficina: pantalla legible bajo sol directo, modo oscuro real para turnos nocturnos y acciones al alcance de una sola mano entre auto y auto.",
    ],
    features: [
      { name: "Ingreso y monitor", detail: "Placa (escaneada con la cámara del celular), servicio y colaborador en segundos. El tablero separa los autos en proceso de los entregados, y el ticket de entrega se comparte por WhatsApp." },
      { name: "Comisiones del personal", detail: "Fijas, por servicio o mixtas, calculadas en el momento. El saldo pendiente de cada colaborador se actualiza todo el día y admite liquidaciones parciales." },
      { name: "Ventas de mostrador (POS)", detail: "Bebidas, accesorios o productos de cuidado del auto con precio y stock, vinculados a la orden de lavado activa y dentro del mismo cierre de caja." },
      { name: "Inventario y mantenimiento", detail: "Compras e ingreso de stock, alertas de insumos por agotarse y bitácora de mantenimiento por equipo." },
      { name: "Cierre de caja por turno", detail: "Efectivo esperado contra contado, calculado desde el turno anterior. Solo los gastos pagados en efectivo afectan la caja." },
      { name: "Programa de fidelidad", detail: "La sexta lavada del mes gratis, calculada automáticamente. Se activa con un interruptor y el cliente ve su progreso en el ticket." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Un turno en su car wash con ControlWash",
        parrafos: [
          "Llega un auto: el encargado escanea la placa con el celular, elige el servicio y el colaborador, y el auto aparece en el monitor como en proceso. Si el cliente pregunta por su carro, la respuesta está en la pantalla, sin caminar todo el patio.",
          "Mientras espera, el cliente compra una bebida o un producto de cuidado del auto, y la venta queda vinculada a su orden de lavado. Al entregar, recibe su ticket por WhatsApp con su avance en el programa de fidelidad.",
          "Cada servicio suma a la comisión del colaborador según su esquema, y se le puede pagar una parte a media jornada sin perder la cuenta. Al cerrar el turno, el sistema calcula el efectivo esperado desde el cierre anterior, para cerrar caja varias veces al día sin duplicar ni perder ventas.",
        ],
      },
    ],
    capturas: [
      { src: "/capturas/controlwash/controlwash-01-monitor.webp", alt: "ControlWash: monitor con los autos en proceso, el tiempo, el servicio y la comisión del colaborador, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/controlwash/controlwash-02-dashboard.webp", alt: "ControlWash: lo vendido en el día, separado en servicios y productos, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/controlwash/controlwash-03-cierre-caja.webp", alt: "ControlWash: cierre de caja con ventas por categoría, método de pago y efectivo esperado, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/controlwash/controlwash-04-personal.webp", alt: "ControlWash: comisiones por pagar a cada colaborador, con datos de ejemplo", ancho: 1280, alto: 800 },
    ],
    demoUrl: "/demos/controlwash",
    faqs: [
      { q: "¿Qué es ControlWash?", a: "Es un software de gestión para car wash y lavaderos de autos en Perú: ingreso de vehículos, monitor del patio, comisiones del personal, ventas de mostrador, inventario de insumos, cierre de caja por turno y programa de fidelidad." },
      { q: "¿Cómo se registra un auto que llega?", a: "En segundos: placa, servicio y colaborador asignado. La placa se puede escanear con la cámara del celular, y el auto aparece en el monitor del patio como en proceso o entregado." },
      { q: "¿Cómo calcula las comisiones del personal?", a: "Puede configurarlas fijas, por servicio o mixtas. El sistema lleva el historial de cada colaborador y permite liquidaciones parciales durante el turno, sin hojas de cálculo." },
      { q: "¿Cómo funciona el cierre de caja?", a: "Por turno: compara el efectivo esperado con el contado, y solo los gastos pagados en efectivo afectan la caja, para que el cuadre no dependa de memoria." },
      { q: "¿Puedo cerrar caja más de una vez al día?", a: "Sí. Cada cierre se calcula desde el turno anterior, no desde la medianoche, así un car wash con turno de día y de noche cierra cada uno por separado sin duplicar ni perder ventas." },
      { q: "¿Me avisa cuando se están acabando los insumos?", a: "Sí. El inventario registra las compras y el ingreso de stock, y muestra alertas de insumos por agotarse. También lleva una bitácora de mantenimiento de cada equipo." },
      { q: "¿Puedo premiar a los clientes frecuentes?", a: "Sí. Trae un programa de fidelidad que se activa con un interruptor, por ejemplo la sexta lavada del mes gratis." },
      { q: "¿Sirve igual para un lavadero de autos o un autolavado?", a: "Sí. Car wash, lavadero de autos y autolavado son nombres del mismo negocio. ControlWash cubre su día a día: ingreso por placa, monitor del patio, comisiones del personal, ventas de mostrador, inventario y cierre de caja por turno." },
      { q: "¿Necesito instalar algo?", a: "No hace falta una tienda de apps: se instala como app desde el navegador del celular. También avisa al cliente con un ticket de entrega que se comparte por WhatsApp." },
    ],
    guide: "sistema-para-car-wash",
  },
  {
    slug: "facturacionsmart",
    name: "FacturaSmart",
    video: {
      src: "/videos/facturacionsmart.mp4",
      poster: "/videos/facturacionsmart-portada.webp",
      titulo: "Una factura completa con FacturaSmart: del RUC al reporte del contador",
      descripcion: "Caso completo en FacturaSmart, con subtítulos y datos de ejemplo: datos del cliente por RUC, productos, IGV y total, factura aceptada, historial y Excel para el contador.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT42S",
      ancho: 1280,
      alto: 800,
    },
    logo: "/productos/facturacionsmart.png",
    logoNombre: { claro: "/productos/facturasmart-nombre-claro.svg", oscuro: "/productos/facturasmart-nombre-oscuro.svg", ancho: 587, alto: 106 },
    tag: "Producto para facturación electrónica",
    audience: "Negocios que emiten facturas y boletas electrónicas",
    metaTitle: "Factura online 2.1 válida ante SUNAT | FacturaSmart",
    metaDescription:
      "Emita su factura online 2.1 (formato UBL 2.1) desde el celular: facturas y boletas válidas ante SUNAT, con PDF, QR y CDR al instante. Desde S/ 35 al mes.",
    description:
      "Su motor propio de facturación electrónica: cada venta se convierte en factura o boleta UBL 2.1, firmada digitalmente y enviada a SUNAT, con su propio certificado digital o sin certificado.",
    origin: [
      "FacturaSmart nació como el motor de facturación electrónica que construimos para que las ventas que ya se generaban en sistemas como RestaurantSmart salgan como comprobantes válidos ante SUNAT. Hoy es un producto propio, disponible para cualquier negocio que necesite emitir comprobantes electrónicos.",
      "Cada venta (de salón, delivery o corporativa) se convierte en el comprobante correspondiente sin digitar nada de nuevo en otro sistema, con el mismo cálculo reflejado tanto en el XML como en el PDF y el QR que recibe el cliente.",
    ],
    features: [
      { name: "Factura y boleta electrónica", detail: "Los dos comprobantes que exige SUNAT, con validación de RUC antes de emitir la factura." },
      { name: "Firma digital", detail: "Cada comprobante se firma con certificado digital (XML-DSig) antes de salir." },
      { name: "Envío a SUNAT", detail: "Con su propio certificado, conexión directa al webservice oficial de SUNAT. Sin certificado, lo enviamos por un proveedor autorizado por SUNAT." },
      { name: "Respuesta CDR", detail: "Lectura automática de la Constancia de Recepción: aceptado, con observaciones o rechazado." },
      { name: "PDF y QR normativo", detail: "Comprobante disponible al instante, listo para imprimir o enviar al cliente." },
      { name: "Diccionario de errores SUNAT", detail: "Cada rechazo se clasifica automáticamente para resolverlo sin perder la venta." },
    ],
    capturas: [
      { src: "/capturas/facturasmart/facturasmart-01-panel.webp", alt: "FacturaSmart: ventas del mes, IGV y últimos comprobantes con su estado en SUNAT, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/facturasmart/facturasmart-02-emitir.webp", alt: "FacturaSmart: nueva boleta con el cliente y los productos, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/facturasmart/facturasmart-03-comprobantes.webp", alt: "FacturaSmart: historial de boletas y facturas con filtros por tipo, estado y fecha, con datos de ejemplo", ancho: 1280, alto: 800 },
      { src: "/capturas/facturasmart/facturasmart-04-reportes.webp", alt: "FacturaSmart: reporte del mes con base, IGV y registro de ventas en Excel para el contador, con datos de ejemplo", ancho: 1280, alto: 800 },
    ],
    demoUrl: "/demos/facturacionsmart",
    faqs: [
      { q: "¿Dónde emito la factura online 2.1 de SUNAT?", a: "En SUNAT Operaciones en Línea, ingresando con su RUC y clave SOL, en la opción de comprobantes de pago del Sistema de Emisión Electrónica (SEE-SOL). Ahí se llena cada factura a mano y SUNAT la valida al momento. Es gratuito y sirve si emite pocos comprobantes; si factura a diario, un sistema propio como FacturaSmart la genera sola desde cada venta." },
      { q: "¿Qué diferencia hay entre el portal SOL de SUNAT y un sistema propio?", a: "En el portal SOL cada comprobante se digita uno por uno y no se conecta con sus ventas, su caja ni su inventario. Con un sistema propio la venta genera el comprobante UBL 2.1 automáticamente, se firma digitalmente y se envía a SUNAT, con PDF, QR y CDR guardados en su propio sistema." },
      { q: "¿Qué es la factura electrónica UBL 2.1?", a: "Es el formato estándar (Universal Business Language, versión 2.1) en el que SUNAT recibe las facturas y boletas electrónicas en Perú: un archivo XML con los datos del emisor y del cliente, los productos, el IGV y los totales. FacturaSmart arma ese XML, lo firma digitalmente y lo envía a SUNAT." },
      { q: "¿Necesito contratar otro servicio de facturación?", a: "No. Si tiene su propio certificado digital, FacturaSmart firma cada comprobante y lo envía directo a SUNAT. Si no lo tiene, elige un plan sin certificado y nosotros nos encargamos del envío por un proveedor autorizado por SUNAT. En los dos casos usted no contrata nada más." },
      { q: "¿Qué comprobantes puedo emitir?", a: "Factura electrónica para clientes con RUC, con validación del RUC antes de emitir, y boleta electrónica para el consumidor final." },
      { q: "¿Qué necesito para empezar a facturar?", a: "Su acceso SOL de SUNAT y, si elige el plan con su propio certificado, el certificado digital de su empresa. Con un plan sin certificado no necesita tramitarlo. Le acompañamos en la configuración inicial para que la primera factura salga correctamente." },
      { q: "¿Qué pasa si SUNAT rechaza un comprobante?", a: "El sistema lee la Constancia de Recepción (CDR) y clasifica el error automáticamente, para saber qué dato corregir y volver a emitir sin perder la venta." },
      { q: "¿Qué pasa si SUNAT no responde al momento de emitir?", a: "Si el problema es de conexión o del servicio de SUNAT, y no del comprobante, el sistema reintenta solo, hasta 5 veces, con el mismo XML ya firmado. Si SUNAT responde que el comprobante ya estaba registrado, lo marca como aceptado sin generar un duplicado." },
      { q: "¿El cliente recibe un PDF de su comprobante?", a: "Sí. Cada comprobante se genera al instante en PDF con el código QR normativo, con los mismos datos que el XML enviado a SUNAT, listo para imprimir o enviar." },
      { q: "¿Se puede conectar con el sistema de ventas que ya uso?", a: "Nació conectado a RestaurantSmart, para que cada venta genere su comprobante sin digitar nada de nuevo. Para otros sistemas lo revisamos caso por caso según cómo registra hoy sus ventas." },
    ],
    secciones: [
      {
        eyebrow: "Formato SUNAT",
        titulo: "Qué es la factura UBL 2.1 y por qué la exige SUNAT",
        parrafos: [
          "UBL 2.1 (Universal Business Language, versión 2.1) es el formato estándar en el que SUNAT recibe los comprobantes electrónicos en Perú. Cada factura o boleta es un archivo XML con una estructura fija: datos del emisor y del cliente, ítems, IGV, totales y la firma digital de la empresa.",
          "Por eso, cuando se habla de factura online 2.1, el comprobante real no es el PDF: es ese XML firmado, junto con la Constancia de Recepción (CDR) que SUNAT devuelve al aceptarlo. El PDF con código QR que recibe su cliente es la representación impresa de ese XML.",
          "FacturaSmart arma el XML UBL 2.1 con el mismo cálculo que después aparece en el PDF y el QR, para que nunca haya dos montos distintos para la misma venta, y guarda el XML firmado y el CDR de cada comprobante en su propio sistema.",
        ],
      },
      {
        eyebrow: "Portal SOL de SUNAT",
        titulo: "Cómo emitir la factura online 2.1 en SUNAT, y cuándo conviene automatizarla",
        parrafos: [
          "SUNAT ofrece un emisor gratuito dentro de SUNAT Operaciones en Línea: se ingresa con el RUC y la clave SOL, se entra a la opción de comprobantes de pago del Sistema de Emisión Electrónica (SEE-SOL), se completan los datos del cliente, los productos y el IGV, y se emite. SUNAT valida la factura en el momento y permite descargar el XML y el PDF.",
          "Funciona bien para quien emite pocas facturas al mes. El límite aparece cuando el negocio vende todos los días: cada comprobante se digita a mano, uno por uno, fuera del sistema donde se registró la venta, y cualquier diferencia entre lo cobrado y lo facturado se descubre tarde.",
          "FacturaSmart elimina ese doble trabajo: la venta registrada genera sola su factura o boleta UBL 2.1, la firma digitalmente y la envía a SUNAT, con el PDF, el QR y el CDR guardados en su propio sistema.",
        ],
      },
    ],
    guide: "facturacion-electronica-directo-a-sunat",
  },
  {
    slug: "avisapago",
    name: "AvisaPago",
    video: {
      src: "/videos/avisapago.mp4",
      poster: "/videos/avisapago-portada.webp",
      titulo: "AvisaPago por dentro: cómo lee en voz alta cada Yape y Plin",
      descripcion: "Recorrido de 41 segundos por las pantallas de AvisaPago, con datos de ejemplo: pagos del día, modo mostrador, cierre por persona, celulares de caja, ajustes y ayuda.",
      subido: "2026-12-15T00:00:00-05:00",
      duracion: "PT41S",
    },
    capturas: [
      { src: "/capturas/avisapago/avisapago-5-inicio-con-pagos.webp", alt: "AvisaPago: inicio con lo recibido hoy, separado en Yape y Plin, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-6-detalle.webp", alt: "AvisaPago: lista de pagos del día con la hora, el nombre y el monto de cada Yape y Plin, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-8-mostrador.webp", alt: "AvisaPago: modo mostrador que muestra en grande el último pago recibido, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-7-resumen.webp", alt: "AvisaPago: resumen del día con el total por Yape, por Plin y por persona, y el botón para compartir el cierre", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-2-celulares-de-caja.webp", alt: "AvisaPago: pantalla Celulares de caja, para que otro celular de la tienda también escuche los pagos de Yape y Plin", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-3-ajustes.webp", alt: "AvisaPago: pantalla de ajustes con la cuenta, la voz, los pagos que escucha (Yape y Plin) y la ayuda", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-4-ayuda.webp", alt: "AvisaPago: pantalla de ayuda con botón para escribir por WhatsApp y preguntas frecuentes", ancho: 720, alto: 1440 },
      { src: "/capturas/avisapago/avisapago-1-inicio-vacio.webp", alt: "AvisaPago en un celular Android: pantalla de inicio sin pagos todavía, lista para leer en voz alta el primero que llegue", ancho: 720, alto: 1440 },
    ],
    logo: "/productos/avisapago.png",
    logoNombre: { claro: "/productos/avisapago-nombre-claro.svg", oscuro: "/productos/avisapago-nombre-oscuro.svg", ancho: 548, alto: 106 },
    tag: "Producto para bodegas y comercios",
    audience: "Bodegas, puestos de mercado y negocios que cobran con Yape o Plin",
    metaTitle: "App que avisa cada Yape y Plin en voz alta en Perú | AvisaPago",
    metaDescription:
      "App Android que anuncia en voz alta cada pago de Yape o Plin y lo reenvía cifrado a los celulares de la caja. Evite Yapes falsos. Descárguela en Google Play.",
    description:
      "Si no habla, no te pagaron: una app Android que anuncia en voz alta cada Yape o Plin recibido, con nombre y monto, y lo reenvía cifrado a los celulares de la caja para que nadie le pase un pago falso.",
    origin: [
      "AvisaPago nació para resolver un problema diario de bodegas y puestos de mercado en Perú: clientes que muestran una captura trucada o un \"pago exitoso\" de una app clonada y se van con la mercadería. Hoy es un producto propio, disponible para cualquier negocio que cobre con Yape o Plin.",
      "Está pensada para quien atiende con las manos ocupadas y mira el celular de reojo: texto grande, alto contraste para el sol directo y una voz que confirma el pago sin tener que abrir la app del banco.",
    ],
    features: [
      { name: "Aviso por voz", detail: "Dice en voz alta quién pagó y cuánto, al instante y sin internet." },
      { name: "Yape y Plin", detail: "Detecta los pagos de ambas billeteras desde sus notificaciones." },
      { name: "Celulares de caja", detail: "El pago que llega al dueño se reenvía cifrado a quienes cobran en el mostrador." },
      { name: "Historial y cierre del día", detail: "Cuánto entró por cada medio, guardado en el propio celular." },
      { name: "Semáforo de estado", detail: "Verde si todo funciona; si algo falla, la app dice qué arreglar." },
      { name: "Privacidad", detail: "No toca su dinero ni pide claves: los pagos no salen del celular salvo cifrados a sus cajas." },
    ],
    secciones: [
      {
        eyebrow: "Contra el Yape falso",
        titulo: "Si no habla, no le pagaron",
        parrafos: [
          "El engaño más común en el mostrador es una captura trucada o la pantalla de «pago exitoso» de una app clonada. Mirarla de reojo no alcanza para saber si el dinero llegó de verdad.",
          "Con AvisaPago, cuando entra un Yape o un Plin el celular lo dice en voz alta, por ejemplo: «¡Llegó un Yape! Doce soles con cincuenta, de María Q.». Si el celular no habla, el pago no llegó, aunque el cliente muestre una pantalla.",
          "Y si quien cobra no es el dueño del Yape, el pago también suena en su celular: el aviso se reenvía cifrado a los celulares de la caja, así su hijo, su esposa o su trabajador escuchan el mismo pago.",
        ],
      },
    ],
    demoUrl: "/demos/avisapago",
    playStoreUrl: "https://play.google.com/store/apps/details?id=pe.yapevoz",
    guide: "aviso-de-pago-por-voz-yape-plin",
    faqs: [
      { q: "¿Qué hace AvisaPago?", a: "Dice en voz alta cada pago de Yape o Plin que llega a su negocio, con el nombre de quien pagó y el monto, y lo reenvía cifrado a los celulares de quienes cobran en la caja." },
      { q: "¿Sirve para detectar Yapes falsos?", a: "Sí, ese es su objetivo: si el celular no anuncia el pago, el pago no llegó. Así no depende de una captura de pantalla que el cliente le muestra." },
      { q: "¿Puede mover mi dinero o pide mis claves?", a: "No. AvisaPago no pide claves ni puede mover su dinero: solo lee los avisos de pago, y el historial se guarda en su propio celular." },
      { q: "¿En qué celulares funciona?", a: "En celulares Android 8 o más nuevos. Se descarga desde Google Play buscando AvisaPago y, al abrirla, una guía con voz le acompaña paso a paso." },
      { q: "¿Qué pasa si cobra otra persona del negocio?", a: "El pago que llega al celular del dueño se reenvía cifrado a los celulares de la caja, así su hijo, su esposa o su trabajador escuchan el pago también." },
      { q: "¿Cómo se instala?", a: "Desde Google Play, buscando AvisaPago. Al abrirla por primera vez, una guía con voz le acompaña paso a paso para activar la lectura de los avisos de pago." },
      { q: "¿Cómo sé que la app está funcionando?", a: "Tiene un semáforo: en verde, todo está en orden; si cambia de color, la app le dice qué arreglar." },
      { q: "¿Está afiliada a Yape, Plin o algún banco?", a: "No. AvisaPago es un producto independiente de Tu Web Accesible y no está afiliado a Yape, a Plin ni al BCP." },
    ],
  },
  {
    slug: "bodegasmart",
    name: "BodegaSmart",
    video: {
      src: "/videos/bodegasmart.mp4",
      poster: "/videos/bodegasmart-portada.webp",
      titulo: "Una venta en la bodega con BodegaSmart: del primer producto a la ganancia del día",
      descripcion: "Caso completo en BodegaSmart, con subtítulos y datos de ejemplo: productos al carrito, cobro con vuelto, detalle de la venta, fiados, productos por vencer y ganancia del día.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT37S",
      ancho: 720,
      alto: 1280,
    },
    logo: "/productos/bodegasmart.png",
    logoNombre: { claro: "/productos/bodegasmart-nombre-claro.svg", oscuro: "/productos/bodegasmart-nombre-oscuro.svg", ancho: 640, alto: 99 },
    tag: "Producto para bodegas",
    audience: "Bodegas y tiendas de barrio",
    metaTitle: "Sistema para bodegas en Lima y Callao | BodegaSmart",
    metaDescription:
      "Sistema para bodegas en Lima y Callao: cobra en 2 o 3 toques con la cámara del celular, inventario, vencimientos, cierre de turno y ganancia neta real.",
    description:
      "El punto de venta de su bodega en el celular de cada vendedora: cobro en 2 o 3 toques usando la cámara como escáner, inventario de sala y almacén, vencimientos, compras, cierre de turno y la ganancia neta real para la dueña.",
    origin: [
      "BodegaSmart nació como el sistema a medida de una bodega de barrio que ya tenía un POS con lectora USB y PC, pero no lo usaba: en hora punta registrar la venta tomaba más tiempo que cobrar al ojo. Hoy es un producto propio, disponible para cualquier bodega o tienda pequeña.",
      "Cada vendedora cobra desde su propio celular, sin hacer cola en un único lector, y funciona aunque se caiga el internet: las ventas se guardan y se sincronizan solas sin duplicarse.",
    ],
    features: [
      { name: "Cobro en 2 o 3 toques", detail: "La cámara del celular funciona como escáner de código de barras." },
      { name: "Sala y almacén", detail: "Stock separado por ubicación, con semáforo y traspaso en 2 toques." },
      { name: "Vencimientos y merma", detail: "Lotes por vencer en los próximos 7 días y registro de pérdidas." },
      { name: "Compras", detail: "Factura del proveedor con el margen resultante en vivo." },
      { name: "Cierre de turno", detail: "Arqueo por vendedora, sin tocar los turnos de las demás." },
      { name: "Panel de la dueña", detail: "Ganancia neta, rentabilidad y qué reponer, oculto para las vendedoras." },
      { name: "Fiados", detail: "Lo que cada cliente debe queda anotado a su nombre, sin hojas sueltas." },
      { name: "Boleta y modo sin internet", detail: "Boleta por WhatsApp, PDF o impresora térmica; ventas guardadas sin conexión." },
    ],
    faqs: [
      { q: "¿Qué es BodegaSmart?", a: "Es un punto de venta e inventario para bodegas y tiendas de barrio en Perú que funciona en el celular de cada vendedora: cobro con la cámara como escáner, stock de sala y almacén, vencimientos, compras, cierre de turno y la ganancia neta para la dueña." },
      { q: "¿Necesito una lectora de códigos de barras?", a: "No. La cámara del celular funciona como escáner, y cada vendedora cobra desde su propio celular en 2 o 3 toques, sin hacer cola en un solo lector." },
      { q: "¿Qué pasa si se cae el internet?", a: "Puede seguir vendiendo: las ventas se guardan en el celular y se sincronizan solas cuando vuelve la conexión, sin duplicarse." },
      { q: "¿Me avisa de los productos por vencer?", a: "Sí. Muestra los lotes que vencen en los próximos 7 días y permite registrar la merma, para que las pérdidas no pasen desapercibidas." },
      { q: "¿Cómo registro lo que le compro al proveedor?", a: "Desde el módulo de compras, con la factura del proveedor. Al cargarla, el sistema muestra en vivo el margen que le queda en cada producto, para decidir el precio de venta con datos." },
      { q: "¿Puedo separar el stock de la sala y del almacén?", a: "Sí. El stock se lleva por ubicación, con un semáforo de lo que se está acabando, y pasar productos del almacén a la sala toma 2 toques." },
      { q: "¿Las vendedoras ven las ganancias del negocio?", a: "No. El panel de la dueña, con ganancia neta, rentabilidad y qué reponer, está oculto para las vendedoras. Cada una ve y cierra solo su propio turno." },
      { q: "¿Puedo llevar los fiados?", a: "Sí. BodegaSmart lleva los fiados de cada cliente, a su nombre, para que no dependan de una hoja suelta ni de la memoria." },
      { q: "¿Cómo entrego el comprobante al cliente?", a: "Puede enviar la boleta por WhatsApp, descargarla en PDF o imprimirla en una impresora térmica." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Un día en su bodega con BodegaSmart",
        parrafos: [
          "En hora punta, cada vendedora cobra desde su propio celular: apunta la cámara al código de barras y la venta sale en 2 o 3 toques, sin hacer cola en una sola lectora. Si se cae el internet, sigue vendiendo y las ventas se sincronizan solas al volver la conexión.",
          "Cuando llega el proveedor, la factura se registra en compras y el margen de cada producto se ve en el momento. Lo que se baja del almacén a la sala se traspasa en 2 toques, y los lotes que vencen en los próximos 7 días aparecen antes de que se pierdan.",
          "Al cerrar, cada vendedora hace el arqueo de su propio turno. La dueña ve en su panel, oculto para las vendedoras, la ganancia neta real del día, qué productos rinden más y qué toca reponer.",
        ],
      },
    ],
    capturas: [
      { src: "/capturas/bodegasmart/bodegasmart-01-pos.webp", alt: "BodegaSmart: pantalla de venta con los productos más vendidos y el total por cobrar, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/bodegasmart/bodegasmart-02-panel.webp", alt: "BodegaSmart: panel del día con ganancia neta, ventas y productos por pedir, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/bodegasmart/bodegasmart-03-vencimientos.webp", alt: "BodegaSmart: productos por vencer, ordenados por urgencia, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/bodegasmart/bodegasmart-04-credito.webp", alt: "BodegaSmart: fiados con lo que debe cada cliente y desde cuándo, con datos de ejemplo", ancho: 720, alto: 1440 },
    ],
    demoUrl: "/demos/bodegasmart",
    guide: "cuaderno-excel-o-sistema-para-bodega",
  },
  {
    slug: "tienda-online",
    name: "Tienda Online",
    video: {
      src: "/videos/tienda-online.mp4",
      poster: "/videos/tienda-online-portada.webp",
      titulo: "Una venta completa en su Tienda Online: del catálogo al pedido empacado",
      descripcion: "Caso completo en Tienda Online, con subtítulos y datos de ejemplo: búsqueda por código, carrito, pago con Yape o Plin reconocido solo, panel de pedidos, stock y ventas.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT47S",
      ancho: 720,
      alto: 1280,
    },
    capturas: [
      { src: "/capturas/tienda-online/tienda-online-01-codigo.webp", alt: "Tienda Online: búsqueda de un producto por el código que se vio en el video, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/tienda-online/tienda-online-02-pagar.webp", alt: "Tienda Online: pedido con el monto exacto para pagar con Yape o Plin y el tiempo de reserva del stock, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/tienda-online/tienda-online-03-pedidos.webp", alt: "Tienda Online: panel con los pedidos por empacar, por enviar y los que esperan pago, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/tienda-online/tienda-online-04-detalle.webp", alt: "Tienda Online: detalle de un pedido pagado con los productos y la dirección de entrega, con datos de ejemplo", ancho: 720, alto: 1440 },
    ],
    demoUrl: "/demos/tienda-online",
    logo: "/productos/tienda-online.png",
    logoNombre: { claro: "/productos/tiendaonline-nombre-claro.svg", oscuro: "/productos/tiendaonline-nombre-oscuro.svg", ancho: 590, alto: 106 },
    tag: "Producto para tiendas online",
    audience: "Negocios que venden por TikTok, Instagram y WhatsApp",
    metaTitle: "Tienda online para vender por TikTok con Yape | Tienda Online",
    metaDescription:
      "Tienda virtual para negocios de Lima y Callao: catálogo por código, carrito, pedidos con pago por Yape o Plin conciliado automáticamente y panel de envíos.",
    description:
      "Su tienda virtual lista para vender desde TikTok y WhatsApp: catálogo con búsqueda por código, carrito, pedidos con pago por Yape o Plin confirmado automáticamente y un panel para empacar y enviar cada pedido.",
    origin: [
      "Tienda Online nació como la tienda virtual a medida de Adaris Joyería, un negocio de charms y pulseras que vendía por videos y lives de TikTok y recibía los pedidos uno por uno por WhatsApp. Hoy es un producto propio, disponible para cualquier negocio que venda por redes sociales.",
      "La clienta busca el código que vio en el video, arma su pedido y paga con Yape o Plin; la tienda reconoce el pago y la dueña solo confirma, empaca y envía.",
    ],
    features: [
      { name: "Catálogo por código", detail: "La clienta escribe el código que vio en el video y encuentra el producto al instante." },
      { name: "Carrito persistente", detail: "El carrito se conserva aunque cierre TikTok y vuelva a abrir el link." },
      { name: "Pago con Yape o Plin", detail: "Conciliación automática del pago con el pedido, integrada con AvisaPago." },
      { name: "Reserva de stock", detail: "Si nadie paga en 4 horas, el pedido vence y las piezas vuelven a estar disponibles." },
      { name: "Panel de pedidos", detail: "Estados de pago, empacado y envío, con zonas de envío a Lima y provincias." },
      { name: "Origen de cada venta", detail: "Sabe si el pedido vino de TikTok, un live, Instagram o WhatsApp." },
      { name: "Importación de productos", detail: "Carga del catálogo desde CSV o Excel." },
    ],
    // La demo usa una «Tienda Demo» inventada: la tienda de la clienta no se enlaza en ningún lado (pedido de Manu, 15 dic 2026).
    faqs: [
      { q: "¿Qué es Tienda Online?", a: "Es una tienda virtual para negocios en Perú que venden por TikTok, Instagram y WhatsApp: catálogo con búsqueda por código, carrito, pago con Yape o Plin confirmado automáticamente y un panel para empacar y enviar cada pedido." },
      { q: "¿Cómo encuentra la clienta el producto que vio en un video?", a: "Escribe el código que vio en el video o en el live y la tienda le muestra el producto al instante, sin recorrer todo el catálogo." },
      { q: "¿Cómo se confirma el pago por Yape o Plin?", a: "La tienda concilia el pago con el pedido de forma automática, integrada con AvisaPago. Usted no tiene que revisar captura por captura." },
      { q: "¿Qué pasa si alguien hace un pedido y no paga?", a: "Las piezas quedan reservadas por 4 horas; si nadie paga en ese tiempo, el pedido vence y el stock vuelve a estar disponible." },
      { q: "¿Qué pasa si la clienta cierra TikTok antes de pagar?", a: "Su carrito se conserva: cuando vuelve a abrir el link de la tienda, encuentra los mismos productos y puede terminar su pedido." },
      { q: "¿Puedo enviar a provincias?", a: "Sí. El panel maneja zonas de envío a Lima y provincias, con los estados de pago, empacado y envío de cada pedido." },
      { q: "¿Puedo saber de dónde viene cada venta?", a: "Sí. Cada pedido registra si vino de TikTok, un live, Instagram o WhatsApp, para saber qué canal le está vendiendo más." },
      { q: "¿Tengo que cargar los productos uno por uno?", a: "No. El catálogo se puede importar desde un archivo CSV o Excel." },
    ],
    secciones: [
      {
        eyebrow: "En la práctica",
        titulo: "Del live de TikTok al pedido empacado",
        parrafos: [
          "En el video o en el live, cada producto lleva su código. La clienta abre el link de la tienda, escribe ese código y encuentra la pieza al instante, sin recorrer todo el catálogo. Si cierra TikTok y vuelve después, su carrito sigue ahí.",
          "Al hacer el pedido, las piezas quedan reservadas y la clienta paga con Yape o Plin. La tienda reconoce el pago y lo concilia con su pedido; si nadie paga en 4 horas, el pedido vence y el stock vuelve a estar disponible.",
          "La dueña ya no revisa captura por captura: en el panel ve qué pedidos están pagados, los empaca, elige la zona de envío a Lima o provincias y sabe si cada venta vino de TikTok, un live, Instagram o WhatsApp.",
        ],
      },
    ],
    guide: "tienda-online-o-whatsapp",
  },
  {
    slug: "qolque",
    name: "Qolque",
    video: {
      src: "/videos/qolque.mp4",
      poster: "/videos/qolque-portada.webp",
      titulo: "Un gasto del día con Qolque: de la compra a cuánto le queda del mes",
      descripcion: "Caso completo en Qolque, con subtítulos y datos de ejemplo: registrar un gasto, ver cuánto queda del mes, todas las cuentas, pagos pendientes, presupuestos con semáforo y metas de ahorro.",
      subido: "2026-12-23T00:00:00-05:00",
      duracion: "PT37S",
      ancho: 720,
      alto: 1280,
    },
    logo: "/productos/qolque.png",
    logoNombre: { claro: "/productos/qolque-nombre-claro.svg", oscuro: "/productos/qolque-nombre-oscuro.svg", ancho: 362, alto: 106 },
    tag: "Producto para finanzas personales",
    audience: "Personas y familias que quieren ordenar su dinero",
    metaTitle: "App de finanzas personales en soles para Perú | Qolque",
    metaDescription:
      "App Android de finanzas personales en soles: anota solos sus Yape, Plin y pagos del banco, y ordena pagos fijos, deudas, presupuestos y metas de ahorro.",
    description:
      "Su plata clara, sin anotar nada: una app Android que lee los avisos de Yape, Plin y su banco, anota solos sus ingresos y gastos, y ordena sus pagos fijos, deudas, presupuestos y metas de ahorro en soles.",
    origin: [
      "Qolque, \"dinero\" en quechua, nació como una app propia para resolver una pregunta que casi nadie puede responder a fin de mes: en qué se fue la plata. Los gastos chicos, el yapeo de la combi o de la bodega, nunca se anotan. Hoy es una app Android hecha en Perú.",
      "Por eso Qolque no depende de que usted anote: lee los avisos de Yape, Plin y su banco y registra cada movimiento con su categoría. Un gasto en efectivo se anota hablando, y la app avisa 3 días antes y el mismo día de cada vencimiento.",
    ],
    features: [
      { name: "Registro automático", detail: "Lee los avisos de Yape, Plin, BCP, Interbank, BBVA y Scotiabank y anota solo cada ingreso y gasto. Lo que no está claro va a «Por revisar» y usted decide." },
      { name: "Todas sus cuentas juntas", detail: "Efectivo, Yape, Plin y bancos, con el saldo de cada una y el total. Los saldos salen ocultos al abrir la app y se ven con un toque." },
      { name: "Pagos fijos y vencimientos", detail: "Luz, agua, alquiler y cuotas de los próximos 30 días, con aviso 3 días antes y el mismo día. Si paga un recibo por Yape o Plin, lo reconoce y lo marca como pagado." },
      { name: "Deudas y abonos", detail: "Lo que debe y lo que le deben, con cuotas, abonos y cuánto falta." },
      { name: "Presupuestos con semáforo", detail: "Un límite por categoría, con aviso al 80 % y al 100 %." },
      { name: "Metas de ahorro", detail: "Cuánto le falta y la cuota mensual que le conviene para llegar." },
      { name: "Anota hablando", detail: "«Gasté diez soles en el menú»: registra un gasto en efectivo sin abrir la app." },
      { name: "Cierre de mes", detail: "Revise cómo le fue: lo pendiente se pasa al mes siguiente, se paga o se perdona." },
    ],
    secciones: [
      {
        eyebrow: "Sus datos",
        titulo: "Su plata es asunto suyo",
        parrafos: [
          "Sus movimientos, saldos y deudas se guardan en su propio celular. El servidor de Qolque solo guarda su correo de Google y su plan; nunca recibe sus gastos ni el texto de los avisos.",
          "Qolque revisa de qué app viene cada aviso y solo lee los de Yape, Plin y bancos: los de WhatsApp, redes o correo se descartan sin leerlos. El respaldo va a una carpeta oculta de su propio Google Drive, así que si cambia de celular recupera todo.",
          "No le pide la clave de su banco ni de sus tarjetas, y la app no tiene publicidad.",
        ],
      },
    ],
    capturas: [
      { src: "/capturas/qolque/qolque-01-inicio.webp", alt: "Qolque: inicio con lo que queda para gastar en el mes, el saldo de las cuentas y los últimos movimientos, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/qolque/qolque-02-movimientos.webp", alt: "Qolque: ingresos y gastos del mes anotados solos desde Yape y Plin, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/qolque/qolque-03-pagos.webp", alt: "Qolque: pagos del mes con lo pagado, lo pendiente y la fecha de vencimiento, con datos de ejemplo", ancho: 720, alto: 1440 },
      { src: "/capturas/qolque/qolque-04-presupuestos.webp", alt: "Qolque: presupuesto por categoría con lo gastado y lo que queda, con datos de ejemplo", ancho: 720, alto: 1440 },
    ],
    demoUrl: "/demos/qolque",
    faqs: [
      { q: "¿Qué es Qolque?", a: "Es una app Android de finanzas personales hecha en Perú. Lee los avisos de Yape, Plin y su banco y anota solos sus ingresos y gastos en soles; además ordena sus pagos fijos, deudas, presupuestos y metas de ahorro." },
      { q: "¿Tengo que anotar cada gasto?", a: "No. Los pagos por Yape, Plin o el banco se registran solos al llegar el aviso. Solo los gastos en efectivo se anotan, y basta con decirlo en voz alta, por ejemplo «gasté diez soles en el menú»." },
      { q: "¿Es seguro darle acceso a mis notificaciones?", a: "Qolque solo lee los avisos de Yape, Plin y bancos; los demás se descartan sin leerlos. Todo se procesa en su celular, el texto de los avisos nunca se envía a ningún servidor y puede apagar la lectura cuando quiera." },
      { q: "¿Qolque se conecta a mi banco?", a: "No. No le pide claves bancarias ni datos de tarjetas: solo lee los avisos que su banco ya le envía al celular." },
      { q: "¿Me avisa cuando vence un pago o una cuota?", a: "Sí. Ve todo lo que vence en los próximos 30 días y recibe un aviso 3 días antes y otro el mismo día del vencimiento." },
      { q: "¿Qué pasa si cambio de celular?", a: "El respaldo se guarda en una carpeta oculta de su propio Google Drive. Al entrar con la misma cuenta de Google en el celular nuevo, recupera todo." },
      { q: "¿Cómo la consigo?", a: "Por ahora se la enviamos por WhatsApp y le ayudamos a instalarla en su Android. Muy pronto estará en Google Play." },
    ],
    guide: "presupuesto-mensual-en-soles",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
