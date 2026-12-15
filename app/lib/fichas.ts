// Contenido de diseño de cada ficha /software/[slug]: color de marca, pantalla de ejemplo,
// el problema en palabras del cliente y los tres pasos. El texto de producto (títulos, H1,
// módulos, FAQ) sigue en products.ts. Aquí no van precios ni nombres de clientes.

export type Tono = "ok" | "proceso" | "pendiente" | "alerta";

export type Mockup =
  | {
      tipo: "tablero" | "celular";
      barra: string;
      aviso?: { origen: string; texto: string };
      filas: { titulo: string; detalle: string; estado?: string; tono?: Tono; valor?: string }[];
      pie?: { etiqueta: string; valor: string };
    }
  | {
      tipo: "chat";
      barra: string;
      mensajes: { de: "cliente" | "negocio"; texto: string }[];
    };

export type Ficha = {
  // Color del logo: `claro` sobre fondo claro y `oscuro` sobre fondo oscuro, ambos ≥4.5:1 como texto.
  acento: { claro: string; oscuro: string };
  // Parte del H1 que va en color de marca (debe existir tal cual dentro del H1).
  clave: string;
  mockup: Mockup;
  problema: { titulo: string; items: { frase: string; detalle: string }[] };
  pasos: { titulo: string; detalle: string }[];
};

export const fichas: Record<string, Ficha> = {
  restaurantsmart: {
    acento: { claro: "#8E2DE2", oscuro: "#FF5FA8" },
    clave: "restaurantes",
    mockup: {
      tipo: "tablero",
      barra: "Salón y delivery · hoy",
      filas: [
        { titulo: "Mesa 4", detalle: "Dos sub-cuentas", estado: "En cocina", tono: "proceso" },
        { titulo: "Delivery", detalle: "Pedido por WhatsApp", estado: "Asignado", tono: "proceso" },
        { titulo: "Mesa 7", detalle: "Menú del día", estado: "Cobrada", tono: "ok" },
        { titulo: "Delivery", detalle: "Combo del día", estado: "Entregado", tono: "ok" },
      ],
      pie: { etiqueta: "Caja del turno", valor: "Abierta" },
    },
    problema: {
      titulo: "Los pedidos llegan por todos lados y al cierre la caja no cuadra.",
      items: [
        { frase: "«¿Ese pedido ya salió?»", detalle: "El delivery vive en cuadernos y grupos de WhatsApp. Aquí cada pedido tiene su estado en un solo panel." },
        { frase: "«El combo se cobró mal»", detalle: "En hora punta los descuentos se sacan a mano. El sistema arma el combo y calcula el total solo." },
        { frase: "«La caja no cuadra»", detalle: "Salón, delivery y empresas se cobran por separado. Cada cobro entra al turno correcto con su método de pago." },
      ],
    },
    pasos: [
      { titulo: "Toma el pedido", detalle: "En el salón desde la mesa, y por WhatsApp el bot atiende el delivery." },
      { titulo: "Cocina lo recibe solo", detalle: "La comanda se imprime en la impresora térmica y el delivery se asigna a un motorizado." },
      { titulo: "Cierra con sus números", detalle: "Apertura, arqueo y ventas por canal salen del sistema al cerrar el turno." },
    ],
  },
  comandachat: {
    acento: { claro: "#6A2BD8", oscuro: "#FF6EC0" },
    clave: "WhatsApp con IA",
    mockup: {
      tipo: "chat",
      barra: "WhatsApp del restaurante",
      mensajes: [
        { de: "cliente", texto: "Hola, ¿me pasa la carta?" },
        { de: "negocio", texto: "Claro, aquí tiene la carta de hoy. ¿Qué le provoca?" },
        { de: "cliente", texto: "Un menú del día, por favor." },
        { de: "negocio", texto: "Listo, su pedido pasó a cocina. Si paga con Yape, mándenos la captura por aquí." },
        { de: "cliente", texto: "Captura de Yape enviada" },
      ],
    },
    problema: {
      titulo: "En plena hora punta nadie alcanza a contestar el WhatsApp.",
      items: [
        { frase: "«¿Me pasa la carta?»", detalle: "Los clientes escriben a la vez y esperan. ComandaChat les manda la carta en el momento." },
        { frase: "«Anoté mal el pedido»", detalle: "Copiar pedidos del chat a un papel trae errores. La comanda llega sola a cocina." },
        { frase: "«¿Ya pagó o no?»", detalle: "Las capturas de Yape se pierden entre mensajes. Cada una llega a su panel para que usted la revise." },
      ],
    },
    pasos: [
      { titulo: "El cliente escribe", detalle: "Pide la carta por el WhatsApp de su restaurante y ComandaChat se la manda." },
      { titulo: "Se arma el pedido", detalle: "Con su carta, sus precios y su menú, el pedido elegido pasa como comanda a cocina." },
      { titulo: "Usted verifica el pago", detalle: "La captura del Yape llega a su panel y usted la da por buena." },
    ],
  },
  tallersmart: {
    acento: { claro: "#7A5F00", oscuro: "#FFD000" },
    clave: "talleres mecánicos y de autogas",
    mockup: {
      tipo: "tablero",
      barra: "Órdenes de trabajo · hoy",
      filas: [
        { titulo: "Cambio de aceite", detalle: "Recibido con checklist", estado: "En proceso", tono: "proceso" },
        { titulo: "Revisión de frenos", detalle: "Esperando diagnóstico", estado: "Pendiente", tono: "pendiente" },
        { titulo: "Mantenimiento de GLP", detalle: "Repuestos registrados", estado: "Listo", tono: "ok" },
        { titulo: "Afinamiento", detalle: "Mecánico asignado", estado: "En proceso", tono: "proceso" },
      ],
      pie: { etiqueta: "Inventario", valor: "Alerta de stock" },
    },
    problema: {
      titulo: "El taller trabaja, pero el cuaderno no dice cómo va cada vehículo.",
      items: [
        { frase: "«¿Ya está listo mi carro?»", detalle: "Para responder hay que ir a buscar al mecánico. Aquí cada orden muestra si está pendiente, en proceso o lista." },
        { frase: "«Ese rayón ya estaba»", detalle: "Sin checklist de ingreso, un reclamo no tiene respaldo. La recepción registra kilometraje, combustible y daños previos." },
        { frase: "«Se acabó el repuesto»", detalle: "El stock se revisa cuando ya falta. El inventario avisa antes de que se acabe." },
      ],
    },
    pasos: [
      { titulo: "Recibe el vehículo", detalle: "Checklist digital de ingreso desde la tablet o el celular, en el mismo patio." },
      { titulo: "El taller avanza la orden", detalle: "El mecánico actualiza diagnóstico, repuestos y estado, y recepción y caja lo ven al instante." },
      { titulo: "Cobra y cierra", detalle: "Efectivo, Yape, Plin, transferencia o Visa, cada pago con su foto, y el reporte del día listo." },
    ],
  },
  copilotosmart: {
    acento: { claro: "#7A5F00", oscuro: "#FFCC1F" },
    clave: "conductores",
    mockup: {
      tipo: "celular",
      barra: "Su jornada de hoy",
      filas: [
        { titulo: "Uber", detalle: "Ingresos anotados", estado: "Listo", tono: "ok" },
        { titulo: "InDriver", detalle: "Ingresos anotados", estado: "Listo", tono: "ok" },
        { titulo: "DiDi", detalle: "Ingresos anotados", estado: "Listo", tono: "ok" },
        { titulo: "Combustible", detalle: "Gasto descontado", estado: "Descontado", tono: "proceso" },
      ],
      pie: { etiqueta: "Aviso", valor: "Su SOAT vence pronto" },
    },
    problema: {
      titulo: "Lo que muestra la app de taxi no es lo que le queda en el bolsillo.",
      items: [
        { frase: "«Hoy gané bien»", detalle: "Las apps muestran lo bruto. CopilotoSmart descuenta combustible, la cuota del auto y sus gastos." },
        { frase: "«¿Qué app me conviene?»", detalle: "Cada plataforma rinde distinto. Usted ve cuál le deja más en su jornada." },
        { frase: "«Se me venció el SOAT»", detalle: "SOAT, revisión técnica, brevete y certificación de gas: le avisa antes de que venzan." },
      ],
    },
    pasos: [
      { titulo: "Anota su jornada", detalle: "Ingresos de cada plataforma, gastos y kilometraje en menos de un minuto." },
      { titulo: "Ve su ganancia neta", detalle: "Lo que le queda por día, semana o mes, ya con sus gastos descontados." },
      { titulo: "Pregúntele al asistente", detalle: "Su horario más rentable o cómo va su mes, respondido con sus propios datos." },
    ],
  },
  barberiasmart: {
    acento: { claro: "#7D5C12", oscuro: "#D9AE45" },
    clave: "barbería",
    mockup: {
      tipo: "tablero",
      barra: "Agenda · hoy",
      filas: [
        { titulo: "Corte y barba", detalle: "Cita agendada", estado: "En curso", tono: "proceso" },
        { titulo: "Corte clásico", detalle: "Cita agendada", estado: "Confirmada", tono: "pendiente" },
        { titulo: "Corte", detalle: "Cliente sin cita", estado: "Registrado", tono: "ok" },
        { titulo: "Diseño de barba", detalle: "Cita agendada", estado: "Confirmada", tono: "pendiente" },
      ],
      pie: { etiqueta: "Comisiones", valor: "Se calculan solas" },
    },
    problema: {
      titulo: "La agenda, las comisiones y los clientes sin cita van cada uno por su lado.",
      items: [
        { frase: "«Ese turno ya estaba tomado»", detalle: "Dos citas a la misma hora. La agenda se actualiza al instante en todo el equipo." },
        { frase: "«Mi comisión no cuadra»", detalle: "Calcularla a mano trae reclamos. Se calcula sola al terminar cada cita." },
        { frase: "«Ese corte no se anotó»", detalle: "Los clientes sin cita quedan fuera del registro. Se anotan en dos toques y cuentan igual." },
      ],
    },
    pasos: [
      { titulo: "Configura a su equipo", detalle: "Define una vez el porcentaje de comisión de cada barbero." },
      { titulo: "Atiende citas y clientes sin cita", detalle: "Todo entra en los ingresos, el ranking y las comisiones del día." },
      { titulo: "Liquida cada periodo", detalle: "Cierra el pago de cada barbero con su historial de comisiones pendientes y pagadas." },
    ],
  },
  controlwash: {
    acento: { claro: "#0B4F8A", oscuro: "#5CB4FF" },
    clave: "car wash",
    mockup: {
      tipo: "tablero",
      barra: "Monitor del patio · hoy",
      filas: [
        { titulo: "Lavado y cera", detalle: "Colaborador asignado", estado: "En proceso", tono: "proceso" },
        { titulo: "Lavado de salón", detalle: "Colaborador asignado", estado: "En proceso", tono: "proceso" },
        { titulo: "Lavado básico", detalle: "Ticket por WhatsApp", estado: "Entregado", tono: "ok" },
        { titulo: "Motor e interior", detalle: "Ticket por WhatsApp", estado: "Entregado", tono: "ok" },
      ],
      pie: { etiqueta: "Cierre de caja", valor: "Por turno" },
    },
    problema: {
      titulo: "En el patio todo pasa rápido y el cuaderno no alcanza.",
      items: [
        { frase: "«¿Dónde está mi carro?»", detalle: "Ubicar un auto obliga a recorrer el patio. El tablero separa los autos en proceso y los entregados." },
        { frase: "«Mi comisión salió distinta»", detalle: "Cada colaborador cobra con otro esquema. Fijas, por servicio o mixtas, se calculan solas." },
        { frase: "«La caja no coincide»", detalle: "El efectivo esperado se compara con el contado, desde el turno anterior y no desde la medianoche." },
      ],
    },
    pasos: [
      { titulo: "Registra el ingreso", detalle: "La placa con la cámara del celular, el servicio y el colaborador, en segundos." },
      { titulo: "Sigue cada auto", detalle: "El tablero muestra qué está en proceso y qué se entregó, y la venta de mostrador va a la misma orden." },
      { titulo: "Cierra el turno", detalle: "Efectivo esperado contra contado, con solo los gastos pagados en efectivo." },
    ],
  },
  facturacionsmart: {
    acento: { claro: "#B04800", oscuro: "#FFB400" },
    clave: "directo a SUNAT",
    mockup: {
      tipo: "tablero",
      barra: "Comprobantes · hoy",
      filas: [
        { titulo: "Factura F001", detalle: "RUC validado", estado: "Aceptado", tono: "ok" },
        { titulo: "Boleta B001", detalle: "Firmada y enviada", estado: "Aceptado", tono: "ok" },
        { titulo: "Factura F001", detalle: "Respuesta CDR leída", estado: "Con observaciones", tono: "alerta" },
        { titulo: "Boleta B001", detalle: "Firmando", estado: "Enviando", tono: "proceso" },
      ],
      pie: { etiqueta: "Envío", valor: "Directo a SUNAT" },
    },
    problema: {
      titulo: "Cada comprobante depende de un facturador que usted no controla.",
      items: [
        { frase: "«¿Ese RUC existe?»", detalle: "Una factura con un RUC errado se cae. El RUC se valida antes de emitirla." },
        { frase: "«¿SUNAT lo aceptó?»", detalle: "La Constancia de Recepción se lee sola: aceptado, con observaciones o rechazado." },
        { frase: "«Me lo rechazaron»", detalle: "Un rechazo sin explicación frena la venta. Cada error se clasifica para resolverlo." },
      ],
    },
    pasos: [
      { titulo: "Registra la venta", detalle: "Factura o boleta electrónica, con el RUC validado antes de emitir." },
      { titulo: "Se firma y se envía", detalle: "Firma digital del comprobante y envío directo al servicio oficial de SUNAT." },
      { titulo: "Recibe la respuesta", detalle: "La respuesta de SUNAT leída y el PDF con su QR listo para el cliente." },
    ],
  },
  avisapago: {
    acento: { claro: "#0B6B44", oscuro: "#F2C744" },
    clave: "en voz alta",
    mockup: {
      tipo: "celular",
      barra: "AvisaPago",
      aviso: { origen: "Dice en voz alta", texto: "«Yape recibido de Rosa M., 25 soles»" },
      filas: [
        { titulo: "Rosa M.", detalle: "Yape · ahora", valor: "+S/ 25.00" },
        { titulo: "Juan P.", detalle: "Plin · hace 5 min", valor: "+S/ 12.50" },
        { titulo: "Carla T.", detalle: "Yape · hace 20 min", valor: "+S/ 8.00" },
      ],
      pie: { etiqueta: "Estado", valor: "Todo funciona" },
    },
    problema: {
      titulo: "Una captura de Yape se puede falsificar. El aviso real, no.",
      items: [
        { frase: "«Ya le yapeé»", detalle: "El cliente muestra una pantalla y se va. AvisaPago dice en voz alta quién pagó y cuánto." },
        { frase: "«No escuché el celular»", detalle: "Quien cobra no tiene el celular del dueño. El pago se reenvía cifrado a los celulares de caja." },
        { frase: "«¿Cuánto entró hoy?»", detalle: "El historial y el cierre del día muestran cuánto entró por cada medio." },
      ],
    },
    pasos: [
      { titulo: "Instala la app", detalle: "En el celular Android que recibe sus Yape y Plin, desde Google Play." },
      { titulo: "Enlaza la caja", detalle: "Los celulares de quienes cobran reciben cada pago, cifrado." },
      { titulo: "Escucha cada pago", detalle: "Nombre y monto en voz alta, al instante y sin internet." },
    ],
  },
  bodegasmart: {
    acento: { claro: "#C2410C", oscuro: "#F26A2E" },
    clave: "bodegas",
    mockup: {
      tipo: "celular",
      barra: "Venta en curso",
      filas: [
        { titulo: "Gaseosa 500 ml", detalle: "Escaneado con la cámara", estado: "Listo", tono: "ok" },
        { titulo: "Arroz 1 kg", detalle: "Escaneado con la cámara", estado: "Listo", tono: "ok" },
        { titulo: "Pan de molde", detalle: "Lote por vencer", estado: "Revisar", tono: "alerta" },
      ],
      pie: { etiqueta: "Cobrar con", valor: "Yape · Plin · Efectivo" },
    },
    problema: {
      titulo: "En la bodega se vende todo el día, pero la ganancia real no se ve.",
      items: [
        { frase: "«¿Cuánto cuesta esto?»", detalle: "Buscar precios con la cola esperando. La cámara lee el código y cobra en 2 o 3 toques." },
        { frase: "«Se venció en el estante»", detalle: "Lo que vence se descubre tarde. Ve los lotes que vencen en los próximos 7 días." },
        { frase: "«¿Cuánto gané de verdad?»", detalle: "Vender no es ganar. El panel de la dueña muestra la ganancia neta, oculto para las vendedoras." },
      ],
    },
    pasos: [
      { titulo: "Escanea y cobra", detalle: "La vendedora usa la cámara del celular como escáner y cobra en 2 o 3 toques." },
      { titulo: "Repone desde el almacén", detalle: "Stock de sala y almacén separado, con traspaso en 2 toques." },
      { titulo: "Cierra el turno", detalle: "Arqueo por vendedora, y la dueña ve la ganancia y qué reponer." },
    ],
  },
  "tienda-online": {
    acento: { claro: "#C2185B", oscuro: "#FF9A2E" },
    clave: "Yape y Plin",
    mockup: {
      tipo: "celular",
      barra: "Su tienda",
      filas: [
        { titulo: "Polo básico", detalle: "Código P-12", estado: "En el carrito", tono: "proceso" },
        { titulo: "Casaca", detalle: "Código C-07", estado: "Reservado", tono: "pendiente" },
        { titulo: "Pedido del live", detalle: "Pago confirmado", estado: "Por empacar", tono: "ok" },
      ],
      pie: { etiqueta: "Pago", valor: "Yape o Plin" },
    },
    problema: {
      titulo: "Se vende en el live, pero los pedidos se pierden entre mensajes.",
      items: [
        { frase: "«¿Cuál era el código?»", detalle: "La clienta vio el producto en el video. Escribe el código y lo encuentra al instante." },
        { frase: "«Se me cerró TikTok»", detalle: "El carrito sigue ahí aunque cierre la app y vuelva a abrir el link." },
        { frase: "«Lo separé y no pagó»", detalle: "Si nadie paga en 4 horas, el pedido vence y las piezas vuelven a estar disponibles." },
      ],
    },
    pasos: [
      { titulo: "Comparte el link", detalle: "En el live o en sus videos, la clienta entra a su tienda y busca por código." },
      { titulo: "La clienta paga", detalle: "Con Yape o Plin, y el pago se cruza solo con el pedido gracias a AvisaPago." },
      { titulo: "Empaca y envía", detalle: "Desde el panel, con el estado de pago, empacado y envío de cada pedido." },
    ],
  },
  qolque: {
    acento: { claro: "#0D5A30", oscuro: "#F0B44A" },
    clave: "anota sola sus gastos",
    mockup: {
      tipo: "celular",
      barra: "Qolque",
      aviso: { origen: "Yape · ahora", texto: "Le yapearon S/ 25.00" },
      filas: [
        { titulo: "Rosa M.", detalle: "Yape · se anotó solo", valor: "+S/ 25.00" },
        { titulo: "Menú del día", detalle: "Efectivo · hace 1 h", valor: "−S/ 12.00" },
        { titulo: "Luz", detalle: "Banco · ayer", valor: "−S/ 89.40" },
      ],
      pie: { etiqueta: "Próximo pago", valor: "Alquiler · en 3 días" },
    },
    problema: {
      titulo: "Nadie anota cada yapeo chico. Por eso a fin de mes no cuadra.",
      items: [
        { frase: "«¿En qué se me fue?»", detalle: "Los gastos chicos no se anotan. Con Qolque se anotan solos, cada uno con su categoría." },
        { frase: "«Se me pasó la fecha»", detalle: "Agua, luz, cuotas: Qolque le avisa 3 días antes y el mismo día." },
        { frase: "«¿Esto ya lo pagué?»", detalle: "Si paga un recibo por Yape o Plin, Qolque lo reconoce y lo marca como pagado." },
      ],
    },
    pasos: [
      { titulo: "Instala la app", detalle: "Se la enviamos para su Android y le ayudamos a instalarla." },
      { titulo: "Activa la lectura de avisos", detalle: "Qolque solo lee los avisos de Yape, Plin y su banco." },
      { titulo: "Su plata se anota sola", detalle: "Cada movimiento queda registrado, y lo que no está claro va a «Por revisar»." },
    ],
  },
};
