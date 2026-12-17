/* Hidro NFT al Día · Vibras Positivas HM
   Registros, tablas e informes para un sistema hidropónico NFT de lechuga.
   Datos guardados en el celular (localStorage). Hora: Colombia (America/Bogota). */
(function () {
  'use strict';

  const TZ = 'America/Bogota';
  const KEY = 'hidroNFT.v1';
  const RANGO = { ph: [5.5, 6.5], ce: [1.2, 2.4], tempAgua: [18, 24] };
  const DIAS_GERMINACION = 21;   // "a las tres semanas pasas la plantita al tubo"
  const DIAS_CANAL = 49;         // "cada 7 semanas sale otra cosecha"
  let lang = localStorage.getItem(KEY + '.lang') || 'es';

  /* ---------- Textos ---------- */
  const T = {
    es: {
      tab_inicio: 'Inicio', tab_aprende: 'Aprende', tab_registros: 'Registros', tab_tablas: 'Tablas', tab_informes: 'Informes', tab_calc: 'Calculadora',
      hero_kicker: 'Lechuga sin tierra · Sistema NFT', hero_title: 'Del metro cuadrado de 6 lechugas al de 14',
      hero_sub: 'Lleva el control diario de tu sistema hidropónico: siembra, trasplante, pH, conductividad, solución nutritiva, cosechas y ventas.',
      cta_registrar: 'Registrar hoy', cta_informes: 'Ver informes', hoy_title: 'Hoy en tu sistema', compare_title: 'Tierra vs. NFT, en el mismo metro',
      vs_tierra: 'En tierra', vs_lech_m2: 'lechugas por m²', vs_agua: 'de agua por lechuga', vs_ciclo: 'por ciclo', vs_ciclo_nft: 'y otra cosecha, todo el año', meses: 'meses', semanas: 'semanas',
      ultimos: 'Últimos registros', aprende_title: 'Cómo se construye un sistema NFT, paso a paso',
      aprende_lead: 'Cada pieza del sistema nace de resolver un problema. Toca cada paso para ver el problema, la solución y lo que debes registrar.',
      reg_title: 'Nuevo registro', tab_title: 'Tablas', buscar: 'Buscar…', inf_title: 'Informes', periodo: 'Periodo',
      ult7: 'Últimos 7 días', ult30: 'Últimos 30 días', ult90: 'Últimos 90 días', ult365: 'Último año', todo: 'Todo', imprimir: 'Imprimir / PDF',
      g_ph: 'pH de la solución', g_ce: 'Conductividad (CE, mS/cm)', g_temp: 'Temperatura del agua (°C)', g_cos: 'Lechugas cosechadas por mes',
      inf_lotes: 'Estado de los lotes', inf_fuera: 'Mediciones fuera de rango', inf_plagas: 'Incidencias por tipo', inf_dinero: 'Plata del sistema',
      datos_title: 'Tus datos', datos_txt: 'Todo se guarda en este celular. Descarga una copia de respaldo de vez en cuando.',
      respaldo: 'Descargar respaldo', restaurar: 'Restaurar respaldo', demo: 'Cargar datos de ejemplo',
      calc_title: 'Calcula tu sistema', c_largo: 'Largo de la nave (m)', c_ancho: 'Ancho de la nave (m)', c_uso: 'Área útil con canales (%)',
      c_precio: 'Precio de venta por lechuga ($)', c_canal: 'Largo de cada canal (m)', c_sep: 'Separación entre plantas (cm)', c_comp: 'Al año, en la misma área',
      calc_nota: 'Base del video: en tierra caben 6 lechugas por m² y tardan 2 meses; en NFT caben 14 por m² y sale cosecha cada 7 semanas. Agua: 60 L por lechuga en tierra y unos 5 L en NFT. Es una estimación; tus registros reales mandan.',
      foot_fotos: 'Fotos: Wikimedia Commons (CC BY-SA / dominio público).',
      guardar: 'Guardar registro', cancelar: 'Cancelar', guardado: 'Registro guardado', actualizado: 'Registro actualizado', borrado: 'Registro borrado',
      confirmar_borrar: '¿Borrar este registro?', sin_datos: 'Todavía no hay registros aquí.', registros: 'registros', acciones: '',
      k_ph: 'pH de hoy', k_ce: 'CE de hoy', k_temp: 'Agua hoy', k_lotes: 'Lotes activos', k_plantas: 'Plantas en canal', k_proxima: 'Próxima cosecha',
      k_cosechadas: 'Lechugas cosechadas', k_kg: 'Kilos cosechados', k_agua: 'Agua por lechuga', k_ventas: 'Ventas', k_gastos: 'Gastos', k_utilidad: 'Utilidad',
      k_med: 'Mediciones', k_enrango: 'En rango', k_germ: 'Germinación',
      sin_medicion: 'Sin medición hoy', mide_hoy: 'Todavía no mides el tinaco hoy. Mete las dos plumitas: pH y conductividad.',
      todo_ok: 'Todo en rango hoy. Buen trabajo.', dias: 'días', en: 'en',
      a_ph_bajo: 'pH bajo ({v}). Sube con base pH+ hasta 5,5 – 6,5.', a_ph_alto: 'pH alto ({v}). Baja con ácido pH– hasta 5,5 – 6,5.',
      a_ce_baja: 'CE baja ({v}). Falta alimento: agrega concentrado de sales.', a_ce_alta: 'CE alta ({v}). Las sales se juntaron: repón con agua sola.',
      a_temp: 'Agua a {v} °C. Con calor la lechuga se espiga y se amarga: sombra, malla y agua más fresca.',
      a_trasplante: 'Lote {l}: ya cumplió 3 semanas en charola. Pásalo al canal.', a_cosecha: 'Lote {l}: listo para cosechar.',
      st_germ: 'En charola', st_listo: 'Listo para trasplante', st_canal: 'En canal', st_cosecha: 'Para cosechar', st_cerrado: 'Cosechado',
      lote: 'Lote', estado: 'Estado', siembra: 'Siembra', trasplante: 'Trasplante', cosecha_est: 'Cosecha estimada', plantas: 'Plantas', cosechadas: 'Cosechadas',
      tipo: 'Tipo', veces: 'Veces', ultima: 'Última', concepto: 'Concepto', valor: 'Valor', total: 'Total',
      ventas: 'Ventas', gastos: 'Gastos', utilidad: 'Utilidad', fecha: 'Fecha', valor_medido: 'Valor', rango: 'Rango', variable: 'Variable',
      demo_ok: 'Datos de ejemplo cargados', demo_conf: 'Esto agrega datos de ejemplo a tus registros. ¿Seguir?', restaurado: 'Respaldo restaurado', err_archivo: 'Ese archivo no es un respaldo válido',
      calc_m2: 'Área con canales', calc_nft: 'Lechugas por cosecha NFT', calc_tierra: 'Lechugas por cosecha en tierra', calc_anio_nft: 'Lechugas al año NFT', calc_anio_tierra: 'Lechugas al año en tierra',
      calc_agua: 'Agua ahorrada al año', calc_ingreso: 'Ingreso bruto al año NFT', calc_canales: 'Canales aprox.', calc_hoyos: 'Hoyos por canal',
      tierra: 'Tierra', nft: 'NFT', editar: 'Editar', rango_ok: 'en rango', fuera: 'fuera de rango'
    },
    en: {
      tab_inicio: 'Home', tab_aprende: 'Learn', tab_registros: 'Records', tab_tablas: 'Tables', tab_informes: 'Reports', tab_calc: 'Calculator',
      hero_kicker: 'Soil-free lettuce · NFT system', hero_title: 'From 6 lettuces per square meter to 14',
      hero_sub: 'Track your hydroponic system every day: sowing, transplant, pH, conductivity, nutrient solution, harvests and sales.',
      cta_registrar: 'Log today', cta_informes: 'See reports', hoy_title: 'Today in your system', compare_title: 'Soil vs. NFT, same square meter',
      vs_tierra: 'In soil', vs_lech_m2: 'lettuces per m²', vs_agua: 'of water per lettuce', vs_ciclo: 'per cycle', vs_ciclo_nft: 'to the next harvest, all year', meses: 'months', semanas: 'weeks',
      ultimos: 'Latest records', aprende_title: 'How an NFT system is built, step by step',
      aprende_lead: 'Every part of the system solves a problem. Tap each step to see the problem, the fix and what to record.',
      reg_title: 'New record', tab_title: 'Tables', buscar: 'Search…', inf_title: 'Reports', periodo: 'Period',
      ult7: 'Last 7 days', ult30: 'Last 30 days', ult90: 'Last 90 days', ult365: 'Last year', todo: 'All', imprimir: 'Print / PDF',
      g_ph: 'Solution pH', g_ce: 'Conductivity (EC, mS/cm)', g_temp: 'Water temperature (°C)', g_cos: 'Lettuces harvested per month',
      inf_lotes: 'Batch status', inf_fuera: 'Out-of-range readings', inf_plagas: 'Issues by type', inf_dinero: 'System money',
      datos_title: 'Your data', datos_txt: 'Everything is stored on this phone. Download a backup now and then.',
      respaldo: 'Download backup', restaurar: 'Restore backup', demo: 'Load sample data',
      calc_title: 'Size your system', c_largo: 'Greenhouse length (m)', c_ancho: 'Greenhouse width (m)', c_uso: 'Area used by channels (%)',
      c_precio: 'Price per lettuce ($)', c_canal: 'Channel length (m)', c_sep: 'Plant spacing (cm)', c_comp: 'Per year, same area',
      calc_nota: 'Based on the video: soil fits 6 lettuces per m² and takes 2 months; NFT fits 14 per m² with a harvest every 7 weeks. Water: 60 L per lettuce in soil, about 5 L in NFT. This is an estimate; your real records rule.',
      foot_fotos: 'Photos: Wikimedia Commons (CC BY-SA / public domain).',
      guardar: 'Save record', cancelar: 'Cancel', guardado: 'Record saved', actualizado: 'Record updated', borrado: 'Record deleted',
      confirmar_borrar: 'Delete this record?', sin_datos: 'No records here yet.', registros: 'records', acciones: '',
      k_ph: 'Today pH', k_ce: 'Today EC', k_temp: 'Water today', k_lotes: 'Active batches', k_plantas: 'Plants in channels', k_proxima: 'Next harvest',
      k_cosechadas: 'Lettuces harvested', k_kg: 'Kilos harvested', k_agua: 'Water per lettuce', k_ventas: 'Sales', k_gastos: 'Expenses', k_utilidad: 'Profit',
      k_med: 'Readings', k_enrango: 'In range', k_germ: 'Germination',
      sin_medicion: 'No reading today', mide_hoy: 'You have not checked the tank today. Dip both meters: pH and conductivity.',
      todo_ok: 'Everything in range today. Good job.', dias: 'days', en: 'in',
      a_ph_bajo: 'Low pH ({v}). Raise with pH Up to 5.5 – 6.5.', a_ph_alto: 'High pH ({v}). Lower with pH Down to 5.5 – 6.5.',
      a_ce_baja: 'Low EC ({v}). Plants are hungry: add salt concentrate.', a_ce_alta: 'High EC ({v}). Salts built up: top up with plain water.',
      a_temp: 'Water at {v} °C. Heat makes lettuce bolt and turn bitter: shade, netting and cooler water.',
      a_trasplante: 'Batch {l}: 3 weeks in the tray. Move it to the channel.', a_cosecha: 'Batch {l}: ready to harvest.',
      st_germ: 'In tray', st_listo: 'Ready to transplant', st_canal: 'In channel', st_cosecha: 'Ready to harvest', st_cerrado: 'Harvested',
      lote: 'Batch', estado: 'Status', siembra: 'Sowing', trasplante: 'Transplant', cosecha_est: 'Expected harvest', plantas: 'Plants', cosechadas: 'Harvested',
      tipo: 'Type', veces: 'Times', ultima: 'Last', concepto: 'Item', valor: 'Amount', total: 'Total',
      ventas: 'Sales', gastos: 'Expenses', utilidad: 'Profit', fecha: 'Date', valor_medido: 'Value', rango: 'Range', variable: 'Variable',
      demo_ok: 'Sample data loaded', demo_conf: 'This adds sample data to your records. Continue?', restaurado: 'Backup restored', err_archivo: 'That file is not a valid backup',
      calc_m2: 'Channel area', calc_nft: 'Lettuces per NFT harvest', calc_tierra: 'Lettuces per soil harvest', calc_anio_nft: 'Lettuces per year NFT', calc_anio_tierra: 'Lettuces per year soil',
      calc_agua: 'Water saved per year', calc_ingreso: 'NFT gross income per year', calc_canales: 'Approx. channels', calc_hoyos: 'Holes per channel',
      tierra: 'Soil', nft: 'NFT', editar: 'Edit', rango_ok: 'in range', fuera: 'out of range'
    }
  };
  const t = (k, v) => { let s = (T[lang][k] ?? T.es[k] ?? k); if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };
  const L = o => (typeof o === 'string' ? o : (o[lang] || o.es));

  /* ---------- Tipos de registro ---------- */
  const SCHEMAS = {
    siembras: {
      name: { es: 'Siembra en charola', en: 'Tray sowing' },
      intro: { es: 'La semilla no va directo al agua: se hunde y se pudre. Siémbrala en la charola de germinación y a las 3 semanas pásala al canal con su terrón.', en: 'Seeds do not go straight into water: they sink and rot. Sow them in the germination tray and after 3 weeks move them to the channel with their plug.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha de siembra', en: 'Sowing date' }, req: true },
        { k: 'lote', type: 'text', l: { es: 'Código del lote', en: 'Batch code' }, req: true, auto: 'lote' },
        { k: 'variedad', type: 'select', l: { es: 'Variedad', en: 'Variety' }, opts: ['Crespa verde', 'Crespa morada', 'Batavia', 'Romana', 'Lisa / Mantecosa', 'Otra'] },
        { k: 'cavidades', type: 'number', l: { es: 'Cavidades sembradas', en: 'Cells sown' }, req: true },
        { k: 'sustrato', type: 'select', l: { es: 'Sustrato', en: 'Substrate' }, opts: ['Turba', 'Fibra de coco', 'Lana de roca', 'Espuma fenólica', 'Otro'] },
        { k: 'germinadas', type: 'number', l: { es: 'Germinadas (cuando las cuentes)', en: 'Germinated (when counted)' } },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    trasplantes: {
      name: { es: 'Trasplante al canal', en: 'Transplant' },
      intro: { es: 'Pasa la plantita al canal NFT con su terrón. Desde aquí cuentan las 7 semanas hasta la cosecha.', en: 'Move the seedling into the NFT channel with its plug. The 7 weeks to harvest start here.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'lote', type: 'lote', l: { es: 'Lote', en: 'Batch' }, req: true },
        { k: 'canal', type: 'text', l: { es: 'Canal(es)', en: 'Channel(s)' }, req: true, ph: 'C1, C2…' },
        { k: 'plantas', type: 'number', l: { es: 'Plantas trasplantadas', en: 'Plants transplanted' }, req: true },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    mediciones: {
      name: { es: 'Medición del tinaco', en: 'Tank reading' },
      intro: { es: 'Cada mañana mete las dos plumitas al tinaco: una dice qué tan cargada de sales viene el agua (CE) y la otra qué tan ácida (pH). Si algo se sale del rango, corrígelo.', en: 'Every morning dip both meters into the tank: one tells how loaded with salts the water is (EC), the other how acidic (pH). Correct anything out of range.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'hora', type: 'time', l: { es: 'Hora', en: 'Time' } },
        { k: 'ph', type: 'number', step: '0.1', l: { es: 'pH', en: 'pH' }, req: true, rango: 'ph' },
        { k: 'ce', type: 'number', step: '0.1', l: { es: 'Conductividad CE (mS/cm)', en: 'Conductivity EC (mS/cm)' }, req: true, rango: 'ce' },
        { k: 'tempAgua', type: 'number', step: '0.1', l: { es: 'Temperatura del agua (°C)', en: 'Water temperature (°C)' }, rango: 'tempAgua' },
        { k: 'tempAire', type: 'number', step: '0.1', l: { es: 'Temperatura del invernadero (°C)', en: 'Greenhouse temperature (°C)' } },
        { k: 'nivel', type: 'number', l: { es: 'Litros en el tinaco', en: 'Liters in tank' } },
        { k: 'corregido', type: 'select', l: { es: '¿Se corrigió?', en: 'Corrected?' }, opts: ['No hizo falta', 'Sí', 'Pendiente'] },
        { k: 'responsable', type: 'text', l: { es: 'Quién midió', en: 'Measured by' } },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    nutricion: {
      name: { es: 'Solución nutritiva y agua', en: 'Nutrients & water' },
      intro: { es: 'El agua sola no alimenta: al tinaco se le echa un concentrado de sales con lo que la planta sacaba de la tierra. Registra cada aplicación y cada reposición de agua.', en: 'Water alone does not feed: the tank gets a salt concentrate with what the plant took from the soil. Log every dose and every water top-up.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'tipo', type: 'select', l: { es: 'Qué se aplicó', en: 'What was added' }, req: true, opts: ['Concentrado A', 'Concentrado B', 'Ácido (baja pH)', 'Base (sube pH)', 'Agua de reposición', 'Cambio total de solución', 'Otro'] },
        { k: 'cantidad', type: 'number', step: '0.01', l: { es: 'Cantidad', en: 'Amount' }, req: true },
        { k: 'unidad', type: 'select', l: { es: 'Unidad', en: 'Unit' }, opts: ['mL', 'L', 'g', 'kg'] },
        { k: 'ceAntes', type: 'number', step: '0.1', l: { es: 'CE antes', en: 'EC before' } },
        { k: 'ceDespues', type: 'number', step: '0.1', l: { es: 'CE después', en: 'EC after' } },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    incidencias: {
      name: { es: 'Plagas y problemas', en: 'Pests & issues' },
      intro: { es: 'Anota lo que ves: raíz café o babosa (agua quieta), hojas amarillas (falta alimento), puntas quemadas (sales acumuladas), lechuga espigada (calor), pulgón o granizo.', en: 'Log what you see: brown slimy roots (still water), yellow leaves (hunger), burnt tips (salt build-up), bolting (heat), aphids or hail.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'tipo', type: 'select', l: { es: 'Problema', en: 'Issue' }, req: true, opts: ['Raíz café / babosa', 'Hojas amarillas', 'Puntas quemadas', 'Lechuga espigada / amarga', 'Pulgón', 'Otra plaga', 'Granizo / daño del plástico', 'Falla de la bomba', 'Fuga en canal o canaleta', 'Otro'] },
        { k: 'canal', type: 'text', l: { es: 'Canal o zona', en: 'Channel or area' } },
        { k: 'gravedad', type: 'select', l: { es: 'Gravedad', en: 'Severity' }, opts: ['Baja', 'Media', 'Alta'] },
        { k: 'plantas', type: 'number', l: { es: 'Plantas afectadas', en: 'Plants affected' } },
        { k: 'accion', type: 'text', l: { es: 'Qué se hizo', en: 'Action taken' } },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    cosechas: {
      name: { es: 'Cosecha', en: 'Harvest' },
      intro: { es: 'Cada 7 semanas sale otra cosecha, todo el año. Registra unidades y kilos por lote.', en: 'A new harvest every 7 weeks, all year. Log units and kilos per batch.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'lote', type: 'lote', l: { es: 'Lote', en: 'Batch' }, req: true },
        { k: 'canal', type: 'text', l: { es: 'Canal(es)', en: 'Channel(s)' } },
        { k: 'unidades', type: 'number', l: { es: 'Lechugas buenas', en: 'Good lettuces' }, req: true },
        { k: 'kg', type: 'number', step: '0.01', l: { es: 'Kilos', en: 'Kilos' } },
        { k: 'descarte', type: 'number', l: { es: 'Descartadas', en: 'Discarded' } },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    },
    movimientos: {
      name: { es: 'Ventas y gastos', en: 'Sales & expenses' },
      intro: { es: 'Lleva la plata del sistema: lo que vendes y lo que gastas en semilla, sales, energía de la bomba, plástico, malla.', en: 'Track the money: what you sell and what you spend on seed, salts, pump power, plastic, netting.' },
      fields: [
        { k: 'fecha', type: 'date', l: { es: 'Fecha', en: 'Date' }, req: true },
        { k: 'tipo', type: 'select', l: { es: 'Tipo', en: 'Type' }, req: true, opts: ['Venta', 'Gasto'] },
        { k: 'concepto', type: 'select', l: { es: 'Concepto', en: 'Item' }, opts: ['Venta de lechuga', 'Semilla', 'Sustrato', 'Sales / concentrado', 'Ácido / base pH', 'Energía bomba', 'Plástico invernadero', 'Malla antiinsectos', 'Tubería / canales', 'Mano de obra', 'Transporte', 'Otro'] },
        { k: 'tercero', type: 'text', l: { es: 'Cliente o proveedor', en: 'Customer or supplier' } },
        { k: 'cantidad', type: 'number', l: { es: 'Cantidad', en: 'Quantity' } },
        { k: 'valor', type: 'number', l: { es: 'Valor total ($)', en: 'Total amount ($)' }, req: true },
        { k: 'notas', type: 'textarea', l: { es: 'Notas', en: 'Notes' } }
      ]
    }
  };
  const TABLE_COLS = {
    siembras: ['fecha', 'lote', 'variedad', 'cavidades', 'germinadas', 'sustrato'],
    trasplantes: ['fecha', 'lote', 'canal', 'plantas'],
    mediciones: ['fecha', 'hora', 'ph', 'ce', 'tempAgua', 'tempAire', 'nivel', 'corregido', 'responsable'],
    nutricion: ['fecha', 'tipo', 'cantidad', 'unidad', 'ceAntes', 'ceDespues'],
    incidencias: ['fecha', 'tipo', 'canal', 'gravedad', 'plantas', 'accion'],
    cosechas: ['fecha', 'lote', 'canal', 'unidades', 'kg', 'descarte'],
    movimientos: ['fecha', 'tipo', 'concepto', 'tercero', 'cantidad', 'valor']
  };

  /* ---------- Pasos del video ---------- */
  const PASOS = [
    { t: { es: 'El punto de partida: un metro de tierra', en: 'The starting point: one meter of soil' },
      p: { es: 'En un metro cuadrado de parcela caben unas 6 lechugas y tardan dos meses.', en: 'One square meter of plot fits about 6 lettuces and they take two months.' },
      s: { es: 'La idea: un tubo con hoyos lleno de agua y una semilla en cada hoyo. Lechugas sin tierra.', en: 'The idea: a pipe with holes, filled with water, one seed per hole. Lettuce without soil.' },
      d: ['6 / m²', '2 meses'], r: null },
    { t: { es: 'La charola de germinación', en: 'The germination tray' },
      p: { es: 'La semilla se hunde en el agua y se pudre: no nace ninguna.', en: 'The seed sinks in the water and rots: none sprout.' },
      s: { es: 'Primero se siembra en cavitas con sustrato y a las tres semanas se pasa la plantita al tubo con su terrón.', en: 'Sow first in small cells with substrate; after three weeks move the seedling to the pipe with its plug.' },
      d: ['3 semanas'], r: 'siembras' },
    { t: { es: 'El canal NFT', en: 'The NFT channel' },
      p: { es: 'En el agua quieta la raíz se ahoga, se pone café y babosa, y la lechuga se marchita.', en: 'In still water the root drowns, turns brown and slimy, and the lettuce wilts.' },
      s: { es: 'Se vacía el tubo, se inclina un poco y se deja caer un chorrito desde un tinaco en alto. Corre una película delgada: la raíz toma agua abajo y aire arriba.', en: 'Empty the pipe, tilt it slightly and let a trickle fall from a raised tank. A thin film runs: the root takes water below and air above.' },
      d: ['Pendiente 2 %', 'Oxígeno 8 ppm'], r: 'trasplantes' },
    { t: { es: 'La solución nutritiva', en: 'The nutrient solution' },
      p: { es: 'A la semana las hojas se ponen amarillas: el agua sola no las alimenta.', en: 'After a week the leaves turn yellow: water alone does not feed them.' },
      s: { es: 'Al tinaco se le echa un concentrado de sales con lo que la planta sacaba de la tierra.', en: 'A salt concentrate goes into the tank with what the plant used to take from the soil.' },
      d: [], r: 'nutricion' },
    { t: { es: 'El sistema de recirculación', en: 'The recirculation system' },
      p: { es: 'Lo que sale por la punta baja se tira al suelo: cientos de litros al día por cada tubo, con todo y el fertilizante.', en: 'What leaves the low end is dumped on the ground: hundreds of liters a day per pipe, fertilizer included.' },
      s: { es: 'El tinaco se baja a un hoyo. Una bomba sube la solución a la punta alta de cada canal y una canaleta en la punta baja la regresa al tinaco.', en: 'The tank goes down into a pit. A pump lifts the solution to the high end of each channel and a gutter at the low end returns it to the tank.' },
      d: ['1.440 L/día', 'Tinaco 1.100 L'], r: 'nutricion' },
    { t: { es: 'El medidor de pH y conductividad', en: 'The pH and conductivity meter' },
      p: { es: 'A las semanas se queman las puntas: la lechuga se toma el agua y las sales se van juntando.', en: 'After some weeks the tips burn: the lettuce drinks the water and salts build up.' },
      s: { es: 'Cada mañana se meten dos plumitas al tinaco: una dice qué tan cargada de sales viene el agua y otra qué tan ácida. Y se corrige.', en: 'Every morning two pens go into the tank: one says how loaded with salts the water is, the other how acidic. Then correct it.' },
      d: ['CE 2,4', 'pH 5,5 – 6,5'], r: 'mediciones' },
    { t: { es: 'El invernadero', en: 'The greenhouse' },
      p: { es: 'En verano el sol calienta el agua de los canales: la lechuga se espiga y se amarga. Y llegan el granizo y el pulgón.', en: 'In summer the sun heats the channel water: lettuce bolts and turns bitter. Hail and aphids arrive too.' },
      s: { es: 'Arcos de tubo cubiertos con plástico lechoso que quita una cuarta parte del sol, y malla contra insectos en los lados.', en: 'Pipe arches covered with milky plastic that blocks a quarter of the sun, plus insect netting on the sides.' },
      d: ['Agua 28 °C = espiga', 'Nave 6 × 15 m'], r: 'incidencias' },
    { t: { es: 'El resultado', en: 'The result' },
      p: { es: 'En tierra: 6 lechugas por m², 60 litros de agua cada una, maleza y tierra que se enferma.', en: 'In soil: 6 lettuces per m², 60 liters of water each, weeds and diseased soil.' },
      s: { es: 'En el mismo metro caben 14 lechugas y cada 7 semanas sale otra cosecha, todo el año, con unos 5 litros de agua cada una. Eso es un sistema hidropónico NFT.', en: 'The same meter fits 14 lettuces, with a new harvest every 7 weeks all year, using about 5 liters of water each. That is an NFT hydroponic system.' },
      d: ['14 / m²', '7 semanas', '5 L'], r: 'cosechas' }
  ];

  /* ---------- Datos ---------- */
  const empty = () => Object.fromEntries(Object.keys(SCHEMAS).map(k => [k, []]));
  let DB = load();
  function load() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d) return Object.assign(empty(), d); } catch (e) {} return empty(); }
  function save() { localStorage.setItem(KEY, JSON.stringify(DB)); }
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- Fechas (Colombia) ---------- */
  const hoyISO = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
  const horaCO = () => new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(new Date());
  const addDays = (iso, n) => { const d = new Date(iso + 'T12:00:00'); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const diffDays = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);
  const fmtFecha = iso => iso ? new Date(iso + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const num = (v, d = 0) => (v === '' || v == null || isNaN(v)) ? '' : Number(v).toLocaleString(lang === 'es' ? 'es-CO' : 'en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const money = v => '$' + Number(v || 0).toLocaleString('es-CO', { maximumFractionDigits: 0 });
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function tick() {
    const s = new Intl.DateTimeFormat(lang === 'es' ? 'es-CO' : 'en-US', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date());
    $('#clock').textContent = s + ' · COL';
  }

  /* ---------- Utilidades UI ---------- */
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), 2200); }
  function enRango(k, v) { if (v === '' || v == null || isNaN(v)) return null; const r = RANGO[k]; return v >= r[0] && v <= r[1]; }

  /* ---------- Navegación ---------- */
  let currentView = 'inicio';
  function go(v) {
    currentView = v;
    $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.view === v));
    $$('.view').forEach(s => s.classList.toggle('on', s.id === 'v-' + v));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
  }
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.view); });
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });

  /* ---------- Idioma ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $('#langBtn').textContent = lang === 'es' ? 'EN' : 'ES';
    $$('[data-i18n]').forEach(e => e.textContent = t(e.dataset.i18n));
    $$('[data-i18n-ph]').forEach(e => e.placeholder = t(e.dataset.i18nPh));
  }
  $('#langBtn').addEventListener('click', () => { lang = lang === 'es' ? 'en' : 'es'; localStorage.setItem(KEY + '.lang', lang); applyLang(); buildChips(); render(); tick(); });

  /* ---------- Lotes ---------- */
  function lotes() {
    const hoy = hoyISO();
    return DB.siembras.map(s => {
      const tr = DB.trasplantes.filter(x => x.lote === s.lote).sort((a, b) => a.fecha < b.fecha ? -1 : 1);
      const co = DB.cosechas.filter(x => x.lote === s.lote);
      const plantas = tr.reduce((a, x) => a + (+x.plantas || 0), 0);
      const cosechadas = co.reduce((a, x) => a + (+x.unidades || 0) + (+x.descarte || 0), 0);
      const fTr = tr[0]?.fecha;
      const estCos = fTr ? addDays(fTr, DIAS_CANAL) : addDays(s.fecha, DIAS_GERMINACION + DIAS_CANAL);
      let st;
      if (!fTr) st = diffDays(s.fecha, hoy) >= DIAS_GERMINACION ? 'st_listo' : 'st_germ';
      else if (plantas > 0 && cosechadas >= plantas) st = 'st_cerrado';
      else st = hoy >= estCos ? 'st_cosecha' : 'st_canal';
      return { lote: s.lote, variedad: s.variedad, siembra: s.fecha, trasplante: fTr, estCos, plantas, cosechadas, st, cav: +s.cavidades || 0, germ: +s.germinadas || 0 };
    }).sort((a, b) => a.siembra < b.siembra ? 1 : -1);
  }

  /* ---------- Alertas ---------- */
  function alertasHoy() {
    const hoy = hoyISO(); const out = [];
    const m = DB.mediciones.filter(x => x.fecha === hoy).sort((a, b) => (a.hora || '') < (b.hora || '') ? 1 : -1)[0];
    if (!m) out.push({ c: 'warn', m: t('mide_hoy') });
    else {
      const ph = +m.ph, ce = +m.ce, ta = m.tempAgua === '' ? null : +m.tempAgua;
      if (ph < RANGO.ph[0]) out.push({ c: '', m: t('a_ph_bajo', { v: num(ph, 1) }) });
      if (ph > RANGO.ph[1]) out.push({ c: '', m: t('a_ph_alto', { v: num(ph, 1) }) });
      if (ce < RANGO.ce[0]) out.push({ c: '', m: t('a_ce_baja', { v: num(ce, 1) }) });
      if (ce > RANGO.ce[1]) out.push({ c: '', m: t('a_ce_alta', { v: num(ce, 1) }) });
      if (ta != null && ta > RANGO.tempAgua[1]) out.push({ c: '', m: t('a_temp', { v: num(ta, 1) }) });
    }
    lotes().forEach(l => {
      if (l.st === 'st_listo') out.push({ c: 'warn', m: t('a_trasplante', { l: l.lote }) });
      if (l.st === 'st_cosecha') out.push({ c: 'ok', m: t('a_cosecha', { l: l.lote }) });
    });
    if (m && !out.some(a => a.c === '')) out.unshift({ c: 'ok', m: t('todo_ok') });
    return out;
  }

  /* ---------- Render: Inicio ---------- */
  function renderInicio() {
    const hoy = hoyISO();
    const m = DB.mediciones.filter(x => x.fecha === hoy).sort((a, b) => (a.hora || '') < (b.hora || '') ? 1 : -1)[0];
    const ls = lotes(); const act = ls.filter(l => l.st !== 'st_cerrado');
    const enCanal = act.filter(l => l.trasplante).reduce((a, l) => a + Math.max(0, l.plantas - l.cosechadas), 0);
    const prox = act.filter(l => l.trasplante).map(l => l.estCos).sort()[0];
    const k = (v, lbl, cls = '', em = '') => `<div class="kpi ${cls}"><b>${v}</b><span>${lbl}</span>${em ? `<em>${em}</em>` : ''}</div>`;
    const cl = (key, v) => { const r = enRango(key, +v); return r == null ? '' : r ? '' : 'bad'; };
    $('#kpisHoy').innerHTML =
      k(m ? num(m.ph, 1) : '—', t('k_ph'), m ? cl('ph', m.ph) : 'warn', '5,5 – 6,5') +
      k(m ? num(m.ce, 1) : '—', t('k_ce'), m ? cl('ce', m.ce) : 'warn', '1,2 – 2,4') +
      k(m && m.tempAgua !== '' ? num(m.tempAgua, 1) + ' °C' : '—', t('k_temp'), m ? cl('tempAgua', m.tempAgua) : '', '≤ 24 °C') +
      k(act.length, t('k_lotes')) + k(num(enCanal), t('k_plantas')) +
      k(prox ? new Date(prox + 'T12:00:00').toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US', { day: 'numeric', month: 'short' }) : '—', t('k_proxima'), '', prox ? `${t('en')} ${diffDays(hoy, prox)} ${t('dias')}` : '');
    $('#alertasHoy').innerHTML = alertasHoy().map(a => `<div class="alert ${a.c}">${esc(a.m)}</div>`).join('');
    const all = [];
    Object.keys(SCHEMAS).forEach(s => DB[s].forEach(r => all.push({ s, r })));
    all.sort((a, b) => (a.r.fecha + (a.r.hora || '') + a.r._ts) < (b.r.fecha + (b.r.hora || '') + b.r._ts) ? 1 : -1);
    $('#ultimos').innerHTML = all.slice(0, 8).map(({ s, r }) => `<div class="feed-item"><div><span class="tag">${esc(L(SCHEMAS[s].name))}</span><br><b>${esc(resumen(s, r))}</b></div><div class="muted small">${fmtFecha(r.fecha)}</div></div>`).join('') || `<div class="empty">${t('sin_datos')}</div>`;
  }
  function resumen(s, r) {
    switch (s) {
      case 'siembras': return `${t('lote')} ${r.lote} · ${r.variedad || ''} · ${num(r.cavidades)}`;
      case 'trasplantes': return `${t('lote')} ${r.lote} → ${r.canal} · ${num(r.plantas)} ${t('plantas').toLowerCase()}`;
      case 'mediciones': return `pH ${num(r.ph, 1)} · CE ${num(r.ce, 1)}${r.tempAgua !== '' && r.tempAgua != null ? ' · ' + num(r.tempAgua, 1) + ' °C' : ''}`;
      case 'nutricion': return `${r.tipo} · ${num(r.cantidad, 2)} ${r.unidad || ''}`;
      case 'incidencias': return `${r.tipo}${r.canal ? ' · ' + r.canal : ''}${r.gravedad ? ' · ' + r.gravedad : ''}`;
      case 'cosechas': return `${t('lote')} ${r.lote} · ${num(r.unidades)} · ${num(r.kg, 1)} kg`;
      case 'movimientos': return `${r.tipo} · ${r.concepto || ''} · ${money(r.valor)}`;
    }
    return '';
  }

  /* ---------- Render: Aprende ---------- */
  function renderAprende() {
    $('#pasos').innerHTML = PASOS.map((p, i) => `
      <article class="step${i === 0 ? ' open' : ''}">
        <div class="step-head"><div class="ph" style="background-position:${20 + i * 10}% ${15 + (i % 4) * 22}%"></div>
          <div><div class="step-n">${lang === 'es' ? 'PASO' : 'STEP'} ${i + 1}</div><h3>${esc(L(p.t))}</h3></div></div>
        <div class="step-body">
          <div class="prob"><strong>${lang === 'es' ? 'El problema' : 'The problem'}:</strong> ${esc(L(p.p))}</div>
          <div class="sol"><strong>${lang === 'es' ? 'La solución' : 'The fix'}:</strong> ${esc(L(p.s))}</div>
          ${p.d.length ? `<div>${p.d.map(d => `<span class="dato">${esc(d)}</span>`).join('')}</div>` : ''}
          ${p.r ? `<p><button class="btn" data-reg="${p.r}">${lang === 'es' ? 'Registrar' : 'Log'}: ${esc(L(SCHEMAS[p.r].name))}</button></p>` : ''}
        </div>
      </article>`).join('');
  }
  $('#pasos').addEventListener('click', e => {
    const r = e.target.closest('[data-reg]'); if (r) { regTipo = r.dataset.reg; editId = null; go('registros'); return; }
    const h = e.target.closest('.step-head'); if (h) h.parentElement.classList.toggle('open');
  });

  /* ---------- Registros (formulario) ---------- */
  let regTipo = 'mediciones', editId = null, tabTipo = 'mediciones';
  function buildChips() {
    const mk = (cur) => Object.keys(SCHEMAS).map(k => `<button type="button" data-k="${k}" class="${k === cur ? 'on' : ''}">${esc(L(SCHEMAS[k].name))}</button>`).join('');
    $('#regChips').innerHTML = mk(regTipo); $('#tabChips').innerHTML = mk(tabTipo);
  }
  $('#regChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; regTipo = b.dataset.k; editId = null; buildChips(); renderForm(); });
  $('#tabChips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; tabTipo = b.dataset.k; buildChips(); renderTabla(); });

  function nextLote() {
    const y = hoyISO().slice(2, 4); const n = DB.siembras.length + 1;
    return `L${y}-${String(n).padStart(3, '0')}`;
  }
  function renderForm() {
    const sc = SCHEMAS[regTipo]; const rec = editId ? DB[regTipo].find(r => r.id === editId) : null;
    const lotesOpts = DB.siembras.map(s => s.lote);
    let h = `<p class="form-intro">${esc(L(sc.intro))}</p>`;
    sc.fields.forEach(f => {
      let v = rec ? rec[f.k] ?? '' : '';
      if (!rec) { if (f.k === 'fecha') v = hoyISO(); if (f.k === 'hora') v = horaCO(); if (f.auto === 'lote') v = nextLote(); }
      const lbl = esc(L(f.l)) + (f.req ? ' *' : '');
      const full = f.type === 'textarea' ? ' class="full"' : '';
      let inp;
      if (f.type === 'select') inp = `<select name="${f.k}">${f.req ? '' : '<option value=""></option>'}${f.opts.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
      else if (f.type === 'lote') inp = lotesOpts.length ? `<select name="${f.k}" required>${lotesOpts.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<input name="${f.k}" required value="${esc(v)}" placeholder="${lang === 'es' ? 'Primero registra una siembra' : 'Log a sowing first'}">`;
      else if (f.type === 'textarea') inp = `<textarea name="${f.k}">${esc(v)}</textarea>`;
      else inp = `<input name="${f.k}" type="${f.type}"${f.step ? ` step="${f.step}"` : ''}${f.req ? ' required' : ''}${f.ph ? ` placeholder="${f.ph}"` : ''} value="${esc(v)}" inputmode="${f.type === 'number' ? 'decimal' : 'text'}">`;
      const hint = f.rango ? `<span class="hint" data-hint="${f.rango}">${t('rango')}: ${num(RANGO[f.rango][0], 1)} – ${num(RANGO[f.rango][1], 1)}</span>` : '';
      h += `<label${full}><span>${lbl}</span>${inp}${hint}</label>`;
    });
    h += `<div class="form-actions full"><button class="btn" type="submit">${editId ? (lang === 'es' ? 'Guardar cambios' : 'Save changes') : t('guardar')}</button>${editId ? `<button class="btn ghost" type="button" id="cancelEdit">${t('cancelar')}</button>` : ''}</div>`;
    const form = $('#regForm'); form.className = 'card form grid2'; form.innerHTML = h;
    form.querySelectorAll('[data-hint]').forEach(hn => {
      const k = hn.dataset.hint; const input = form.querySelector(`[name="${({ ph: 'ph', ce: 'ce', tempAgua: 'tempAgua' })[k]}"]`);
      const upd = () => { const r = enRango(k, parseFloat(input.value)); hn.className = 'hint' + (r == null ? '' : r ? ' ok' : ' bad'); hn.textContent = `${t('rango')}: ${num(RANGO[k][0], 1)} – ${num(RANGO[k][1], 1)}${r == null ? '' : ' · ' + (r ? t('rango_ok') : t('fuera'))}`; };
      input.addEventListener('input', upd); upd();
    });
    const c = $('#cancelEdit'); if (c) c.onclick = () => { editId = null; renderForm(); };
  }
  $('#regForm').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target); const o = {};
    SCHEMAS[regTipo].fields.forEach(f => { let v = (fd.get(f.k) ?? '').toString().trim(); if (f.type === 'number' && v !== '') v = parseFloat(v.replace(',', '.')); o[f.k] = v; });
    if (editId) { const i = DB[regTipo].findIndex(r => r.id === editId); DB[regTipo][i] = Object.assign(DB[regTipo][i], o); toast(t('actualizado')); editId = null; }
    else { o.id = uid(); o._ts = Date.now(); DB[regTipo].push(o); toast(t('guardado')); }
    save(); tabTipo = regTipo; renderForm();
  });

  /* ---------- Tablas ---------- */
  function filtered(tipo) {
    const q = $('#tabSearch').value.toLowerCase().trim(), d = $('#tabDesde').value, h = $('#tabHasta').value;
    return DB[tipo].filter(r => (!d || r.fecha >= d) && (!h || r.fecha <= h) && (!q || Object.values(r).join(' ').toLowerCase().includes(q)))
      .sort((a, b) => (a.fecha + (a.hora || '')) < (b.fecha + (b.hora || '')) ? 1 : -1);
  }
  function renderTabla() {
    const sc = SCHEMAS[tabTipo], cols = TABLE_COLS[tabTipo], rows = filtered(tabTipo);
    const fld = k => sc.fields.find(f => f.k === k);
    let h = `<thead><tr>${cols.map(c => `<th class="${fld(c).type === 'number' ? 'num' : ''}">${esc(L(fld(c).l))}</th>`).join('')}<th></th></tr></thead><tbody>`;
    h += rows.map(r => `<tr>${cols.map(c => {
      const f = fld(c); let v = r[c];
      let cls = f.type === 'number' ? 'num' : '';
      if (f.rango && enRango(f.rango, +v) === false && v !== '') cls += ' bad-cell';
      if (c === 'fecha') v = fmtFecha(v); else if (c === 'valor') v = money(v); else if (f.type === 'number') v = num(v, f.step ? 2 : 0);
      return `<td class="${cls}">${esc(v)}</td>`;
    }).join('')}<td><button class="e" data-e="${r.id}">${t('editar')}</button><button class="x" data-x="${r.id}" aria-label="Borrar">×</button></td></tr>`).join('');
    h += '</tbody>';
    if (tabTipo === 'movimientos' && rows.length) {
      const v = rows.filter(r => r.tipo === 'Venta').reduce((a, r) => a + (+r.valor || 0), 0), g = rows.filter(r => r.tipo === 'Gasto').reduce((a, r) => a + (+r.valor || 0), 0);
      h += `<tfoot><tr><th colspan="${cols.length - 1}">${t('ventas')} ${money(v)} · ${t('gastos')} ${money(g)}</th><th class="num">${money(v - g)}</th><th></th></tr></tfoot>`;
    }
    if (tabTipo === 'cosechas' && rows.length) {
      const u = rows.reduce((a, r) => a + (+r.unidades || 0), 0), kg = rows.reduce((a, r) => a + (+r.kg || 0), 0);
      h += `<tfoot><tr><th colspan="3">${t('total')}</th><th class="num">${num(u)}</th><th class="num">${num(kg, 1)}</th><th></th><th></th></tr></tfoot>`;
    }
    $('#tabla').innerHTML = rows.length ? h : `<tbody><tr><td class="empty">${t('sin_datos')}</td></tr></tbody>`;
    $('#tabCount').textContent = `${rows.length} ${t('registros')}`;
  }
  ['#tabSearch', '#tabDesde', '#tabHasta'].forEach(s => $(s).addEventListener('input', renderTabla));
  $('#tabla').addEventListener('click', e => {
    const x = e.target.closest('[data-x]'), ed = e.target.closest('[data-e]');
    if (x && confirm(t('confirmar_borrar'))) { DB[tabTipo] = DB[tabTipo].filter(r => r.id !== x.dataset.x); save(); renderTabla(); toast(t('borrado')); }
    if (ed) { regTipo = tabTipo; editId = ed.dataset.e; buildChips(); go('registros'); }
  });
  $('#csvBtn').addEventListener('click', () => {
    const sc = SCHEMAS[tabTipo], rows = filtered(tabTipo), keys = sc.fields.map(f => f.k);
    const line = a => a.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(';');
    const csv = '\ufeff' + [line(sc.fields.map(f => L(f.l))), ...rows.map(r => line(keys.map(k => r[k])))].join('\r\n');
    download(`hidro-nft-${tabTipo}-${hoyISO()}.csv`, csv, 'text/csv;charset=utf-8');
  });
  function download(name, data, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

  /* ---------- Gráficas (canvas) ---------- */
  function canvasCtx(c) {
    if (!c.dataset.h) c.dataset.h = c.getAttribute('height');
    const dpr = window.devicePixelRatio || 1, w = c.clientWidth || 300, h = +c.dataset.h;
    c.width = w * dpr; c.height = h * dpr; c.style.height = h + 'px';
    const x = c.getContext('2d'); x.scale(dpr, dpr); x.clearRect(0, 0, w, h); return { x, w, h };
  }
  function lineChart(c, pts, band, color) {
    const { x, w, h } = canvasCtx(c); const P = { l: 36, r: 10, t: 10, b: 24 };
    if (!pts.length) { x.fillStyle = '#6b7a72'; x.font = '13px Inter'; x.fillText(t('sin_datos'), P.l, h / 2); return; }
    const vals = pts.map(p => p.v).concat(band || []);
    let mn = Math.min(...vals), mx = Math.max(...vals); const pad = (mx - mn) * 0.15 || 1; mn -= pad; mx += pad;
    const X = i => P.l + (pts.length === 1 ? (w - P.l - P.r) / 2 : i * (w - P.l - P.r) / (pts.length - 1));
    const Y = v => P.t + (mx - v) * (h - P.t - P.b) / (mx - mn);
    if (band) { x.fillStyle = 'rgba(155,209,90,.22)'; x.fillRect(P.l, Y(band[1]), w - P.l - P.r, Y(band[0]) - Y(band[1])); }
    x.strokeStyle = '#dfe5dc'; x.fillStyle = '#6b7a72'; x.font = '11px Inter'; x.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { const v = mn + (mx - mn) * i / 4, y = Y(v); x.beginPath(); x.moveTo(P.l, y); x.lineTo(w - P.r, y); x.stroke(); x.fillText(v.toFixed(1), 2, y + 4); }
    const step = Math.ceil(pts.length / 6);
    pts.forEach((p, i) => { if (i % step === 0) x.fillText(p.d.slice(5).split('-').reverse().join('/'), X(i) - 12, h - 6); });
    const g = x.createLinearGradient(0, P.t, 0, h - P.b); g.addColorStop(0, color + '55'); g.addColorStop(1, color + '00');
    x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(X(i), Y(p.v)) : x.moveTo(X(i), Y(p.v)));
    x.lineTo(X(pts.length - 1), h - P.b); x.lineTo(X(0), h - P.b); x.closePath(); x.fillStyle = g; x.fill();
    x.beginPath(); x.strokeStyle = color; x.lineWidth = 2.5; x.lineJoin = 'round';
    pts.forEach((p, i) => i ? x.lineTo(X(i), Y(p.v)) : x.moveTo(X(i), Y(p.v))); x.stroke();
    pts.forEach((p, i) => { const out = band && (p.v < band[0] || p.v > band[1]); x.beginPath(); x.arc(X(i), Y(p.v), out ? 4.5 : 3, 0, 7); x.fillStyle = out ? '#c4472d' : color; x.fill(); });
  }
  function barChart(c, labels, series, colors, names) {
    const { x, w, h } = canvasCtx(c); const P = { l: 44, r: 10, t: 22, b: 26 };
    const all = series.flat(); if (!all.length || Math.max(...all) === 0) { x.fillStyle = '#6b7a72'; x.font = '13px Inter'; x.fillText(t('sin_datos'), P.l, h / 2); return; }
    const mx = Math.max(...all) * 1.12, n = labels.length, gw = (w - P.l - P.r) / n, bw = Math.min(34, gw * 0.7 / series.length);
    x.font = '11px Inter'; x.fillStyle = '#6b7a72'; x.strokeStyle = '#dfe5dc';
    for (let i = 0; i <= 4; i++) { const v = mx * i / 4, y = P.t + (1 - i / 4) * (h - P.t - P.b); x.beginPath(); x.moveTo(P.l, y); x.lineTo(w - P.r, y); x.stroke(); x.fillText(v >= 1000 ? Math.round(v / 1000) + 'k' : Math.round(v), 2, y + 4); }
    labels.forEach((lb, i) => {
      series.forEach((s, j) => { const bh = s[i] / mx * (h - P.t - P.b); const bx = P.l + i * gw + (gw - bw * series.length) / 2 + j * bw; x.fillStyle = colors[j]; x.beginPath(); x.roundRect ? x.roundRect(bx, h - P.b - bh, bw - 3, bh, 4) : x.rect(bx, h - P.b - bh, bw - 3, bh); x.fill(); });
      x.fillStyle = '#6b7a72'; x.fillText(lb, P.l + i * gw + gw / 2 - x.measureText(lb).width / 2, h - 8);
    });
    if (names) names.forEach((nm, j) => { x.fillStyle = colors[j]; x.fillRect(P.l + j * 90, 4, 10, 10); x.fillStyle = '#13221b'; x.fillText(nm, P.l + 14 + j * 90, 13); });
  }

  /* ---------- Informes ---------- */
  function renderInformes() {
    const dias = +$('#infPeriodo').value, hoy = hoyISO(), desde = dias ? addDays(hoy, -dias) : '0000';
    const inP = r => r.fecha >= desde && r.fecha <= hoy;
    const med = DB.mediciones.filter(inP).sort((a, b) => (a.fecha + (a.hora || '')) < (b.fecha + (b.hora || '')) ? -1 : 1);
    const cos = DB.cosechas.filter(inP), mov = DB.movimientos.filter(inP), inc = DB.incidencias.filter(inP), nut = DB.nutricion.filter(inP), sie = DB.siembras.filter(inP);
    const u = cos.reduce((a, r) => a + (+r.unidades || 0), 0), kg = cos.reduce((a, r) => a + (+r.kg || 0), 0);
    const ven = mov.filter(r => r.tipo === 'Venta').reduce((a, r) => a + (+r.valor || 0), 0), gas = mov.filter(r => r.tipo === 'Gasto').reduce((a, r) => a + (+r.valor || 0), 0);
    const agua = nut.filter(r => /Agua|Cambio/.test(r.tipo)).reduce((a, r) => a + (r.unidad === 'mL' ? r.cantidad / 1000 : r.unidad === 'L' ? +r.cantidad : 0), 0);
    const okMed = med.filter(m => enRango('ph', +m.ph) && enRango('ce', +m.ce)).length;
    const cav = sie.reduce((a, s) => a + (+s.cavidades || 0), 0), ger = sie.filter(s => s.germinadas !== '').reduce((a, s) => a + (+s.germinadas || 0), 0), cavG = sie.filter(s => s.germinadas !== '').reduce((a, s) => a + (+s.cavidades || 0), 0);
    const k = (v, lbl, em = '', cls = '') => `<div class="kpi ${cls}"><b>${v}</b><span>${lbl}</span>${em ? `<em>${em}</em>` : ''}</div>`;
    $('#kpisInf').innerHTML =
      k(num(u), t('k_cosechadas')) + k(num(kg, 1), t('k_kg'), u ? `${num(kg * 1000 / u)} g / ${lang === 'es' ? 'lechuga' : 'lettuce'}` : '') +
      k(u && agua ? num(agua / u, 1) + ' L' : '—', t('k_agua'), lang === 'es' ? 'tierra: 60 L' : 'soil: 60 L') +
      k(med.length, t('k_med')) + k(med.length ? Math.round(okMed * 100 / med.length) + ' %' : '—', t('k_enrango'), 'pH + CE', med.length && okMed / med.length < 0.8 ? 'warn' : '') +
      k(cavG ? Math.round(ger * 100 / cavG) + ' %' : '—', t('k_germ'), cav ? `${num(cav)} ${lang === 'es' ? 'cavidades' : 'cells'}` : '') +
      k(money(ven), t('k_ventas')) + k(money(gas), t('k_gastos')) + k(money(ven - gas), t('k_utilidad'), '', ven - gas < 0 ? 'bad' : '');

    lineChart($('#cPh'), med.map(m => ({ d: m.fecha, v: +m.ph })), RANGO.ph, '#1d6b4a');
    lineChart($('#cCe'), med.map(m => ({ d: m.fecha, v: +m.ce })), RANGO.ce, '#2f7fb5');
    lineChart($('#cTemp'), med.filter(m => m.tempAgua !== '' && m.tempAgua != null).map(m => ({ d: m.fecha, v: +m.tempAgua })), RANGO.tempAgua, '#e2a028');

    const meses = {}; cos.forEach(r => { const m = r.fecha.slice(0, 7); meses[m] = (meses[m] || 0) + (+r.unidades || 0); });
    const mk = Object.keys(meses).sort().slice(-8);
    const mn = m => new Date(m + '-15T12:00:00').toLocaleDateString(lang === 'es' ? 'es-CO' : 'en-US', { month: 'short' });
    barChart($('#cCos'), mk.map(mn), [mk.map(m => meses[m])], ['#9bd15a']);

    const ls = lotes();
    $('#tLotes').innerHTML = ls.length ? `<thead><tr><th>${t('lote')}</th><th>${t('estado')}</th><th>${t('siembra')}</th><th>${t('trasplante')}</th><th>${t('cosecha_est')}</th><th class="num">${t('plantas')}</th><th class="num">${t('cosechadas')}</th></tr></thead><tbody>` +
      ls.map(l => `<tr><td><b>${esc(l.lote)}</b><br><span class="muted small">${esc(l.variedad || '')}</span></td><td><span class="tag">${t(l.st)}</span></td><td>${fmtFecha(l.siembra)}</td><td>${fmtFecha(l.trasplante) || '—'}</td><td>${fmtFecha(l.estCos)}</td><td class="num">${num(l.plantas)}</td><td class="num">${num(l.cosechadas)}</td></tr>`).join('') + '</tbody>' : `<tbody><tr><td class="empty">${t('sin_datos')}</td></tr></tbody>`;

    const fuera = [];
    med.forEach(m => [['ph', 'pH'], ['ce', 'CE'], ['tempAgua', lang === 'es' ? 'Temp. agua' : 'Water temp.']].forEach(([key, nm]) => {
      if (m[key] !== '' && m[key] != null && enRango(key, +m[key]) === false) fuera.push(`<tr><td>${fmtFecha(m.fecha)} ${esc(m.hora || '')}</td><td>${nm}</td><td class="num bad-cell">${num(m[key], 1)}</td><td>${num(RANGO[key][0], 1)} – ${num(RANGO[key][1], 1)}</td><td>${esc(m.corregido || '')}</td></tr>`);
    }));
    $('#tFuera').innerHTML = fuera.length ? `<thead><tr><th>${t('fecha')}</th><th>${t('variable')}</th><th class="num">${t('valor_medido')}</th><th>${t('rango')}</th><th>${lang === 'es' ? '¿Corregido?' : 'Corrected?'}</th></tr></thead><tbody>${fuera.reverse().join('')}</tbody>` : `<tbody><tr><td class="empty">${t('sin_datos')}</td></tr></tbody>`;

    const pt = {}; inc.forEach(r => { pt[r.tipo] = pt[r.tipo] || { n: 0, p: 0, u: '' }; pt[r.tipo].n++; pt[r.tipo].p += +r.plantas || 0; if (r.fecha > pt[r.tipo].u) pt[r.tipo].u = r.fecha; });
    const pk = Object.keys(pt).sort((a, b) => pt[b].n - pt[a].n);
    $('#tPlagas').innerHTML = pk.length ? `<thead><tr><th>${t('tipo')}</th><th class="num">${t('veces')}</th><th class="num">${t('plantas')}</th><th>${t('ultima')}</th></tr></thead><tbody>${pk.map(p => `<tr><td>${esc(p)}</td><td class="num">${pt[p].n}</td><td class="num">${num(pt[p].p)}</td><td>${fmtFecha(pt[p].u)}</td></tr>`).join('')}</tbody>` : `<tbody><tr><td class="empty">${t('sin_datos')}</td></tr></tbody>`;

    const cg = {}; mov.forEach(r => { const key = r.tipo + '|' + (r.concepto || '—'); cg[key] = (cg[key] || 0) + (+r.valor || 0); });
    const ck = Object.keys(cg).sort();
    $('#tDinero').innerHTML = ck.length ? `<thead><tr><th>${t('tipo')}</th><th>${t('concepto')}</th><th class="num">${t('valor')}</th></tr></thead><tbody>${ck.map(c => { const [tp, cn] = c.split('|'); return `<tr><td>${esc(tp)}</td><td>${esc(cn)}</td><td class="num">${money(cg[c])}</td></tr>`; }).join('')}</tbody><tfoot><tr><th colspan="2">${t('utilidad')}</th><th class="num">${money(ven - gas)}</th></tr></tfoot>` : `<tbody><tr><td class="empty">${t('sin_datos')}</td></tr></tbody>`;
  }
  $('#infPeriodo').addEventListener('change', renderInformes);
  $('#printBtn').addEventListener('click', () => window.print());

  /* ---------- Calculadora ---------- */
  function renderCalc() {
    const g = id => parseFloat($(id).value) || 0;
    const area = g('#cLargo') * g('#cAncho') * g('#cUso') / 100;
    const nftC = Math.round(area * 14), tieC = Math.round(area * 6);
    const nftA = Math.round(nftC * 52 / 7), tieA = Math.round(tieC * 6);
    const aguaAhorro = tieA * 60 - nftA * 5;
    const hoyos = g('#cSep') ? Math.floor(g('#cCanal') * 100 / g('#cSep')) : 0;
    const canales = hoyos ? Math.ceil(nftC / hoyos) : 0;
    const k = (v, lbl, em = '') => `<div class="kpi"><b>${v}</b><span>${lbl}</span>${em ? `<em>${em}</em>` : ''}</div>`;
    $('#calcOut').innerHTML = k(num(area, 1) + ' m²', t('calc_m2')) + k(num(nftC), t('calc_nft')) + k(num(tieC), t('calc_tierra')) +
      k(num(nftA), t('calc_anio_nft'), lang === 'es' ? 'cosecha cada 7 semanas' : 'harvest every 7 weeks') + k(num(tieA), t('calc_anio_tierra'), lang === 'es' ? 'ciclo de 2 meses' : '2-month cycle') +
      k(num(hoyos), t('calc_hoyos')) + k(num(canales), t('calc_canales')) +
      k(aguaAhorro > 0 ? num(aguaAhorro / 1000, 1) + ' m³' : '—', t('calc_agua'), lang === 'es' ? 'frente a la siembra en tierra' : 'compared with soil') +
      k(money(nftA * g('#cPrecio')), t('calc_ingreso'));
    barChart($('#cCalc'), [lang === 'es' ? 'Lechugas' : 'Lettuces', lang === 'es' ? 'Agua (m³ ×100)' : 'Water (m³ ×100)'],
      [[tieA, tieA * 60 / 1000 * 100], [nftA, nftA * 5 / 1000 * 100]], ['#b9a57f', '#1d6b4a'], [t('tierra'), t('nft')]);
  }
  $('#calcForm').addEventListener('input', renderCalc);

  /* ---------- Respaldo / Demo ---------- */
  $('#bkBtn').addEventListener('click', () => download(`hidro-nft-respaldo-${hoyISO()}.json`, JSON.stringify({ app: 'hidro-nft', v: 1, fecha: new Date().toISOString(), data: DB }, null, 1), 'application/json'));
  $('#rsInput').addEventListener('change', e => {
    const f = e.target.files[0]; if (!f) return;
    f.text().then(s => { const j = JSON.parse(s); if (!j.data || !j.data.mediciones) throw 0; DB = Object.assign(empty(), j.data); save(); render(); toast(t('restaurado')); }).catch(() => toast(t('err_archivo')));
    e.target.value = '';
  });
  $('#demoBtn').addEventListener('click', () => {
    if (!confirm(t('demo_conf'))) return;
    const hoy = hoyISO(), R = (a, b, d = 1) => +(a + Math.random() * (b - a)).toFixed(d), push = (s, o) => DB[s].push(Object.assign({ id: uid(), _ts: Date.now() }, o));
    const vars = ['Crespa verde', 'Crespa morada', 'Batavia', 'Romana'];
    for (let i = 0; i < 6; i++) {
      const fs = addDays(hoy, -100 + i * 17), lote = `D${String(i + 1).padStart(2, '0')}`, cav = 120;
      push('siembras', { fecha: fs, lote, variedad: vars[i % 4], cavidades: cav, sustrato: 'Fibra de coco', germinadas: Math.round(cav * R(0.86, 0.96, 2)), notas: '' });
      const ft = addDays(fs, 21);
      if (ft <= hoy) push('trasplantes', { fecha: ft, lote, canal: `C${i * 2 + 1}, C${i * 2 + 2}`, plantas: 100, notas: '' });
      const fc = addDays(ft, 49);
      if (fc <= hoy) { const un = Math.round(R(88, 97, 0)); push('cosechas', { fecha: fc, lote, canal: `C${i * 2 + 1}, C${i * 2 + 2}`, unidades: un, kg: +(un * R(0.22, 0.3, 2)).toFixed(1), descarte: 100 - un, notas: '' });
        push('movimientos', { fecha: fc, tipo: 'Venta', concepto: 'Venta de lechuga', tercero: 'Distrileco / tiendas', cantidad: un, valor: un * 2500, notas: '' }); }
      push('movimientos', { fecha: fs, tipo: 'Gasto', concepto: 'Semilla', tercero: 'Agroinsumos', cantidad: 1, valor: 35000, notas: '' });
    }
    for (let d = 45; d >= 0; d--) {
      const f = addDays(hoy, -d);
      push('mediciones', { fecha: f, hora: '07:' + String(Math.floor(Math.random() * 50) + 10), ph: R(5.4, 6.7), ce: R(1.3, 2.6), tempAgua: R(20, 27), tempAire: R(24, 33), nivel: Math.round(R(850, 1100, 0)), corregido: 'No hizo falta', responsable: 'Operario', notas: '' });
      if (d % 4 === 0) push('nutricion', { fecha: f, tipo: 'Agua de reposición', cantidad: Math.round(R(150, 260, 0)), unidad: 'L', ceAntes: '', ceDespues: '', notas: '' });
      if (d % 7 === 0) { push('nutricion', { fecha: f, tipo: 'Concentrado A', cantidad: 550, unidad: 'mL', ceAntes: R(1.2, 1.6), ceDespues: R(1.8, 2.2), notas: '' }); push('nutricion', { fecha: f, tipo: 'Concentrado B', cantidad: 550, unidad: 'mL', ceAntes: '', ceDespues: '', notas: '' }); push('movimientos', { fecha: f, tipo: 'Gasto', concepto: 'Energía bomba', tercero: 'EPM', cantidad: 1, valor: 18000, notas: '' }); }
    }
    [['Pulgón', 'C3', 'Media', 6, 'Jabón potásico y revisar malla'], ['Puntas quemadas', 'C5', 'Baja', 4, 'Repuse con agua sola'], ['Lechuga espigada / amarga', 'C1', 'Media', 8, 'Más sombra a mediodía'], ['Falla de la bomba', 'Tinaco', 'Alta', 0, 'Cambio de flotador']]
      .forEach(([tp, c, g, p, a], i) => push('incidencias', { fecha: addDays(hoy, -30 + i * 8), tipo: tp, canal: c, gravedad: g, plantas: p, accion: a, notas: '' }));
    save(); render(); toast(t('demo_ok'));
  });

  /* ---------- Render general ---------- */
  function render() {
    if (currentView === 'inicio') renderInicio();
    if (currentView === 'aprende') renderAprende();
    if (currentView === 'registros') { buildChips(); renderForm(); }
    if (currentView === 'tablas') { buildChips(); renderTabla(); }
    if (currentView === 'informes') renderInformes();
    if (currentView === 'calculadora') renderCalc();
  }
  window.addEventListener('resize', () => { if (currentView === 'informes') renderInformes(); if (currentView === 'calculadora') renderCalc(); });

  applyLang(); buildChips(); tick(); setInterval(tick, 30000); render();
  const v = location.hash.slice(1); if (v && document.getElementById('v-' + v)) go(v);
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
