// Textos propios de las páginas en vivo (/demos/...): un día de ejemplo contado paso a paso,
// qué mirar en el programa y preguntas sobre la demo. No repite la ficha /software/[slug].
// Reglas: solo funciones que ya figuran en products.ts, montos siempre como ejemplo del negocio
// del cliente (nunca precios nuestros) y sin nombres de clientes reales.

export type TextoDemo = {
  // Descripción para Google (≤160 caracteres).
  descripcion: string;
  dia: { titulo: string; intro: string; momentos: { hora: string; titulo: string; texto: string }[] };
  mirar: { titulo: string; texto: string }[];
  preguntas: { q: string; a: string }[];
};

// Clave: slug del producto en products.ts.
export const textosDemo: Record<string, TextoDemo> = {
  tallersmart: {
    descripcion:
      "Mire MecaSoft con datos de ejemplo: un carro desde que entra al taller hasta que se cobra, en video, con pantallas reales y qué revisar en cada una.",
    dia: {
      titulo: "Un cambio de frenos, de la recepción al cobro",
      intro: "Un caso inventado, con los mismos pasos que daría su taller.",
      momentos: [
        { hora: "8:30", titulo: "Entra el carro", texto: "Recepción escribe la placa en la tablet. Si ese carro ya vino antes, aparece lo que se le hizo. Se anotan el kilometraje, el combustible y un rayón en la puerta, y el cliente firma ahí mismo." },
        { hora: "9:15", titulo: "El mecánico revisa", texto: "Abre la orden en su celular, escribe el diagnóstico y la pasa a «en proceso». En recepción el cambio se ve al instante, sin ir al patio a preguntar." },
        { hora: "11:00", titulo: "Salen los repuestos", texto: "Las pastillas de freno se cargan a esa orden y se descuentan del inventario. Si quedan pocas, salta la alerta de stock." },
        { hora: "12:40", titulo: "Listo y cobrado", texto: "La orden pasa a «listo». El cliente paga con Yape, se guarda la foto del comprobante y el cobro entra a la caja del día." },
      ],
    },
    mirar: [
      { titulo: "El dashboard", texto: "Cuántas órdenes están pendientes y en proceso, y cómo va la meta del día. Es lo primero que ve el dueño al abrir el sistema." },
      { titulo: "El detalle de una orden", texto: "Diagnóstico, repuestos, mano de obra, mecánico asignado y cronómetro en una sola pantalla. Compárelo con lo que hoy anota en el cuaderno." },
      { titulo: "Los mecánicos", texto: "Órdenes atendidas, ingresos y tiempo promedio de cada uno. Sirve para repartir el trabajo con datos." },
      { titulo: "La vista en el celular", texto: "Es el mismo sistema, acomodado a una pantalla pequeña. Ahí es donde el mecánico lo usa todo el día." },
    ],
    preguntas: [
      { q: "¿Los carros y clientes de la demo son reales?", a: "No. Las pantallas son del programa real, pero las placas, los clientes y los montos son de ejemplo." },
      { q: "¿Cuánto dura el video?", a: "55 segundos, con subtítulos. Muestra un caso completo: ingreso, checklist, orden de trabajo, repuestos, cobro y dashboard actualizado." },
      { q: "¿Puedo verlo con los datos de mi taller?", a: "Sí. Escríbanos por WhatsApp y le mostramos cómo quedaría con sus servicios. Si ya tiene su lista de repuestos en Excel, se puede importar." },
    ],
  },
  copilotosmart: {
    descripcion:
      "Cómo se usa CopilotoSmart en una jornada de ejemplo: lo que entra por Uber, InDriver y DiDi, lo que se descuenta y cuánto le queda al conductor.",
    dia: {
      titulo: "Una jornada con tres apps y una sola cuenta",
      intro: "Montos de ejemplo, para que vea la diferencia entre lo que entra y lo que queda.",
      momentos: [
        { hora: "6:30", titulo: "Antes de salir", texto: "La app le recuerda que su SOAT está por vencer. Lo sabe con tiempo, no cuando lo detienen en la pista." },
        { hora: "14:00", titulo: "Carga combustible", texto: "Anota S/ 55 de combustible. Si el gasto se sale de lo normal para usted, recibe una alerta." },
        { hora: "19:00", titulo: "Cierra la jornada", texto: "Registra S/ 90 de Uber, S/ 70 de InDriver, S/ 40 de DiDi y 140 kilómetros recorridos. Le toma menos de un minuto." },
        { hora: "19:01", titulo: "Ve lo que le quedó", texto: "Entraron S/ 200. Menos S/ 55 de combustible, S/ 50 de la cuota del auto y S/ 15 de otros gastos, le quedan S/ 80. Ese es el número que las apps de taxi no le muestran." },
      ],
    },
    mirar: [
      { titulo: "Bruto contra neto", texto: "Compare lo que facturó con lo que le quedó. En el ejemplo, de cada S/ 10 que entraron, S/ 4 son ganancia." },
      { titulo: "El costo por kilómetro", texto: "S/ 55 entre 140 kilómetros son unos 39 céntimos por kilómetro solo en combustible. Con ese dato decide si un viaje lejano le conviene." },
      { titulo: "Qué plataforma rinde más", texto: "Cada app se registra por separado, así que la comparación sale de sus propias jornadas y no de lo que cuentan otros conductores." },
      { titulo: "El asistente", texto: "Pregúntele en qué horario le va mejor o cómo va su mes. Responde con lo que usted registró." },
    ],
    preguntas: [
      { q: "¿Los montos del ejemplo son un promedio de lo que se gana?", a: "No. Son cifras inventadas para explicar la cuenta. Lo que usted vea dependerá de sus viajes, su auto y sus gastos." },
      { q: "¿Tengo que anotar cada viaje?", a: "No. Anota el total de cada plataforma al terminar la jornada, junto con los gastos y el kilometraje." },
      { q: "¿Y si un día solo trabajo con una app?", a: "Funciona igual: registra solo esa plataforma y ve su ganancia neta de ese día, de la semana o del mes." },
    ],
  },
  barberiasmart: {
    descripcion:
      "Cómo se usa BarberiaSmart en un sábado de ejemplo: citas, un cliente sin cita, la comisión de cada barbero y el pago al cerrar el periodo.",
    dia: {
      titulo: "Un sábado con tres barberos y clientes sin cita",
      intro: "Un caso de ejemplo, el día en que más se cruzan los horarios.",
      momentos: [
        { hora: "9:00", titulo: "Cada uno abre su agenda", texto: "Los tres barberos ven sus citas del día en su propio celular. El dueño ve las tres agendas juntas." },
        { hora: "11:20", titulo: "Un cliente cambia de hora", texto: "La cita se mueve de las 12:00 a las 16:00. El cambio aparece al instante en todos los dispositivos y el espacio de las 12:00 queda libre." },
        { hora: "12:00", titulo: "Entra alguien sin cita", texto: "Ese espacio libre lo toma un cliente que pasaba por la puerta. Se registra en dos toques y cuenta igual que una reserva." },
        { hora: "20:00", titulo: "Las comisiones ya están", texto: "Si un corte costó S/ 30 y el barbero tiene 40 %, su comisión de S/ 12 quedó anotada al completar la cita. Nadie se queda sumando después de cerrar." },
      ],
    },
    mirar: [
      { titulo: "La agenda por barbero", texto: "Fíjese en que cada cita tiene un barbero y un estado. Así se evita dar la misma hora a dos clientes." },
      { titulo: "El registro sin cita", texto: "Es la parte que más se pierde en el cuaderno. Pida que se lo mostremos: son dos toques." },
      { titulo: "La liquidación", texto: "Qué está pendiente y qué ya se pagó a cada barbero, por periodo. Es lo que evita las discusiones de fin de semana." },
      { titulo: "Lo que ve cada quien", texto: "El barbero entra y ve solo lo suyo. El dueño ve los ingresos, el ranking y las comisiones de todo el equipo." },
    ],
    preguntas: [
      { q: "¿El porcentaje de 40 % viene fijo?", a: "No, es solo un ejemplo. Usted define el porcentaje de cada barbero una vez y puede ser distinto para cada uno." },
      { q: "¿Qué pasa con la comisión si después cambio el porcentaje?", a: "La comisión se calcula al completar cada cita y queda fija, así que lo ya trabajado no cambia." },
      { q: "¿Me pueden mostrar la demo con mis servicios?", a: "Sí. Escríbanos por WhatsApp con sus servicios y cuántos barberos trabajan, y le mostramos cómo se vería su barbería." },
    ],
  },
  controlwash: {
    descripcion:
      "Cómo se usa ControlWash en un turno de ejemplo: el auto entra por placa, se sigue en el patio, se entrega con ticket y la caja cuadra al cierre.",
    dia: {
      titulo: "Un turno en el patio, del primer auto al cierre",
      intro: "Un caso de ejemplo, con lo que pasa entre auto y auto.",
      momentos: [
        { hora: "8:10", titulo: "Llega el primer auto", texto: "El encargado apunta la cámara a la placa, elige «lavado y cera» y asigna al colaborador. El auto aparece en el tablero como «en proceso»." },
        { hora: "8:35", titulo: "Una venta mientras espera", texto: "El cliente compra una gaseosa y un ambientador. La venta se suma a su misma orden y sale del stock del mostrador." },
        { hora: "9:05", titulo: "Entrega con ticket", texto: "El auto pasa a «entregado» y el ticket se comparte por WhatsApp. Si el programa de fidelidad está activo, el cliente ve cuántas lavadas lleva en el mes." },
        { hora: "15:00", titulo: "Cierra el turno", texto: "Si en el turno se cobraron S/ 420 en efectivo y se pagaron S/ 35 de detergente también en efectivo, el sistema calcula S/ 385 para ese turno y usted lo compara con lo contado." },
      ],
    },
    mirar: [
      { titulo: "El monitor del patio", texto: "Separa los autos en proceso de los entregados. Responde «¿ya está mi carro?» sin caminar hasta el fondo." },
      { titulo: "El saldo de cada colaborador", texto: "Sube con cada servicio, según su esquema: fijo, por servicio o mixto. Puede pagarle una parte a media jornada y la cuenta sigue clara." },
      { titulo: "El cierre por turno", texto: "Cuenta desde el cierre anterior, no desde la medianoche. Mírelo con calma si trabaja de día y de noche." },
      { titulo: "La pantalla a pleno sol", texto: "Está hecha para leerse en el patio y usarse con una mano. También tiene modo oscuro para la noche." },
    ],
    preguntas: [
      { q: "¿Necesito un lector especial para las placas?", a: "No. La placa se escanea con la cámara del mismo celular que usa el encargado." },
      { q: "¿El programa de fidelidad es obligatorio?", a: "No. Se prende y se apaga con un interruptor, según lo que decida para su negocio." },
      { q: "¿Los autos de la demo son de clientes reales?", a: "No. Los servicios, los montos y los estados que ve aquí son de ejemplo." },
    ],
  },
  avisapago: {
    descripcion:
      "Mire AvisaPago con datos de ejemplo: cómo dice en voz alta cada Yape y Plin, cómo suena en la caja y cómo se ve el cierre del día. Con video.",
    dia: {
      titulo: "Una mañana en la bodega, con las manos ocupadas",
      intro: "Un caso de ejemplo: el Yape está a nombre de la dueña y en la caja atiende su hijo.",
      momentos: [
        { hora: "7:40", titulo: "El primer pago", texto: "Una clienta paga el pan con Yape. El celular dice el monto y el nombre en voz alta, y la dueña no tiene que soltar la bolsa para revisar." },
        { hora: "10:15", titulo: "Suena en la caja", texto: "La dueña está en el almacén. El pago llega a su celular y se reenvía cifrado al de su hijo, que lo escucha en el mostrador y entrega el pedido." },
        { hora: "11:30", titulo: "Una pantalla que no suena", texto: "Alguien muestra un «pago exitoso», pero el celular no dijo nada. El hijo revisa la lista: ese pago no está. Le pide que espere hasta que llegue." },
        { hora: "21:00", titulo: "El cierre", texto: "El resumen muestra cuánto entró por Yape, cuánto por Plin y cuánto por persona. Con un botón se comparte el cierre del día." },
      ],
    },
    mirar: [
      { titulo: "El modo mostrador", texto: "Muestra el último pago en grande. Deje el celular apoyado en la caja y se lee de lejos." },
      { titulo: "La lista del día", texto: "Hora, nombre y monto de cada pago. Es donde se confirma si un cliente dice que ya pagó." },
      { titulo: "Los celulares de caja", texto: "Aquí se enlazan los teléfonos de quienes cobran, para que escuchen los mismos pagos." },
      { titulo: "El semáforo", texto: "En verde, todo funciona. Si cambia de color, la app le dice qué arreglar. Conviene mirarlo al abrir el negocio." },
    ],
    preguntas: [
      { q: "¿Los pagos del video son reales?", a: "No. Las pantallas son de la app real, con nombres y montos de ejemplo." },
      { q: "¿Quien cobra puede ver mi saldo de Yape?", a: "No. A los celulares de caja les llega el aviso de cada pago, no el acceso a su cuenta. AvisaPago tampoco pide sus claves." },
      { q: "¿Puedo probarla ahora mismo?", a: "Sí, si tiene un Android 8 o más nuevo. Descárguela en Google Play y una guía con voz le acompaña para dejarla lista." },
    ],
  },
  qolque: {
    descripcion:
      "Cómo funciona Qolque en un día de ejemplo: los Yape y pagos del banco se anotan solos, el efectivo se dicta y los recibos avisan antes de vencer.",
    dia: {
      titulo: "Un martes cualquiera, sin anotar casi nada",
      intro: "Montos de ejemplo, con los gastos chicos que nadie apunta.",
      momentos: [
        { hora: "7:50", titulo: "El desayuno con Yape", texto: "Paga S/ 6 por un pan con café. Llega el aviso de Yape y Qolque lo anota solo, con su categoría." },
        { hora: "13:10", titulo: "El menú en efectivo", texto: "Dice «gasté doce soles en el menú» y queda registrado. Es lo único del día que tuvo que dictar." },
        { hora: "16:00", titulo: "Un pago que no está claro", texto: "Le llega un Yape de S/ 25 y la app no sabe a qué corresponde. Lo deja en «Por revisar» para que usted decida." },
        { hora: "20:30", titulo: "El recibo de la luz", texto: "Qolque le avisó hace 3 días y hoy otra vez. Lo paga por Yape, la app lo reconoce y lo marca como pagado." },
      ],
    },
    mirar: [
      { titulo: "La lista de movimientos", texto: "Yape, Plin, bancos y efectivo en un solo lugar, cada uno con su hora y su categoría." },
      { titulo: "Los próximos 30 días", texto: "Luz, agua, alquiler y cuotas por fecha. Sirve para saber cuánto de su saldo ya está comprometido." },
      { titulo: "El semáforo de un presupuesto", texto: "Si puso S/ 400 para comida, le avisa al llegar a S/ 320, que es el 80 %, y otra vez al completar los S/ 400." },
      { titulo: "Los saldos ocultos", texto: "Al abrir la app no se ve cuánto tiene. Se muestra con un toque, por si alguien mira su pantalla." },
    ],
    preguntas: [
      { q: "¿Funciona desde el primer día?", a: "Sí. Desde que activa la lectura de avisos, los pagos que lleguen por Yape, Plin o su banco se registran solos." },
      { q: "¿Qué bancos reconoce?", a: "Lee los avisos de BCP, Interbank, BBVA y Scotiabank, además de Yape y Plin." },
      { q: "¿Los movimientos de este ejemplo son reales?", a: "No, son inventados para mostrar cómo trabaja la app. Los suyos se guardan en su propio celular y nosotros no los vemos." },
    ],
  },
  facturacionsmart: {
    descripcion:
      "Siga una factura de ejemplo en FacturaSmart: se valida el RUC, se firma el XML 2.1, se envía a SUNAT y llega la respuesta con el PDF y su QR.",
    dia: {
      titulo: "Tres comprobantes, de la venta a la respuesta de SUNAT",
      intro: "Un caso de ejemplo en un restaurante, con montos y clientes inventados.",
      momentos: [
        { hora: "13:05", titulo: "Una boleta en hora punta", texto: "Una mesa paga su almuerzo. La venta ya está en el sistema, así que la boleta sale de ahí, sin digitar los platos otra vez." },
        { hora: "13:40", titulo: "Una empresa pide factura", texto: "El cajero escribe el RUC y el sistema lo valida antes de emitir. El consumo es de S/ 118: S/ 100 de valor de venta y S/ 18 de IGV, igual en el XML que en el PDF." },
        { hora: "13:41", titulo: "Responde SUNAT", texto: "El comprobante se firma, se envía y vuelve la Constancia de Recepción (CDR). La factura queda como «aceptada» y el PDF con su QR está listo para el cliente." },
        { hora: "16:20", titulo: "SUNAT no contesta", texto: "Otra boleta sale justo cuando el servicio está caído. El sistema reintenta solo, hasta 5 veces, con el mismo XML ya firmado. El negocio sigue vendiendo." },
      ],
    },
    mirar: [
      { titulo: "El estado de cada comprobante", texto: "Aceptado, con observaciones o rechazado. Es la diferencia entre creer que se envió y saber que SUNAT lo recibió." },
      { titulo: "La validación del RUC", texto: "Ocurre antes de emitir, cuando todavía se puede corregir. Un número mal copiado no llega a convertirse en una factura rechazada." },
      { titulo: "El motivo de un rechazo", texto: "En vez de un código suelto, el error aparece clasificado, para saber qué dato corregir y volver a emitir." },
      { titulo: "El XML y el PDF", texto: "El comprobante que vale ante SUNAT es el XML firmado en formato UBL 2.1. El PDF con QR es lo que ve su cliente. Compruebe que los montos coinciden." },
    ],
    preguntas: [
      { q: "¿Los comprobantes que se ven aquí son reales?", a: "No. Las series, los estados y los montos de esta página son de ejemplo y no corresponden a ninguna empresa." },
      { q: "¿Es lo mismo que emitir en el portal de SUNAT?", a: "El comprobante tiene la misma validez. Cambia el trabajo: en el portal se llena cada factura a mano y aquí sale de la venta que ya registró." },
      { q: "¿El ejemplo es con certificado digital propio o sin él?", a: "Los pasos que usted ve son los mismos. Con su certificado, el envío va directo a SUNAT; sin certificado, lo enviamos por un proveedor autorizado por SUNAT." },
    ],
  },
  comandachat: {
    descripcion:
      "Mire a ComandaChat atender un pedido por WhatsApp, en video y con pantallas reales: la carta, el total, la captura del Yape y la comanda a cocina.",
    dia: {
      titulo: "Una hora punta con un solo WhatsApp",
      intro: "Un caso inventado, a la hora en que todos escriben a la vez.",
      momentos: [
        { hora: "12:40", titulo: "«Hola, ¿hacen delivery?»", texto: "Rosa escribe mientras su equipo sirve mesas. El chat le contesta en el momento, sin que nadie suelte la bandeja." },
        { hora: "12:42", titulo: "Rosa elige", texto: "Le llega la carta de hoy, con precios. Responde «1 y 5 por favor» y pide el lomo sin ají." },
        { hora: "12:44", titulo: "Paga con Yape", texto: "El chat le dice el total, S/ 28, y Rosa manda la captura en la misma conversación." },
        { hora: "12:45", titulo: "Cocina ya lo tiene", texto: "La comanda llega con el detalle del pedido. Usted abre el panel, revisa la captura y da el pago por bueno antes de despachar." },
      ],
    },
    mirar: [
      { titulo: "Cómo pregunta", texto: "Pide un dato a la vez, como lo haría una persona de su equipo. El cliente no llena ningún formulario." },
      { titulo: "Las observaciones", texto: "«Sin ají» queda escrito en el pedido. Es el detalle que más se pierde cuando se copia del celular al cuaderno." },
      { titulo: "La captura junto al pedido", texto: "No hay que buscarla entre cien chats: está en el panel, al lado del nombre del cliente y del monto." },
      { titulo: "La conversación completa", texto: "Usted puede leer lo que el chat le dijo a cada cliente, mensaje por mensaje. Así sabe cómo se está atendiendo a su nombre." },
    ],
    preguntas: [
      { q: "¿La conversación de la demo es de un cliente real?", a: "No. Las pantallas son del programa, pero la conversación, los platos, los precios y el restaurante son inventados." },
      { q: "¿Qué muestra el video?", a: "Un pedido completo en 40 segundos, con subtítulos: desde el primer mensaje del cliente hasta que usted ve la captura del pago en el panel." },
      { q: "¿Puedo verlo con la carta de mi restaurante?", a: "Sí. Escríbanos por WhatsApp, envíenos su carta y le mostramos cómo atendería a sus clientes." },
    ],
  },
  "tienda-online": {
    descripcion:
      "Mire una venta completa en Tienda Online, en video y con pantallas reales: el código del live, el pago con Yape o Plin y el pedido listo para empacar.",
    dia: {
      titulo: "Una noche de live, sin anotar pedidos a mano",
      intro: "Un caso inventado, con una joyería que no existe.",
      momentos: [
        { hora: "19:00", titulo: "Empieza el live", texto: "La dueña muestra un charm y dice su código. Lucía abre el link, lo escribe y ahí está, con su foto y su precio." },
        { hora: "19:02", titulo: "Lucía arma su pedido", texto: "Agrega dos piezas por S/ 60, elige su distrito y ve cuánto le cuesta el envío antes de confirmar." },
        { hora: "19:04", titulo: "El pago entra solo", texto: "Paga con Yape y su pedido cambia a pagado. La dueña sigue en el live, sin mirar el celular." },
        { hora: "21:30", titulo: "A empacar", texto: "Terminado el live, abre el panel: cada pedido pagado tiene sus productos, su dirección y su teléfono. Los empaca uno por uno." },
      ],
    },
    mirar: [
      { titulo: "La búsqueda por código", texto: "Mírela en el video: es el paso donde se pierde la venta cuando la clienta tiene que preguntar «¿cuál era el de la estrella?»." },
      { titulo: "Los céntimos del monto", texto: "El total termina en unos céntimos distintos, como S/ 70.01. Así la tienda sabe de quién es cada pago." },
      { titulo: "El tiempo para pagar", texto: "La clienta ve cuánto le queda antes de que sus piezas vuelvan a la venta. Usted no tiene que perseguir a nadie." },
      { titulo: "Los tres números de arriba", texto: "Por empacar, por enviar y esperando pago. Con eso sabe qué le falta hacer hoy." },
    ],
    preguntas: [
      { q: "¿La tienda de la demo existe?", a: "No. «Tienda Demo», sus productos, sus clientas y sus precios son inventados. Las pantallas sí son del programa." },
      { q: "¿Solo sirve para joyería?", a: "No. Sirve para cualquier negocio que venda productos por redes sociales. En su tienda irían su marca, sus fotos y sus códigos." },
      { q: "¿Qué muestra el video?", a: "Una venta completa en 47 segundos, con subtítulos: primero lo que ve la clienta en su celular y después lo que ve usted en su panel." },
    ],
  },
  bodegasmart: {
    descripcion:
      "Cómo se usa BodegaSmart en un día de ejemplo: cobrar con la cámara, recibir al proveedor, anotar un fiado y cerrar el turno con la ganancia real.",
    dia: {
      titulo: "Un viernes en la bodega, con dos vendedoras",
      intro: "Un caso de ejemplo, con productos y montos inventados.",
      momentos: [
        { hora: "7:15", titulo: "La cola del desayuno", texto: "Las dos vendedoras cobran a la vez, cada una con su celular. Apuntan la cámara al código, eligen cómo paga el cliente y sigue el siguiente." },
        { hora: "10:30", titulo: "Llega el proveedor", texto: "La dueña registra la factura de gaseosas. Si cada una le cuesta S/ 2.00 y la vende a S/ 2.80, ve en el momento que le deja S/ 0.80." },
        { hora: "16:00", titulo: "Se va el internet", texto: "Se sigue vendiendo igual. Las ventas quedan guardadas en el celular y se sincronizan solas al volver la conexión, sin duplicarse." },
        { hora: "18:45", titulo: "«Apúntemelo, vecina»", texto: "Un cliente de siempre se lleva pan y leche fiados. La deuda queda a su nombre y no en una hoja que se pierde." },
        { hora: "22:00", titulo: "Cada una cierra lo suyo", texto: "Cada vendedora hace el arqueo de su turno. La dueña abre su panel y ve la ganancia neta del día y qué toca reponer." },
      ],
    },
    mirar: [
      { titulo: "Los toques para cobrar", texto: "Cuéntelos: son 2 o 3. Si cobrar fuera más lento que hacerlo al ojo, en hora punta nadie usaría el sistema." },
      { titulo: "El semáforo del stock", texto: "Muestra por separado lo que hay en la sala y en el almacén. Así sabe si algo se acabó en el anaquel o en toda la bodega." },
      { titulo: "Lo que vence esta semana", texto: "Los lotes que vencen en los próximos 7 días aparecen con tiempo para venderlos primero. Lo que se pierde se registra como merma." },
      { titulo: "Lo que no ven las vendedoras", texto: "La ganancia y la rentabilidad están solo en el panel de la dueña. Cada vendedora ve lo necesario para cobrar y cerrar su turno." },
    ],
    preguntas: [
      { q: "¿Los productos y montos del ejemplo son reales?", a: "No. Son inventados para mostrar cómo se usa. En su bodega trabajaría con sus productos y sus precios." },
      { q: "¿Cuántas personas pueden cobrar a la vez?", a: "Cada vendedora cobra desde su propio celular, así que no hacen cola en una sola lectora. En el ejemplo son dos." },
      { q: "¿Puedo verlo antes de cambiar mi cuaderno?", a: "Sí. Escríbanos por WhatsApp, cuéntenos cómo cobra hoy y le mostramos BodegaSmart funcionando. No tiene que dejar el cuaderno de golpe." },
    ],
  },
  restaurantsmart: {
    descripcion:
      "Mire RestaurantSmart con datos de ejemplo: un almuerzo con salón lleno, el bot de WhatsApp tomando un delivery, la cocina y el cierre de caja.",
    dia: {
      titulo: "Un almuerzo con el salón lleno y el WhatsApp sonando",
      intro: "Un caso de ejemplo, con clientes y montos inventados.",
      momentos: [
        { hora: "12:50", titulo: "La mesa 6 pide por separado", texto: "Son cuatro compañeros de oficina y quieren dos cuentas. El mesero abre dos sub-cuentas en la misma mesa, toca «Enviar a cocina» y la comanda sale en la impresora térmica." },
        { hora: "13:05", titulo: "Entra un delivery", texto: "Rosa escribe por WhatsApp. El bot la reconoce, confirma su dirección, arma el combo de S/ 12 y le pregunta cómo va a pagar. La comanda llega a la misma cocina, sin que nadie deje el salón para contestar." },
        { hora: "13:25", titulo: "Sale el motorizado", texto: "Hay tres entregas listas. El sistema las ordena por cercanía, se asigna al repartidor y se sigue el pedido hasta que llega." },
        { hora: "14:30", titulo: "Una empresa come a crédito", texto: "Un grupo de una empresa con línea de crédito pide cargarlo a su cuenta. El consumo se suma a lo acumulado del mes y no a un Excel aparte." },
        { hora: "16:30", titulo: "Se cierra el turno", texto: "Cada cobro ya entró con su método de pago. Se hace el arqueo y quedan a la vista las ventas de salón y de delivery." },
      ],
    },
    mirar: [
      { titulo: "La conversación del bot", texto: "Lea el chat de arriba como si fuera su cliente. Fíjese en que ofrece el menú del día y da el total antes de confirmar." },
      { titulo: "La comanda", texto: "Salón y delivery llegan a la misma cocina, impresos. Es donde más errores se evitan, porque nadie copia pedidos a mano." },
      { titulo: "Las sub-cuentas", texto: "Pida que le mostremos una mesa que paga por separado. Es lo que más demora cuando se saca la cuenta en papel." },
      { titulo: "Las ventas por canal", texto: "Cuánto entró por salón y cuánto por delivery, y qué platos se mueven más. Sirve para decidir la carta de la semana." },
    ],
    preguntas: [
      { q: "¿La conversación con Rosa es real?", a: "No. Es un ejemplo de cómo atiende el bot. El nombre, la dirección, los pedidos y los montos de esta página son inventados." },
      { q: "¿Tengo que usar el salón, el delivery y el bot a la vez?", a: "No. Puede trabajar solo con salón, solo con delivery o con ambos. Lo configuramos según cómo opera su restaurante." },
      { q: "¿Puedo ver la demo con mi carta?", a: "Sí. Escríbanos por WhatsApp con su menú del día y sus combos, y le mostramos cómo se vería en su restaurante." },
    ],
  },
};
