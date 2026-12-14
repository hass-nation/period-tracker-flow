// Translations for Flow.
//
// To add a language: copy the `en` block, translate the values (keep the keys
// and the {placeholders} as they are), add it to LANGS, and run `node --test`:
// a test checks that every key and placeholder is present.
//
// Values can use **bold**. Plural strings are objects keyed by
// Intl.PluralRules categories (one, other, …) and need an {n}.

(function (root) {
  'use strict';

  const LANGS = { en: 'English', es: 'Español', fr: 'Français', pt: 'Português' };

  const STRINGS = {
    en: {
      'meta.title': 'Flow: private period tracker',
      'badge.local': '🔒 On this device only',
      'badge.localTitle': 'Nothing you enter is sent anywhere',
      'nav.today': 'Today', 'nav.insights': 'Insights', 'nav.settings': 'Settings', 'nav.main': 'Main',

      'lock.title': 'Flow is locked', 'lock.placeholder': 'Enter PIN', 'lock.unlock': 'Unlock', 'lock.unlocking': 'Unlocking…',
      'lock.wrong': 'Wrong PIN. Try again.', 'lock.forgot': 'Forgot your PIN?',
      'lock.forgotConfirm': 'Without the PIN your data cannot be decrypted. Delete everything and start over?',
      'lock.sure': 'Are you sure? This cannot be undone.',

      'cal.prev': 'Previous month', 'cal.next': 'Next month',
      'legend.period': 'Period', 'legend.predicted': 'Predicted', 'legend.fertile': 'Fertile window (estimate)', 'legend.logged': 'Notes logged',
      'today.log': 'Log today',
      'past.add': 'Add a past period', 'past.start': 'First day', 'past.length': 'How many days did it last?',
      'past.help': 'Each day is logged as medium flow. You can change any day afterwards.',
      'past.added': { one: 'Added {n} day.', other: 'Added {n} days.' }, 'past.future': 'Pick a day that isn’t in the future.',
      'cell.flow': '{flow} flow', 'cell.period': 'period', 'cell.predicted': 'predicted period', 'cell.ovulation': 'estimated ovulation',
      'cell.fertile': 'fertile window estimate', 'cell.logged': 'notes logged', 'cell.today': 'today',

      'status.welcome': 'Welcome to Flow 🌙',
      'status.welcomeText': 'Tap the first day of your last period in the calendar and set its flow level. Predictions appear once you have logged one period.',
      'status.periodDay': 'Period: day {n}',
      'status.late': { one: 'Period is {n} day late', other: 'Period is {n} days late' },
      'status.today': 'Period may start today',
      'status.in': { one: 'Period in ~{n} day', other: 'Period in ~{n} days' },
      'status.cycleDay': 'Cycle day {n}', 'status.next': 'next expected {date}',
      'quick.started': 'My period started today', 'quick.flow': 'Today’s flow', 'quick.saved': 'Saved', 'quick.undo': 'Undo',

      'phase.menstrual': 'Period',
      'phase.menstrual.text': 'The lining of the uterus is shedding. Cramps and tiredness are common; heat, rest and gentle movement can help.',
      'phase.follicular': 'Follicular phase',
      'phase.follicular.text': 'Hormones are rising as the body prepares to release an egg. Many people feel their energy and mood lift.',
      'phase.fertile': 'Fertile window (estimate)',
      'phase.fertile.text': 'Ovulation is likely around now. You may notice clear, stretchy discharge. Pregnancy is most likely in these days.',
      'phase.luteal': 'Luteal phase',
      'phase.luteal.text': 'After ovulation, progesterone rises. PMS symptoms like bloating, cravings or mood changes can show up near the end.',
      'phase.late': 'Period is late',
      'phase.late.text': 'Stress, illness, travel and changes in sleep or weight can all delay a period. If pregnancy is possible, a test is most accurate from the first day of a missed period.',

      'editor.today': 'Today, {date}', 'editor.flow': 'Flow level', 'editor.symptoms': 'Symptoms', 'editor.mood': 'Mood',
      'editor.more': 'More: temperature, discharge, sex, pill, tests', 'editor.temp': 'Basal body temperature',
      'editor.tempHint': 'Take it right after waking up', 'editor.discharge': 'Discharge', 'editor.sex': 'Sex',
      'editor.test': 'Pregnancy test', 'editor.pill': 'Took my pill / medication', 'editor.notes': 'Notes',
      'editor.notesHint': 'Anything else to remember', 'editor.clear': 'Clear day', 'editor.cancel': 'Cancel', 'editor.save': 'Save',

      'flow.none': 'None', 'flow.spotting': 'Spotting', 'flow.light': 'Light', 'flow.medium': 'Medium', 'flow.heavy': 'Heavy',
      'sym.Cramps': 'Cramps', 'sym.Headache': 'Headache', 'sym.Bloating': 'Bloating', 'sym.Back pain': 'Back pain',
      'sym.Tender breasts': 'Tender breasts', 'sym.Acne': 'Acne', 'sym.Fatigue': 'Fatigue', 'sym.Nausea': 'Nausea',
      'sym.Cravings': 'Cravings', 'sym.Insomnia': 'Insomnia', 'sym.Dizziness': 'Dizziness', 'sym.Discharge': 'Discharge',
      'mood.happy': 'Happy', 'mood.calm': 'Calm', 'mood.okay': 'Okay', 'mood.sad': 'Sad', 'mood.irritable': 'Irritable',
      'mood.anxious': 'Anxious', 'mood.tired': 'Tired', 'mood.energetic': 'Energetic',
      'dis.dry': 'Dry', 'dis.sticky': 'Sticky', 'dis.creamy': 'Creamy', 'dis.watery': 'Watery', 'dis.egg-white': 'Egg white', 'dis.unusual': 'Unusual',
      'sex.protected': 'Protected', 'sex.unprotected': 'Unprotected', 'sex.none': 'None',
      'test.negative': 'Negative', 'test.positive': 'Positive',

      'ins.averages': 'Your averages', 'ins.temp': 'Temperature this cycle', 'ins.history': 'Cycle history',
      'ins.symptoms': 'Most common symptoms', 'ins.report': 'Report for your doctor',
      'ins.reportText': 'A one-page summary of the last 6 months: cycle lengths, periods, symptoms and tests. Print it or save it as a PDF.',
      'ins.reportBtn': 'Create report',
      'days': { one: '{n} day', other: '{n} days' },
      'ins.avgCycle': 'Average cycle', 'ins.cycleSettings': 'Cycle (from settings)', 'ins.avgPeriod': 'Average period',
      'ins.periodSettings': 'Period (from settings)', 'ins.logged': 'Periods logged', 'ins.range': 'Cycle range (days)',
      'ins.noPeriods': 'No periods logged yet.', 'ins.periodLen': '{n}-day period', 'ins.cycleBefore': '{n}-day cycle before',
      'ins.noSymptoms': 'Log symptoms to see patterns here.',
      'len.title': 'Cycle length', 'len.label': 'Bar chart of your last {n} cycle lengths in days. Use the arrow keys to read each cycle, or open the table below.',
      'len.hint': 'Touch a bar to see that cycle', 'len.from': 'Started {date}', 'len.started': 'Started', 'len.length': 'Length',
      'len.typical': 'Typical range: 21–35 days',
      'len.few': 'Log at least 3 cycles to see how regular your cycle is.',
      'len.regular': 'Your last {n} cycles were within {spread} days of each other. That’s a regular cycle.',
      'len.varies': 'Your cycle length changed by {spread} days over your last {n} cycles. Some change is normal. If it keeps varying a lot, it’s worth mentioning to a doctor.',
      'len.outside': { one: '{n} of your last {total} cycles was shorter than 21 or longer than 35 days. That can happen now and then, for example with stress, illness or travel. If it happens often, it’s worth talking to a doctor.', other: '{n} of your last {total} cycles were shorter than 21 or longer than 35 days. That can happen now and then, for example with stress, illness or travel. If it happens often, it’s worth talking to a doctor.' },
      'pat.title': 'Your patterns', 'pat.empty': 'Keep logging symptoms. After 2–3 cycles, Flow will show when they tend to come back.',
      'pat.during': 'usually on day {n} of your period',
      'pat.before': { one: 'usually {n} day before your period', other: 'usually {n} days before your period' },
      'pat.cycles': 'in {n} of {total} cycles', 'pat.headsUp': 'Heads-up',
      'pat.headsUpText': { one: '{list} often shows up around now.', other: '{list} often show up around now.' },

      'chart.empty': 'Log your temperature right after waking (under “More” when logging a day). After a few days you’ll see a chart here. A rise that holds for 3+ days usually means ovulation has happened.',
      'chart.label': 'Basal temperature for {n} days this cycle, from {min} to {max}. Use the arrow keys to read each day, or open the table below.',
      'chart.day': 'Day {n}', 'chart.hint': 'Touch the chart to see each day’s temperature', 'chart.table': 'Show as a table',
      'chart.cycleDay': 'Cycle day', 'chart.date': 'Date', 'chart.temperature': 'Temperature',

      'rep.title': 'Menstrual cycle summary', 'rep.created': 'created {date} with Flow', 'rep.overview': 'Overview',
      'rep.avgCycle': 'Average cycle length', 'rep.notEnough': 'Not enough data', 'rep.range': 'Shortest – longest cycle',
      'rep.avgPeriod': 'Average period length', 'rep.count': 'Periods in this time', 'rep.last': 'Last period started',
      'rep.periods': 'Periods', 'rep.started': 'Started', 'rep.length': 'Length', 'rep.heaviest': 'Heaviest flow',
      'rep.cycleLength': 'Cycle length', 'rep.current': 'Current', 'rep.symptoms': 'Symptoms', 'rep.symptom': 'Symptom',
      'rep.daysLogged': 'Days logged', 'rep.duringPeriod': 'During a period', 'rep.other': 'Other things logged',
      'rep.tests': 'Pregnancy tests: {list}',
      'rep.unusual': { one: 'Unusual discharge on {n} day: {list}', other: 'Unusual discharge on {n} days: {list}' },
      'rep.heavy': { one: 'Heavy flow on {n} day', other: 'Heavy flow on {n} days' },
      'rep.spotting': { one: 'Spotting between periods on {n} day: {list}', other: 'Spotting between periods on {n} days: {list}' },
      'rep.pills': { one: 'Pill/medication logged on {n} day', other: 'Pill/medication logged on {n} days' },
      'rep.notes': 'Notes',
      'rep.footer': 'Self-reported data from the Flow app. Cycle estimates are based on averages and are not a diagnosis.',
      'rep.includeNotes': 'Include your written notes in the report?\n\nOK = include notes, Cancel = leave them out',

      'set.language': 'Language', 'set.auto': 'Automatic',
      'set.defaults': 'Cycle defaults', 'set.defaultsText': 'Used for predictions until you’ve logged a few cycles.',
      'set.cycle': 'Typical cycle length (days)', 'set.period': 'Typical period length (days)', 'set.unit': 'Temperature unit',
      'set.celsius': '°C (Celsius)', 'set.fahrenheit': '°F (Fahrenheit)',
      'set.reminders': 'Reminders',
      'set.remText': 'Add your next 6 predicted periods to your phone’s calendar, with an alarm. Your calendar reminds you, even when Flow is closed.',
      'set.remindMe': 'Remind me', 'set.onDay': 'On the day',
      'set.daysBefore': { one: '{n} day before', other: '{n} days before' },
      'set.discreet': 'Discreet: call every event “Reminder”', 'set.remFertile': 'Also add fertile windows (estimates)',
      'set.remExport': 'Add to my calendar',
      'set.remNote': 'Predictions change as you log. Add them again after each period, and delete the old events. Calendars that sync online will store these events in your account.',
      'set.remNoData': 'Log at least one period first, so Flow can predict the next ones.',
      'set.icon': 'App icon', 'set.badge': 'Show days until my period on the app icon',
      'set.badgeText': 'Only a number is shown. Works when Flow is installed to your home screen, on phones and computers that support icon badges.',
      'set.pin': 'PIN lock & encryption',
      'set.pinText': 'With a PIN, your data is encrypted on this device (AES-256) and Flow locks after 5 minutes in the background. A longer PIN or passphrase is much harder to guess. **If you forget it, the data can’t be recovered**, so keep a backup.',
      'set.data': 'Your data', 'set.dataText': 'Flow keeps everything in this browser. Back it up to a file, or move it to another device.',
      'set.export': 'Export backup', 'set.import': 'Import backup', 'set.wipe': 'Delete all data',
      'csv.export': 'Export spreadsheet (CSV)', 'csv.import': 'Import spreadsheet (CSV)',
      'csv.help': 'Moving from another app? Export your history there as a spreadsheet (CSV) with a date column and a flow or bleeding column, then import it here.',
      'csv.confirm': { one: 'Import {n} day? Days you already logged will be updated, nothing is deleted.', other: 'Import {n} days? Days you already logged will be updated, nothing is deleted.' },
      'csv.done': { one: 'Imported {n} day.', other: 'Imported {n} days.' },
      'csv.skipped': { one: '{n} row was skipped because its date couldn’t be read.', other: '{n} rows were skipped because their dates couldn’t be read.' },
      'csv.noDate': 'This file has no date column. It needs a column called “date” with dates like 2026-03-14.',
      'csv.noRows': 'No usable rows found. The file needs a date column and a flow or bleeding column.',
      'set.about': 'About',
      'set.aboutText': 'Flow is free and open source. It is not affiliated with any company. It has no account, no server, no analytics and no ads. Predictions are estimates based on your past cycles. **Do not use Flow as birth control.** Talk to a doctor about anything that worries you.',
      'set.source': 'Source code on GitHub', 'set.translate': 'Help translate Flow',

      'pin.lockNow': 'Lock now', 'pin.change': 'Change PIN', 'pin.off': 'Turn off PIN', 'pin.set': 'Set a PIN',
      'pin.newPrompt': 'Choose a new PIN or passphrase (at least 4 characters):',
      'pin.setPrompt': 'Choose a PIN or passphrase (at least 4 characters).\n\nIf you forget it, your data cannot be recovered, so export a backup first.',
      'pin.tooShort': 'Use at least 4 characters.', 'pin.again': 'Type it again to confirm:', 'pin.mismatch': 'They didn’t match.',
      'pin.changed': 'PIN changed.', 'pin.offConfirm': 'Turn off the PIN? Your data will be stored without encryption.',

      'data.replace': 'Replace the data on this device with this backup?', 'data.imported': 'Backup imported.',
      'data.badFile': 'That file isn’t a Flow backup.',
      'data.wipeConfirm': 'Delete every entry on this device, and the PIN? This cannot be undone. Export a backup first if you want to keep it.',

      'ics.period': 'Period expected', 'ics.fertile': 'Fertile window (estimate)', 'ics.discreet': 'Reminder',
      'ics.periodDesc': 'Predicted by Flow from your past cycles. This is an estimate.',
      'ics.fertileDesc': 'Estimated by Flow. Do not rely on this for birth control.',
    },

    es: {
      'meta.title': 'Flow: calendario menstrual privado',
      'badge.local': '🔒 Solo en este dispositivo',
      'badge.localTitle': 'Nada de lo que escribes se envía a ningún sitio',
      'nav.today': 'Hoy', 'nav.insights': 'Resumen', 'nav.settings': 'Ajustes', 'nav.main': 'Principal',

      'lock.title': 'Flow está bloqueado', 'lock.placeholder': 'Introduce el PIN', 'lock.unlock': 'Desbloquear', 'lock.unlocking': 'Desbloqueando…',
      'lock.wrong': 'PIN incorrecto. Inténtalo de nuevo.', 'lock.forgot': '¿Olvidaste tu PIN?',
      'lock.forgotConfirm': 'Sin el PIN no se pueden descifrar tus datos. ¿Borrar todo y empezar de nuevo?',
      'lock.sure': '¿Seguro? Esto no se puede deshacer.',

      'cal.prev': 'Mes anterior', 'cal.next': 'Mes siguiente',
      'legend.period': 'Regla', 'legend.predicted': 'Prevista', 'legend.fertile': 'Días fértiles (estimación)', 'legend.logged': 'Con notas',
      'today.log': 'Registrar hoy',
      'past.add': 'Añadir una regla pasada', 'past.start': 'Primer día', 'past.length': '¿Cuántos días duró?',
      'past.help': 'Cada día se registra con flujo medio. Después puedes cambiar cualquier día.',
      'past.added': { one: 'Se añadió {n} día.', other: 'Se añadieron {n} días.' }, 'past.future': 'Elige un día que no sea futuro.',
      'cell.flow': 'flujo {flow}', 'cell.period': 'regla', 'cell.predicted': 'regla prevista', 'cell.ovulation': 'ovulación estimada',
      'cell.fertile': 'días fértiles estimados', 'cell.logged': 'con notas', 'cell.today': 'hoy',

      'status.welcome': 'Te damos la bienvenida a Flow 🌙',
      'status.welcomeText': 'Toca en el calendario el primer día de tu última regla y elige el nivel de flujo. Las predicciones aparecen cuando hayas registrado una regla.',
      'status.periodDay': 'Regla: día {n}',
      'status.late': { one: 'La regla se retrasa {n} día', other: 'La regla se retrasa {n} días' },
      'status.today': 'La regla podría empezar hoy',
      'status.in': { one: 'Regla en ~{n} día', other: 'Regla en ~{n} días' },
      'status.cycleDay': 'Día {n} del ciclo', 'status.next': 'próxima prevista el {date}',
      'quick.started': 'Hoy me ha venido la regla', 'quick.flow': 'Flujo de hoy', 'quick.saved': 'Guardado', 'quick.undo': 'Deshacer',

      'phase.menstrual': 'Regla',
      'phase.menstrual.text': 'El revestimiento del útero se está desprendiendo. Los cólicos y el cansancio son habituales; el calor, el descanso y el movimiento suave pueden ayudar.',
      'phase.follicular': 'Fase folicular',
      'phase.follicular.text': 'Las hormonas suben mientras el cuerpo se prepara para liberar un óvulo. Muchas personas notan más energía y mejor ánimo.',
      'phase.fertile': 'Días fértiles (estimación)',
      'phase.fertile.text': 'Es probable que la ovulación sea por estos días. Puede que notes un flujo claro y elástico. El embarazo es más probable en estos días.',
      'phase.luteal': 'Fase lútea',
      'phase.luteal.text': 'Tras la ovulación sube la progesterona. Hacia el final pueden aparecer síntomas premenstruales como hinchazón, antojos o cambios de humor.',
      'phase.late': 'La regla se retrasa',
      'phase.late.text': 'El estrés, una enfermedad, los viajes y los cambios de sueño o de peso pueden retrasar la regla. Si es posible un embarazo, la prueba es más fiable desde el primer día de retraso.',

      'editor.today': 'Hoy, {date}', 'editor.flow': 'Nivel de flujo', 'editor.symptoms': 'Síntomas', 'editor.mood': 'Estado de ánimo',
      'editor.more': 'Más: temperatura, flujo vaginal, sexo, pastilla, pruebas', 'editor.temp': 'Temperatura basal',
      'editor.tempHint': 'Tómala justo al despertar', 'editor.discharge': 'Flujo vaginal', 'editor.sex': 'Sexo',
      'editor.test': 'Prueba de embarazo', 'editor.pill': 'Tomé la pastilla / medicación', 'editor.notes': 'Notas',
      'editor.notesHint': 'Algo más que quieras recordar', 'editor.clear': 'Borrar día', 'editor.cancel': 'Cancelar', 'editor.save': 'Guardar',

      'flow.none': 'Nada', 'flow.spotting': 'Manchado', 'flow.light': 'Ligero', 'flow.medium': 'Medio', 'flow.heavy': 'Abundante',
      'sym.Cramps': 'Cólicos', 'sym.Headache': 'Dolor de cabeza', 'sym.Bloating': 'Hinchazón', 'sym.Back pain': 'Dolor de espalda',
      'sym.Tender breasts': 'Pechos sensibles', 'sym.Acne': 'Acné', 'sym.Fatigue': 'Cansancio', 'sym.Nausea': 'Náuseas',
      'sym.Cravings': 'Antojos', 'sym.Insomnia': 'Insomnio', 'sym.Dizziness': 'Mareo', 'sym.Discharge': 'Flujo vaginal',
      'mood.happy': 'Alegría', 'mood.calm': 'Calma', 'mood.okay': 'Normal', 'mood.sad': 'Tristeza', 'mood.irritable': 'Irritabilidad',
      'mood.anxious': 'Ansiedad', 'mood.tired': 'Cansancio', 'mood.energetic': 'Energía',
      'dis.dry': 'Seco', 'dis.sticky': 'Pegajoso', 'dis.creamy': 'Cremoso', 'dis.watery': 'Acuoso', 'dis.egg-white': 'Clara de huevo', 'dis.unusual': 'Inusual',
      'sex.protected': 'Con protección', 'sex.unprotected': 'Sin protección', 'sex.none': 'No',
      'test.negative': 'Negativa', 'test.positive': 'Positiva',

      'ins.averages': 'Tus promedios', 'ins.temp': 'Temperatura de este ciclo', 'ins.history': 'Historial de ciclos',
      'ins.symptoms': 'Síntomas más frecuentes', 'ins.report': 'Informe para tu médico',
      'ins.reportText': 'Un resumen de una página de los últimos 6 meses: duración de los ciclos, reglas, síntomas y pruebas. Imprímelo o guárdalo como PDF.',
      'ins.reportBtn': 'Crear informe',
      'days': { one: '{n} día', other: '{n} días' },
      'ins.avgCycle': 'Ciclo promedio', 'ins.cycleSettings': 'Ciclo (de los ajustes)', 'ins.avgPeriod': 'Regla promedio',
      'ins.periodSettings': 'Regla (de los ajustes)', 'ins.logged': 'Reglas registradas', 'ins.range': 'Rango del ciclo (días)',
      'ins.noPeriods': 'Aún no hay reglas registradas.', 'ins.periodLen': 'Regla de {n} días', 'ins.cycleBefore': 'ciclo anterior de {n} días',
      'ins.noSymptoms': 'Registra síntomas para ver patrones aquí.',
      'len.title': 'Duración del ciclo', 'len.label': 'Gráfico de barras de la duración de tus últimos {n} ciclos en días. Usa las flechas para leer cada ciclo o abre la tabla de abajo.',
      'len.hint': 'Toca una barra para ver ese ciclo', 'len.from': 'Empezó el {date}', 'len.started': 'Inicio', 'len.length': 'Duración',
      'len.typical': 'Rango habitual: 21–35 días',
      'len.few': 'Registra al menos 3 ciclos para ver lo regular que es tu ciclo.',
      'len.regular': 'Tus últimos {n} ciclos variaron como máximo {spread} días entre sí. Es un ciclo regular.',
      'len.varies': 'La duración de tu ciclo cambió {spread} días en tus últimos {n} ciclos. Algo de variación es normal. Si sigue variando mucho, conviene comentarlo con un médico.',
      'len.outside': { one: '{n} de tus últimos {total} ciclos duró menos de 21 o más de 35 días. Puede pasar de vez en cuando, por ejemplo con estrés, una enfermedad o un viaje. Si pasa a menudo, conviene hablarlo con un médico.', other: '{n} de tus últimos {total} ciclos duraron menos de 21 o más de 35 días. Puede pasar de vez en cuando, por ejemplo con estrés, una enfermedad o un viaje. Si pasa a menudo, conviene hablarlo con un médico.' },
      'pat.title': 'Tus patrones', 'pat.empty': 'Sigue registrando síntomas. Tras 2–3 ciclos, Flow te mostrará cuándo suelen volver.',
      'pat.during': 'suele ser el día {n} de la regla',
      'pat.before': { one: 'suele ser {n} día antes de la regla', other: 'suele ser {n} días antes de la regla' },
      'pat.cycles': 'en {n} de {total} ciclos', 'pat.headsUp': 'Aviso',
      'pat.headsUpText': { one: '{list} suele aparecer por estos días.', other: '{list} suelen aparecer por estos días.' },

      'chart.empty': 'Registra tu temperatura justo al despertar (en «Más» al registrar un día). En unos días verás aquí un gráfico. Una subida que se mantiene 3 días o más suele indicar que ya ovulaste.',
      'chart.label': 'Temperatura basal de {n} días de este ciclo, de {min} a {max}. Usa las flechas para leer cada día o abre la tabla de abajo.',
      'chart.day': 'Día {n}', 'chart.hint': 'Toca el gráfico para ver la temperatura de cada día', 'chart.table': 'Ver como tabla',
      'chart.cycleDay': 'Día del ciclo', 'chart.date': 'Fecha', 'chart.temperature': 'Temperatura',

      'rep.title': 'Resumen del ciclo menstrual', 'rep.created': 'creado el {date} con Flow', 'rep.overview': 'Resumen',
      'rep.avgCycle': 'Duración media del ciclo', 'rep.notEnough': 'No hay datos suficientes', 'rep.range': 'Ciclo más corto – más largo',
      'rep.avgPeriod': 'Duración media de la regla', 'rep.count': 'Reglas en este periodo', 'rep.last': 'Inicio de la última regla',
      'rep.periods': 'Reglas', 'rep.started': 'Inicio', 'rep.length': 'Duración', 'rep.heaviest': 'Flujo máximo',
      'rep.cycleLength': 'Duración del ciclo', 'rep.current': 'Actual', 'rep.symptoms': 'Síntomas', 'rep.symptom': 'Síntoma',
      'rep.daysLogged': 'Días registrados', 'rep.duringPeriod': 'Durante la regla', 'rep.other': 'Otros registros',
      'rep.tests': 'Pruebas de embarazo: {list}',
      'rep.unusual': { one: 'Flujo vaginal inusual {n} día: {list}', other: 'Flujo vaginal inusual {n} días: {list}' },
      'rep.heavy': { one: 'Flujo abundante {n} día', other: 'Flujo abundante {n} días' },
      'rep.spotting': { one: 'Manchado entre reglas {n} día: {list}', other: 'Manchado entre reglas {n} días: {list}' },
      'rep.pills': { one: 'Pastilla/medicación registrada {n} día', other: 'Pastilla/medicación registrada {n} días' },
      'rep.notes': 'Notas',
      'rep.footer': 'Datos registrados en la app Flow. Las estimaciones del ciclo se basan en promedios y no son un diagnóstico.',
      'rep.includeNotes': '¿Incluir tus notas escritas en el informe?\n\nAceptar = incluir notas, Cancelar = no incluirlas',

      'set.language': 'Idioma', 'set.auto': 'Automático',
      'set.defaults': 'Valores del ciclo', 'set.defaultsText': 'Se usan para las predicciones hasta que hayas registrado algunos ciclos.',
      'set.cycle': 'Duración habitual del ciclo (días)', 'set.period': 'Duración habitual de la regla (días)', 'set.unit': 'Unidad de temperatura',
      'set.celsius': '°C (Celsius)', 'set.fahrenheit': '°F (Fahrenheit)',
      'set.reminders': 'Recordatorios',
      'set.remText': 'Añade tus próximas 6 reglas previstas al calendario del móvil, con una alarma. Tu calendario te avisa aunque Flow esté cerrado.',
      'set.remindMe': 'Avisarme', 'set.onDay': 'El mismo día',
      'set.daysBefore': { one: '{n} día antes', other: '{n} días antes' },
      'set.discreet': 'Discreto: llamar «Recordatorio» a todos los eventos', 'set.remFertile': 'Añadir también los días fértiles (estimación)',
      'set.remExport': 'Añadir a mi calendario',
      'set.remNote': 'Las predicciones cambian a medida que registras. Vuelve a añadirlas después de cada regla y borra los eventos antiguos. Los calendarios que se sincronizan en línea guardarán estos eventos en tu cuenta.',
      'set.remNoData': 'Registra primero al menos una regla para que Flow pueda predecir las siguientes.',
      'set.icon': 'Icono de la app', 'set.badge': 'Mostrar en el icono los días que faltan para la regla',
      'set.badgeText': 'Solo se muestra un número. Funciona si Flow está instalado en la pantalla de inicio, en móviles y ordenadores compatibles con insignias.',
      'set.pin': 'Bloqueo con PIN y cifrado',
      'set.pinText': 'Con un PIN, tus datos se cifran en este dispositivo (AES-256) y Flow se bloquea tras 5 minutos en segundo plano. Un PIN o una contraseña más larga es mucho más difícil de adivinar. **Si lo olvidas, los datos no se pueden recuperar**, así que guarda una copia.',
      'set.data': 'Tus datos', 'set.dataText': 'Flow guarda todo en este navegador. Haz una copia en un archivo o pásala a otro dispositivo.',
      'set.export': 'Exportar copia', 'set.import': 'Importar copia', 'set.wipe': 'Borrar todos los datos',
      'csv.export': 'Exportar hoja de cálculo (CSV)', 'csv.import': 'Importar hoja de cálculo (CSV)',
      'csv.help': '¿Vienes de otra app? Exporta allí tu historial como hoja de cálculo (CSV) con una columna de fecha y otra de flujo o sangrado, e impórtala aquí.',
      'csv.confirm': { one: '¿Importar {n} día? Los días que ya registraste se actualizarán; no se borra nada.', other: '¿Importar {n} días? Los días que ya registraste se actualizarán; no se borra nada.' },
      'csv.done': { one: 'Se importó {n} día.', other: 'Se importaron {n} días.' },
      'csv.skipped': { one: 'Se omitió {n} fila porque no se pudo leer su fecha.', other: 'Se omitieron {n} filas porque no se pudieron leer sus fechas.' },
      'csv.noDate': 'Este archivo no tiene columna de fecha. Necesita una columna llamada “date” o “fecha” con fechas como 2026-03-14.',
      'csv.noRows': 'No se encontraron filas útiles. El archivo necesita una columna de fecha y otra de flujo o sangrado.',
      'set.about': 'Acerca de',
      'set.aboutText': 'Flow es gratuito y de código abierto. No está afiliado a ninguna empresa. No tiene cuentas, servidor, analíticas ni anuncios. Las predicciones son estimaciones basadas en tus ciclos anteriores. **No uses Flow como método anticonceptivo.** Consulta a un médico cualquier cosa que te preocupe.',
      'set.source': 'Código fuente en GitHub', 'set.translate': 'Ayuda a traducir Flow',

      'pin.lockNow': 'Bloquear ahora', 'pin.change': 'Cambiar PIN', 'pin.off': 'Desactivar PIN', 'pin.set': 'Poner un PIN',
      'pin.newPrompt': 'Elige un PIN o contraseña nuevos (al menos 4 caracteres):',
      'pin.setPrompt': 'Elige un PIN o una contraseña (al menos 4 caracteres).\n\nSi lo olvidas, tus datos no se pueden recuperar, así que exporta antes una copia.',
      'pin.tooShort': 'Usa al menos 4 caracteres.', 'pin.again': 'Escríbelo otra vez para confirmar:', 'pin.mismatch': 'No coinciden.',
      'pin.changed': 'PIN cambiado.', 'pin.offConfirm': '¿Desactivar el PIN? Tus datos se guardarán sin cifrar.',

      'data.replace': '¿Sustituir los datos de este dispositivo por esta copia?', 'data.imported': 'Copia importada.',
      'data.badFile': 'Ese archivo no es una copia de Flow.',
      'data.wipeConfirm': '¿Borrar todos los registros de este dispositivo y el PIN? Esto no se puede deshacer. Exporta antes una copia si quieres conservarlos.',

      'ics.period': 'Regla prevista', 'ics.fertile': 'Días fértiles (estimación)', 'ics.discreet': 'Recordatorio',
      'ics.periodDesc': 'Predicción de Flow a partir de tus ciclos anteriores. Es una estimación.',
      'ics.fertileDesc': 'Estimación de Flow. No te fíes de esto como método anticonceptivo.',
    },

    fr: {
      'meta.title': 'Flow : suivi de règles privé',
      'badge.local': '🔒 Sur cet appareil uniquement',
      'badge.localTitle': 'Rien de ce que vous saisissez n’est envoyé',
      'nav.today': 'Aujourd’hui', 'nav.insights': 'Bilan', 'nav.settings': 'Réglages', 'nav.main': 'Principal',

      'lock.title': 'Flow est verrouillé', 'lock.placeholder': 'Saisissez le code', 'lock.unlock': 'Déverrouiller', 'lock.unlocking': 'Déverrouillage…',
      'lock.wrong': 'Code incorrect. Réessayez.', 'lock.forgot': 'Code oublié ?',
      'lock.forgotConfirm': 'Sans le code, vos données ne peuvent pas être déchiffrées. Tout effacer et recommencer ?',
      'lock.sure': 'Confirmer ? C’est irréversible.',

      'cal.prev': 'Mois précédent', 'cal.next': 'Mois suivant',
      'legend.period': 'Règles', 'legend.predicted': 'Prévues', 'legend.fertile': 'Période fertile (estimation)', 'legend.logged': 'Notes',
      'today.log': 'Noter aujourd’hui',
      'past.add': 'Ajouter des règles passées', 'past.start': 'Premier jour', 'past.length': 'Combien de jours ont-elles duré ?',
      'past.help': 'Chaque jour est noté avec un flux moyen. Vous pourrez modifier chaque jour ensuite.',
      'past.added': { one: '{n} jour ajouté.', other: '{n} jours ajoutés.' }, 'past.future': 'Choisissez un jour qui n’est pas dans le futur.',
      'cell.flow': 'flux {flow}', 'cell.period': 'règles', 'cell.predicted': 'règles prévues', 'cell.ovulation': 'ovulation estimée',
      'cell.fertile': 'période fertile estimée', 'cell.logged': 'notes', 'cell.today': 'aujourd’hui',

      'status.welcome': 'Bienvenue dans Flow 🌙',
      'status.welcomeText': 'Touchez le premier jour de vos dernières règles dans le calendrier et choisissez le flux. Les prévisions apparaissent dès que vous avez noté des règles.',
      'status.periodDay': 'Règles : jour {n}',
      'status.late': { one: 'Règles en retard de {n} jour', other: 'Règles en retard de {n} jours' },
      'status.today': 'Les règles pourraient commencer aujourd’hui',
      'status.in': { one: 'Règles dans ~{n} jour', other: 'Règles dans ~{n} jours' },
      'status.cycleDay': 'Jour {n} du cycle', 'status.next': 'prévues le {date}',
      'quick.started': 'Mes règles ont commencé aujourd’hui', 'quick.flow': 'Flux du jour', 'quick.saved': 'Enregistré', 'quick.undo': 'Annuler',

      'phase.menstrual': 'Règles',
      'phase.menstrual.text': 'La muqueuse de l’utérus se détache. Crampes et fatigue sont fréquentes ; la chaleur, le repos et une activité douce peuvent aider.',
      'phase.follicular': 'Phase folliculaire',
      'phase.follicular.text': 'Les hormones augmentent pendant que le corps se prépare à libérer un ovule. Beaucoup de personnes se sentent plus d’énergie et de meilleure humeur.',
      'phase.fertile': 'Période fertile (estimation)',
      'phase.fertile.text': 'L’ovulation a probablement lieu ces jours-ci. Vous remarquerez peut-être des pertes claires et filantes. Une grossesse est la plus probable pendant ces jours.',
      'phase.luteal': 'Phase lutéale',
      'phase.luteal.text': 'Après l’ovulation, la progestérone augmente. Des symptômes prémenstruels comme ballonnements, envies ou sautes d’humeur peuvent apparaître vers la fin.',
      'phase.late': 'Règles en retard',
      'phase.late.text': 'Le stress, une maladie, un voyage ou un changement de sommeil ou de poids peuvent retarder les règles. Si une grossesse est possible, un test est plus fiable dès le premier jour de retard.',

      'editor.today': 'Aujourd’hui, {date}', 'editor.flow': 'Flux', 'editor.symptoms': 'Symptômes', 'editor.mood': 'Humeur',
      'editor.more': 'Plus : température, pertes, rapports, pilule, tests', 'editor.temp': 'Température basale',
      'editor.tempHint': 'À prendre dès le réveil', 'editor.discharge': 'Pertes', 'editor.sex': 'Rapports',
      'editor.test': 'Test de grossesse', 'editor.pill': 'J’ai pris ma pilule / mon traitement', 'editor.notes': 'Notes',
      'editor.notesHint': 'Autre chose à retenir', 'editor.clear': 'Effacer le jour', 'editor.cancel': 'Annuler', 'editor.save': 'Enregistrer',

      'flow.none': 'Aucun', 'flow.spotting': 'Spotting', 'flow.light': 'Léger', 'flow.medium': 'Moyen', 'flow.heavy': 'Abondant',
      'sym.Cramps': 'Crampes', 'sym.Headache': 'Maux de tête', 'sym.Bloating': 'Ballonnements', 'sym.Back pain': 'Mal de dos',
      'sym.Tender breasts': 'Seins sensibles', 'sym.Acne': 'Acné', 'sym.Fatigue': 'Fatigue', 'sym.Nausea': 'Nausées',
      'sym.Cravings': 'Envies', 'sym.Insomnia': 'Insomnie', 'sym.Dizziness': 'Vertiges', 'sym.Discharge': 'Pertes',
      'mood.happy': 'Joie', 'mood.calm': 'Calme', 'mood.okay': 'Ça va', 'mood.sad': 'Tristesse', 'mood.irritable': 'Irritabilité',
      'mood.anxious': 'Anxiété', 'mood.tired': 'Fatigue', 'mood.energetic': 'Énergie',
      'dis.dry': 'Sèches', 'dis.sticky': 'Collantes', 'dis.creamy': 'Crémeuses', 'dis.watery': 'Aqueuses', 'dis.egg-white': 'Blanc d’œuf', 'dis.unusual': 'Inhabituelles',
      'sex.protected': 'Protégé', 'sex.unprotected': 'Non protégé', 'sex.none': 'Aucun',
      'test.negative': 'Négatif', 'test.positive': 'Positif',

      'ins.averages': 'Vos moyennes', 'ins.temp': 'Température de ce cycle', 'ins.history': 'Historique des cycles',
      'ins.symptoms': 'Symptômes les plus fréquents', 'ins.report': 'Rapport pour votre médecin',
      'ins.reportText': 'Un résumé d’une page des 6 derniers mois : durée des cycles, règles, symptômes et tests. Imprimez-le ou enregistrez-le en PDF.',
      'ins.reportBtn': 'Créer le rapport',
      'days': { one: '{n} jour', other: '{n} jours' },
      'ins.avgCycle': 'Cycle moyen', 'ins.cycleSettings': 'Cycle (réglages)', 'ins.avgPeriod': 'Règles en moyenne',
      'ins.periodSettings': 'Règles (réglages)', 'ins.logged': 'Règles notées', 'ins.range': 'Écart des cycles (jours)',
      'ins.noPeriods': 'Aucunes règles notées pour l’instant.', 'ins.periodLen': 'Règles de {n} jours', 'ins.cycleBefore': 'cycle précédent de {n} jours',
      'ins.noSymptoms': 'Notez vos symptômes pour voir des tendances ici.',
      'len.title': 'Durée du cycle', 'len.label': 'Graphique en barres de la durée de vos {n} derniers cycles, en jours. Utilisez les flèches pour lire chaque cycle, ou ouvrez le tableau ci-dessous.',
      'len.hint': 'Touchez une barre pour voir ce cycle', 'len.from': 'Commencé le {date}', 'len.started': 'Début', 'len.length': 'Durée',
      'len.typical': 'Plage habituelle : 21–35 jours',
      'len.few': 'Notez au moins 3 cycles pour voir si votre cycle est régulier.',
      'len.regular': 'Vos {n} derniers cycles ont varié d’au plus {spread} jours. C’est un cycle régulier.',
      'len.varies': 'La durée de votre cycle a varié de {spread} jours sur vos {n} derniers cycles. Un peu de variation est normal. Si elle reste importante, parlez-en à un médecin.',
      'len.outside': { one: '{n} de vos {total} derniers cycles a duré moins de 21 ou plus de 35 jours. Cela peut arriver de temps en temps, par exemple avec le stress, une maladie ou un voyage. Si cela arrive souvent, parlez-en à un médecin.', other: '{n} de vos {total} derniers cycles ont duré moins de 21 ou plus de 35 jours. Cela peut arriver de temps en temps, par exemple avec le stress, une maladie ou un voyage. Si cela arrive souvent, parlez-en à un médecin.' },
      'pat.title': 'Vos tendances', 'pat.empty': 'Continuez à noter vos symptômes. Après 2 ou 3 cycles, Flow vous montrera quand ils reviennent.',
      'pat.during': 'en général le jour {n} des règles',
      'pat.before': { one: 'en général {n} jour avant les règles', other: 'en général {n} jours avant les règles' },
      'pat.cycles': 'dans {n} cycles sur {total}', 'pat.headsUp': 'À prévoir',
      'pat.headsUpText': { one: '{list} apparaît souvent vers ces jours-ci.', other: '{list} apparaissent souvent vers ces jours-ci.' },

      'chart.empty': 'Notez votre température dès le réveil (dans « Plus » en notant une journée). Après quelques jours, un graphique apparaîtra ici. Une hausse qui dure 3 jours ou plus indique en général que l’ovulation a eu lieu.',
      'chart.label': 'Température basale sur {n} jours de ce cycle, de {min} à {max}. Utilisez les flèches pour lire chaque jour, ou ouvrez le tableau ci-dessous.',
      'chart.day': 'Jour {n}', 'chart.hint': 'Touchez le graphique pour voir la température de chaque jour', 'chart.table': 'Afficher en tableau',
      'chart.cycleDay': 'Jour du cycle', 'chart.date': 'Date', 'chart.temperature': 'Température',

      'rep.title': 'Résumé du cycle menstruel', 'rep.created': 'créé le {date} avec Flow', 'rep.overview': 'Vue d’ensemble',
      'rep.avgCycle': 'Durée moyenne du cycle', 'rep.notEnough': 'Pas assez de données', 'rep.range': 'Cycle le plus court – le plus long',
      'rep.avgPeriod': 'Durée moyenne des règles', 'rep.count': 'Règles sur la période', 'rep.last': 'Début des dernières règles',
      'rep.periods': 'Règles', 'rep.started': 'Début', 'rep.length': 'Durée', 'rep.heaviest': 'Flux le plus fort',
      'rep.cycleLength': 'Durée du cycle', 'rep.current': 'En cours', 'rep.symptoms': 'Symptômes', 'rep.symptom': 'Symptôme',
      'rep.daysLogged': 'Jours notés', 'rep.duringPeriod': 'Pendant les règles', 'rep.other': 'Autres éléments notés',
      'rep.tests': 'Tests de grossesse : {list}',
      'rep.unusual': { one: 'Pertes inhabituelles {n} jour : {list}', other: 'Pertes inhabituelles {n} jours : {list}' },
      'rep.heavy': { one: 'Flux abondant {n} jour', other: 'Flux abondant {n} jours' },
      'rep.spotting': { one: 'Spotting entre les règles {n} jour : {list}', other: 'Spotting entre les règles {n} jours : {list}' },
      'rep.pills': { one: 'Pilule/traitement noté {n} jour', other: 'Pilule/traitement noté {n} jours' },
      'rep.notes': 'Notes',
      'rep.footer': 'Données saisies dans l’app Flow. Les estimations du cycle reposent sur des moyennes et ne constituent pas un diagnostic.',
      'rep.includeNotes': 'Inclure vos notes écrites dans le rapport ?\n\nOK = inclure les notes, Annuler = les laisser de côté',

      'set.language': 'Langue', 'set.auto': 'Automatique',
      'set.defaults': 'Valeurs du cycle', 'set.defaultsText': 'Utilisées pour les prévisions jusqu’à ce que vous ayez noté quelques cycles.',
      'set.cycle': 'Durée habituelle du cycle (jours)', 'set.period': 'Durée habituelle des règles (jours)', 'set.unit': 'Unité de température',
      'set.celsius': '°C (Celsius)', 'set.fahrenheit': '°F (Fahrenheit)',
      'set.reminders': 'Rappels',
      'set.remText': 'Ajoutez vos 6 prochaines règles prévues au calendrier de votre téléphone, avec une alarme. Votre calendrier vous prévient même quand Flow est fermé.',
      'set.remindMe': 'Me prévenir', 'set.onDay': 'Le jour même',
      'set.daysBefore': { one: '{n} jour avant', other: '{n} jours avant' },
      'set.discreet': 'Discret : appeler chaque événement « Rappel »', 'set.remFertile': 'Ajouter aussi les périodes fertiles (estimations)',
      'set.remExport': 'Ajouter à mon calendrier',
      'set.remNote': 'Les prévisions changent au fil de vos notes. Ajoutez-les de nouveau après chaque cycle et supprimez les anciens événements. Les calendriers synchronisés en ligne enregistreront ces événements dans votre compte.',
      'set.remNoData': 'Notez d’abord au moins des règles, pour que Flow puisse prévoir les suivantes.',
      'set.icon': 'Icône de l’app', 'set.badge': 'Afficher sur l’icône le nombre de jours avant mes règles',
      'set.badgeText': 'Seul un nombre est affiché. Fonctionne quand Flow est installé sur l’écran d’accueil, sur les téléphones et ordinateurs compatibles.',
      'set.pin': 'Code et chiffrement',
      'set.pinText': 'Avec un code, vos données sont chiffrées sur cet appareil (AES-256) et Flow se verrouille après 5 minutes en arrière-plan. Un code ou une phrase de passe plus long est bien plus difficile à deviner. **Si vous l’oubliez, les données sont irrécupérables** : gardez une sauvegarde.',
      'set.data': 'Vos données', 'set.dataText': 'Flow garde tout dans ce navigateur. Sauvegardez-le dans un fichier ou transférez-le sur un autre appareil.',
      'set.export': 'Exporter une sauvegarde', 'set.import': 'Importer une sauvegarde', 'set.wipe': 'Effacer toutes les données',
      'csv.export': 'Exporter un tableur (CSV)', 'csv.import': 'Importer un tableur (CSV)',
      'csv.help': 'Vous venez d’une autre app ? Exportez-y votre historique en tableur (CSV) avec une colonne de date et une colonne de flux ou de saignement, puis importez-le ici.',
      'csv.confirm': { one: 'Importer {n} jour ? Les jours déjà notés seront mis à jour, rien n’est supprimé.', other: 'Importer {n} jours ? Les jours déjà notés seront mis à jour, rien n’est supprimé.' },
      'csv.done': { one: '{n} jour importé.', other: '{n} jours importés.' },
      'csv.skipped': { one: '{n} ligne ignorée car sa date est illisible.', other: '{n} lignes ignorées car leur date est illisible.' },
      'csv.noDate': 'Ce fichier n’a pas de colonne de date. Il faut une colonne « date » avec des dates comme 2026-03-14.',
      'csv.noRows': 'Aucune ligne utilisable. Le fichier doit avoir une colonne de date et une colonne de flux ou de saignement.',
      'set.about': 'À propos',
      'set.aboutText': 'Flow est gratuit et open source. Il n’est affilié à aucune entreprise. Pas de compte, pas de serveur, pas de statistiques, pas de publicité. Les prévisions sont des estimations basées sur vos cycles passés. **N’utilisez pas Flow comme contraception.** Parlez à un médecin de tout ce qui vous inquiète.',
      'set.source': 'Code source sur GitHub', 'set.translate': 'Aider à traduire Flow',

      'pin.lockNow': 'Verrouiller', 'pin.change': 'Changer le code', 'pin.off': 'Désactiver le code', 'pin.set': 'Définir un code',
      'pin.newPrompt': 'Choisissez un nouveau code ou une phrase de passe (au moins 4 caractères) :',
      'pin.setPrompt': 'Choisissez un code ou une phrase de passe (au moins 4 caractères).\n\nSi vous l’oubliez, vos données seront irrécupérables : exportez d’abord une sauvegarde.',
      'pin.tooShort': 'Utilisez au moins 4 caractères.', 'pin.again': 'Saisissez-le de nouveau pour confirmer :', 'pin.mismatch': 'Ils ne correspondent pas.',
      'pin.changed': 'Code modifié.', 'pin.offConfirm': 'Désactiver le code ? Vos données seront stockées sans chiffrement.',

      'data.replace': 'Remplacer les données de cet appareil par cette sauvegarde ?', 'data.imported': 'Sauvegarde importée.',
      'data.badFile': 'Ce fichier n’est pas une sauvegarde Flow.',
      'data.wipeConfirm': 'Effacer toutes les entrées de cet appareil, ainsi que le code ? C’est irréversible. Exportez d’abord une sauvegarde si vous voulez les garder.',

      'ics.period': 'Règles prévues', 'ics.fertile': 'Période fertile (estimation)', 'ics.discreet': 'Rappel',
      'ics.periodDesc': 'Prévision de Flow d’après vos cycles passés. C’est une estimation.',
      'ics.fertileDesc': 'Estimation de Flow. Ne vous y fiez pas comme contraception.',
    },

    pt: {
      'meta.title': 'Flow: calendário menstrual privado',
      'badge.local': '🔒 Só neste aparelho',
      'badge.localTitle': 'Nada do que você digita é enviado para lugar nenhum',
      'nav.today': 'Hoje', 'nav.insights': 'Resumo', 'nav.settings': 'Ajustes', 'nav.main': 'Principal',

      'lock.title': 'O Flow está bloqueado', 'lock.placeholder': 'Digite o PIN', 'lock.unlock': 'Desbloquear', 'lock.unlocking': 'Desbloqueando…',
      'lock.wrong': 'PIN incorreto. Tente de novo.', 'lock.forgot': 'Esqueceu o PIN?',
      'lock.forgotConfirm': 'Sem o PIN não é possível decifrar seus dados. Apagar tudo e começar de novo?',
      'lock.sure': 'Tem certeza? Isso não pode ser desfeito.',

      'cal.prev': 'Mês anterior', 'cal.next': 'Próximo mês',
      'legend.period': 'Menstruação', 'legend.predicted': 'Prevista', 'legend.fertile': 'Período fértil (estimativa)', 'legend.logged': 'Com anotações',
      'today.log': 'Registrar hoje',
      'past.add': 'Adicionar menstruação passada', 'past.start': 'Primeiro dia', 'past.length': 'Quantos dias durou?',
      'past.help': 'Cada dia é registrado com fluxo médio. Depois você pode mudar qualquer dia.',
      'past.added': { one: '{n} dia adicionado.', other: '{n} dias adicionados.' }, 'past.future': 'Escolha um dia que não esteja no futuro.',
      'cell.flow': 'fluxo {flow}', 'cell.period': 'menstruação', 'cell.predicted': 'menstruação prevista', 'cell.ovulation': 'ovulação estimada',
      'cell.fertile': 'período fértil estimado', 'cell.logged': 'com anotações', 'cell.today': 'hoje',

      'status.welcome': 'Boas-vindas ao Flow 🌙',
      'status.welcomeText': 'Toque no calendário no primeiro dia da sua última menstruação e escolha o fluxo. As previsões aparecem quando você registrar uma menstruação.',
      'status.periodDay': 'Menstruação: dia {n}',
      'status.late': { one: 'Menstruação atrasada {n} dia', other: 'Menstruação atrasada {n} dias' },
      'status.today': 'A menstruação pode começar hoje',
      'status.in': { one: 'Menstruação em ~{n} dia', other: 'Menstruação em ~{n} dias' },
      'status.cycleDay': 'Dia {n} do ciclo', 'status.next': 'próxima prevista em {date}',
      'quick.started': 'Minha menstruação começou hoje', 'quick.flow': 'Fluxo de hoje', 'quick.saved': 'Salvo', 'quick.undo': 'Desfazer',

      'phase.menstrual': 'Menstruação',
      'phase.menstrual.text': 'O revestimento do útero está descamando. Cólicas e cansaço são comuns; calor, descanso e movimentos leves podem ajudar.',
      'phase.follicular': 'Fase folicular',
      'phase.follicular.text': 'Os hormônios sobem enquanto o corpo se prepara para liberar um óvulo. Muitas pessoas sentem mais energia e melhor humor.',
      'phase.fertile': 'Período fértil (estimativa)',
      'phase.fertile.text': 'A ovulação provavelmente acontece por agora. Você pode notar um corrimento claro e elástico. A gravidez é mais provável nestes dias.',
      'phase.luteal': 'Fase lútea',
      'phase.luteal.text': 'Depois da ovulação, a progesterona sobe. Sintomas de TPM como inchaço, desejos ou mudanças de humor podem aparecer perto do fim.',
      'phase.late': 'Menstruação atrasada',
      'phase.late.text': 'Estresse, doença, viagens e mudanças no sono ou no peso podem atrasar a menstruação. Se a gravidez for possível, o teste é mais confiável a partir do primeiro dia de atraso.',

      'editor.today': 'Hoje, {date}', 'editor.flow': 'Fluxo', 'editor.symptoms': 'Sintomas', 'editor.mood': 'Humor',
      'editor.more': 'Mais: temperatura, corrimento, sexo, pílula, testes', 'editor.temp': 'Temperatura basal',
      'editor.tempHint': 'Meça logo ao acordar', 'editor.discharge': 'Corrimento', 'editor.sex': 'Sexo',
      'editor.test': 'Teste de gravidez', 'editor.pill': 'Tomei a pílula / medicação', 'editor.notes': 'Anotações',
      'editor.notesHint': 'Algo mais para lembrar', 'editor.clear': 'Limpar dia', 'editor.cancel': 'Cancelar', 'editor.save': 'Salvar',

      'flow.none': 'Nenhum', 'flow.spotting': 'Escape', 'flow.light': 'Leve', 'flow.medium': 'Médio', 'flow.heavy': 'Intenso',
      'sym.Cramps': 'Cólicas', 'sym.Headache': 'Dor de cabeça', 'sym.Bloating': 'Inchaço', 'sym.Back pain': 'Dor nas costas',
      'sym.Tender breasts': 'Seios sensíveis', 'sym.Acne': 'Acne', 'sym.Fatigue': 'Cansaço', 'sym.Nausea': 'Náusea',
      'sym.Cravings': 'Desejos', 'sym.Insomnia': 'Insônia', 'sym.Dizziness': 'Tontura', 'sym.Discharge': 'Corrimento',
      'mood.happy': 'Alegria', 'mood.calm': 'Calma', 'mood.okay': 'Normal', 'mood.sad': 'Tristeza', 'mood.irritable': 'Irritação',
      'mood.anxious': 'Ansiedade', 'mood.tired': 'Cansaço', 'mood.energetic': 'Energia',
      'dis.dry': 'Seco', 'dis.sticky': 'Pegajoso', 'dis.creamy': 'Cremoso', 'dis.watery': 'Aquoso', 'dis.egg-white': 'Clara de ovo', 'dis.unusual': 'Incomum',
      'sex.protected': 'Com proteção', 'sex.unprotected': 'Sem proteção', 'sex.none': 'Não',
      'test.negative': 'Negativo', 'test.positive': 'Positivo',

      'ins.averages': 'Suas médias', 'ins.temp': 'Temperatura deste ciclo', 'ins.history': 'Histórico de ciclos',
      'ins.symptoms': 'Sintomas mais comuns', 'ins.report': 'Relatório para o médico',
      'ins.reportText': 'Um resumo de uma página dos últimos 6 meses: duração dos ciclos, menstruações, sintomas e testes. Imprima ou salve como PDF.',
      'ins.reportBtn': 'Criar relatório',
      'days': { one: '{n} dia', other: '{n} dias' },
      'ins.avgCycle': 'Ciclo médio', 'ins.cycleSettings': 'Ciclo (dos ajustes)', 'ins.avgPeriod': 'Menstruação média',
      'ins.periodSettings': 'Menstruação (dos ajustes)', 'ins.logged': 'Menstruações registradas', 'ins.range': 'Variação do ciclo (dias)',
      'ins.noPeriods': 'Nenhuma menstruação registrada ainda.', 'ins.periodLen': 'Menstruação de {n} dias', 'ins.cycleBefore': 'ciclo anterior de {n} dias',
      'ins.noSymptoms': 'Registre sintomas para ver padrões aqui.',
      'len.title': 'Duração do ciclo', 'len.label': 'Gráfico de barras da duração dos seus últimos {n} ciclos em dias. Use as setas para ler cada ciclo ou abra a tabela abaixo.',
      'len.hint': 'Toque numa barra para ver esse ciclo', 'len.from': 'Começou em {date}', 'len.started': 'Início', 'len.length': 'Duração',
      'len.typical': 'Faixa habitual: 21–35 dias',
      'len.few': 'Registre pelo menos 3 ciclos para ver se o seu ciclo é regular.',
      'len.regular': 'Seus últimos {n} ciclos variaram no máximo {spread} dias entre si. É um ciclo regular.',
      'len.varies': 'A duração do seu ciclo mudou {spread} dias nos seus últimos {n} ciclos. Alguma variação é normal. Se continuar variando muito, vale comentar com um médico.',
      'len.outside': { one: '{n} dos seus últimos {total} ciclos durou menos de 21 ou mais de 35 dias. Isso pode acontecer de vez em quando, por exemplo com estresse, doença ou viagem. Se acontecer com frequência, vale conversar com um médico.', other: '{n} dos seus últimos {total} ciclos duraram menos de 21 ou mais de 35 dias. Isso pode acontecer de vez em quando, por exemplo com estresse, doença ou viagem. Se acontecer com frequência, vale conversar com um médico.' },
      'pat.title': 'Seus padrões', 'pat.empty': 'Continue registrando sintomas. Depois de 2–3 ciclos, o Flow mostra quando eles costumam voltar.',
      'pat.during': 'costuma ser no dia {n} da menstruação',
      'pat.before': { one: 'costuma ser {n} dia antes da menstruação', other: 'costuma ser {n} dias antes da menstruação' },
      'pat.cycles': 'em {n} de {total} ciclos', 'pat.headsUp': 'Fique de olho',
      'pat.headsUpText': { one: '{list} costuma aparecer por estes dias.', other: '{list} costumam aparecer por estes dias.' },

      'chart.empty': 'Registre sua temperatura logo ao acordar (em “Mais” ao registrar um dia). Depois de alguns dias, um gráfico aparece aqui. Uma subida que se mantém por 3 dias ou mais geralmente indica que a ovulação já aconteceu.',
      'chart.label': 'Temperatura basal de {n} dias deste ciclo, de {min} a {max}. Use as setas para ler cada dia ou abra a tabela abaixo.',
      'chart.day': 'Dia {n}', 'chart.hint': 'Toque no gráfico para ver a temperatura de cada dia', 'chart.table': 'Ver como tabela',
      'chart.cycleDay': 'Dia do ciclo', 'chart.date': 'Data', 'chart.temperature': 'Temperatura',

      'rep.title': 'Resumo do ciclo menstrual', 'rep.created': 'criado em {date} com o Flow', 'rep.overview': 'Visão geral',
      'rep.avgCycle': 'Duração média do ciclo', 'rep.notEnough': 'Dados insuficientes', 'rep.range': 'Ciclo mais curto – mais longo',
      'rep.avgPeriod': 'Duração média da menstruação', 'rep.count': 'Menstruações no período', 'rep.last': 'Início da última menstruação',
      'rep.periods': 'Menstruações', 'rep.started': 'Início', 'rep.length': 'Duração', 'rep.heaviest': 'Fluxo mais intenso',
      'rep.cycleLength': 'Duração do ciclo', 'rep.current': 'Atual', 'rep.symptoms': 'Sintomas', 'rep.symptom': 'Sintoma',
      'rep.daysLogged': 'Dias registrados', 'rep.duringPeriod': 'Durante a menstruação', 'rep.other': 'Outros registros',
      'rep.tests': 'Testes de gravidez: {list}',
      'rep.unusual': { one: 'Corrimento incomum em {n} dia: {list}', other: 'Corrimento incomum em {n} dias: {list}' },
      'rep.heavy': { one: 'Fluxo intenso em {n} dia', other: 'Fluxo intenso em {n} dias' },
      'rep.spotting': { one: 'Escape entre menstruações em {n} dia: {list}', other: 'Escape entre menstruações em {n} dias: {list}' },
      'rep.pills': { one: 'Pílula/medicação registrada em {n} dia', other: 'Pílula/medicação registrada em {n} dias' },
      'rep.notes': 'Anotações',
      'rep.footer': 'Dados registrados no app Flow. As estimativas do ciclo se baseiam em médias e não são um diagnóstico.',
      'rep.includeNotes': 'Incluir suas anotações no relatório?\n\nOK = incluir anotações, Cancelar = deixar de fora',

      'set.language': 'Idioma', 'set.auto': 'Automático',
      'set.defaults': 'Padrões do ciclo', 'set.defaultsText': 'Usados nas previsões até você registrar alguns ciclos.',
      'set.cycle': 'Duração habitual do ciclo (dias)', 'set.period': 'Duração habitual da menstruação (dias)', 'set.unit': 'Unidade de temperatura',
      'set.celsius': '°C (Celsius)', 'set.fahrenheit': '°F (Fahrenheit)',
      'set.reminders': 'Lembretes',
      'set.remText': 'Adicione suas próximas 6 menstruações previstas ao calendário do celular, com um alarme. O calendário avisa você mesmo com o Flow fechado.',
      'set.remindMe': 'Avisar', 'set.onDay': 'No dia',
      'set.daysBefore': { one: '{n} dia antes', other: '{n} dias antes' },
      'set.discreet': 'Discreto: chamar todos os eventos de “Lembrete”', 'set.remFertile': 'Adicionar também os períodos férteis (estimativas)',
      'set.remExport': 'Adicionar ao meu calendário',
      'set.remNote': 'As previsões mudam conforme você registra. Adicione de novo depois de cada menstruação e apague os eventos antigos. Calendários sincronizados on-line vão guardar esses eventos na sua conta.',
      'set.remNoData': 'Registre pelo menos uma menstruação primeiro, para o Flow prever as próximas.',
      'set.icon': 'Ícone do app', 'set.badge': 'Mostrar no ícone quantos dias faltam para a menstruação',
      'set.badgeText': 'Só aparece um número. Funciona com o Flow instalado na tela inicial, em celulares e computadores compatíveis.',
      'set.pin': 'Bloqueio com PIN e criptografia',
      'set.pinText': 'Com um PIN, seus dados são criptografados neste aparelho (AES-256) e o Flow bloqueia após 5 minutos em segundo plano. Um PIN ou senha mais longo é muito mais difícil de adivinhar. **Se você esquecer, os dados não podem ser recuperados**, então guarde um backup.',
      'set.data': 'Seus dados', 'set.dataText': 'O Flow guarda tudo neste navegador. Faça um backup em arquivo ou leve para outro aparelho.',
      'set.export': 'Exportar backup', 'set.import': 'Importar backup', 'set.wipe': 'Apagar todos os dados',
      'csv.export': 'Exportar planilha (CSV)', 'csv.import': 'Importar planilha (CSV)',
      'csv.help': 'Vindo de outro app? Exporte lá seu histórico como planilha (CSV) com uma coluna de data e outra de fluxo ou sangramento, e importe aqui.',
      'csv.confirm': { one: 'Importar {n} dia? Os dias já registrados serão atualizados; nada é apagado.', other: 'Importar {n} dias? Os dias já registrados serão atualizados; nada é apagado.' },
      'csv.done': { one: '{n} dia importado.', other: '{n} dias importados.' },
      'csv.skipped': { one: '{n} linha foi ignorada porque a data não pôde ser lida.', other: '{n} linhas foram ignoradas porque as datas não puderam ser lidas.' },
      'csv.noDate': 'Este arquivo não tem coluna de data. Ele precisa de uma coluna chamada “date” ou “data” com datas como 2026-03-14.',
      'csv.noRows': 'Nenhuma linha utilizável. O arquivo precisa de uma coluna de data e outra de fluxo ou sangramento.',
      'set.about': 'Sobre',
      'set.aboutText': 'O Flow é gratuito e de código aberto. Não tem ligação com nenhuma empresa. Não tem conta, servidor, estatísticas nem anúncios. As previsões são estimativas baseadas nos seus ciclos anteriores. **Não use o Flow como método contraceptivo.** Converse com um médico sobre qualquer coisa que preocupe você.',
      'set.source': 'Código-fonte no GitHub', 'set.translate': 'Ajude a traduzir o Flow',

      'pin.lockNow': 'Bloquear agora', 'pin.change': 'Mudar PIN', 'pin.off': 'Desativar PIN', 'pin.set': 'Criar um PIN',
      'pin.newPrompt': 'Escolha um novo PIN ou senha (pelo menos 4 caracteres):',
      'pin.setPrompt': 'Escolha um PIN ou senha (pelo menos 4 caracteres).\n\nSe você esquecer, seus dados não podem ser recuperados, então exporte um backup antes.',
      'pin.tooShort': 'Use pelo menos 4 caracteres.', 'pin.again': 'Digite de novo para confirmar:', 'pin.mismatch': 'Não coincidem.',
      'pin.changed': 'PIN alterado.', 'pin.offConfirm': 'Desativar o PIN? Seus dados serão guardados sem criptografia.',

      'data.replace': 'Substituir os dados deste aparelho por este backup?', 'data.imported': 'Backup importado.',
      'data.badFile': 'Esse arquivo não é um backup do Flow.',
      'data.wipeConfirm': 'Apagar todos os registros deste aparelho e o PIN? Isso não pode ser desfeito. Exporte um backup antes se quiser guardá-los.',

      'ics.period': 'Menstruação prevista', 'ics.fertile': 'Período fértil (estimativa)', 'ics.discreet': 'Lembrete',
      'ics.periodDesc': 'Previsão do Flow a partir dos seus ciclos anteriores. É uma estimativa.',
      'ics.fertileDesc': 'Estimativa do Flow. Não confie nisso como método contraceptivo.',
    },
  };

  let lang = 'en';

  function pick(preferred, browserLangs) {
    if (preferred && STRINGS[preferred]) return preferred;
    for (const l of browserLangs || []) {
      const base = String(l).toLowerCase().split('-')[0];
      if (STRINGS[base]) return base;
    }
    return 'en';
  }

  function setLang(code) {
    lang = STRINGS[code] ? code : 'en';
    return lang;
  }

  // t('key', { n: 3, date: '…' }). Falls back to English, then to the key.
  function t(key, vars) {
    let s = STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
    if (s && typeof s === 'object') {
      const cat = new Intl.PluralRules(lang).select(vars?.n ?? 0);
      s = s[cat] ?? s.other;
    }
    return String(s).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? String(vars[k]) : m));
  }

  // Put translated text into the page. Elements opt in with
  //   data-i18n="key"                     → text (supports **bold**)
  //   data-i18n-attr="placeholder:key;…"  → attributes
  function translatePage(doc) {
    for (const node of doc.querySelectorAll('[data-i18n]')) {
      const text = t(node.dataset.i18n);
      node.replaceChildren(...text.split(/\*\*(.+?)\*\*/g).map((part, i) => {
        if (i % 2 === 0) return doc.createTextNode(part);
        const b = doc.createElement('strong');
        b.textContent = part;
        return b;
      }));
    }
    for (const node of doc.querySelectorAll('[data-i18n-attr]')) {
      for (const pair of node.dataset.i18nAttr.split(';')) {
        const [attr, key] = pair.split(':');
        node.setAttribute(attr, t(key));
      }
    }
    doc.documentElement.lang = lang;
    doc.title = t('meta.title');
  }

  const api = { LANGS, STRINGS, pick, setLang, t, translatePage, get lang() { return lang; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.I18n = api;
})(typeof self !== 'undefined' ? self : globalThis);
