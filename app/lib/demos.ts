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
};
