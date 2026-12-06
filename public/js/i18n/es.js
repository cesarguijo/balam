/**
 * @file Spanish message catalog: holds every text the user sees and
 * looks them up by key.
 */

/**
 * Texts shown to the user, by key. Keys are grouped by component or
 * screen (`button.loading`) so the catalog stays easy to scan.
 *
 * A text may hold inline HTML (`<strong>`, `<span>`) so each sentence stays
 * whole: other languages order words differently, and gluing pieces with
 * `+` would break them. It is safe because only we write this catalog; never
 * put user input here.
 */
export const messages = {
  'button.default': 'Aceptar',
  'button.loading': 'Cargando…',

  'textField.showPassword': 'Mostrar clave',

  // Login errors: short and say what to do, because parents read them on
  // the phone with no help. 60 characters max (room in the Figma design).
  'login.error.wrongCredentials':
    'Usuario o clave incorrectos. Revise e intente nuevamente.',
  'login.error.offline': 'No tiene conexión a internet, conéctese nuevamente.',
  'login.error.accountDisabled': 'Cuenta deshabilitada. Contacte al maestro.',
  'login.error.tooManyAttempts': 'Demasiados intentos. Reintente más tarde.',
  'login.error.unknown': 'Ocurrió un error desconocido, reintente más tarde.',
  'login.error.passwordEmpty': 'Por favor ingrese su clave.',
  'login.error.usernameInvalid':
    'Se permiten letras y números sin espacios ni puntos.',
  'login.error.usernameEmpty': 'Por favor ingrese su usuario.',

  'login.subtitle': 'Inicie sesión para continuar',
  'login.username.label': 'Usuario',
  'login.username.placeholder': 'Ej. mariaperez1985',
  'login.password.label': 'Clave',
  'login.password.placeholder': 'Su clave',
  'login.button.default': 'Entrar',
  'login.button.loading': 'Entrando…',
  'login.forgotPassword': '¿Olvidó su clave? Pida una nueva al maestro',

  // Home screen
  'home.hello': 'Hola mundo',

  'identity.logoAlt': 'Logo de Balam',
  // Welcome screen. "Balam" is not here: a brand name is not translated.

  'welcome.tagline': 'La app de la clase del Prof. César',
  'welcome.feature.notices': 'Avisos y avance en tu celular',
  'welcome.feature.math': 'Matemáticas a tu ritmo',
  'welcome.feature.private': 'Privado, gratis y sin anuncios',

  // Install footer: one text per state (install, installing, installed)
  'install.button': 'Instalar',
  'install.buttonNote': 'Consume pocos datos y almacenamiento',
  'install.installing': 'Instalando…',
  'install.installingNote':
    'Esto tarda unos segundos. <br />No cierres esta página.',
  'install.installed':
    '¡Listo! Balam ya está instalada <br />Ábrela desde tu pantalla de inicio',
  'install.title': 'Instala desde tu navegador',

  // Install screen (#/install): manual steps when the browser has no dialog
  'install.screen.title': 'Instalar Balam',
  'install.screen.back': 'Volver',

  // Install banner: optional, inside the app (ADR 0011)
  'installBanner.label': 'Instalar Balam',
  'installBanner.text':
    'Instala Balam para abrirla con un toque desde tu pantalla de inicio.',
  'installBanner.install': 'Instalar',
  'installBanner.dismiss': 'Ahora no',

  'pushBanner.label': 'Avisos urgentes',
  'pushBanner.text':
    'Activa los avisos para enterarte de cambios urgentes, como la hora de salida.',
  'pushBanner.enable': 'Activar',
  'pushBanner.dismiss': 'Ahora no',

  // Shown when a new version was deployed (ADR 0037)
  'updateBanner.label': 'Versión nueva',
  'updateBanner.text': 'Hay una versión nueva de Balam.',
  'updateBanner.update': 'Actualizar',

  // Group names in the push title, e.g. "Séptimo 1 · Horario de salida".
  // Short: Android cuts the title at about 30 characters.
  'group.grade.7': 'Séptimo',
  'group.grade.8': 'Octavo',
  'group.grade.9': 'Noveno',
  'group.all': 'Tercer ciclo',

  // Desktop: the person is sent to their phone with a QR code
  'install.desktop.title':
    'Balam funciona <span class="install-footer__underline">mejor</span> en tu celular',
  'install.desktop.qrAlt': 'Código QR para abrir Balam en tu celular',
  'install.desktop.scan': 'Escanea este código con la cámara de tu celular',

  // Manual install steps. Bold words are the browser's own menu labels, so
  // they must match the browser's language, not just be translated.
  'install.step.menuTopRight': 'Toca el menú, arriba a la derecha',
  'install.step.menuBottomRight':
    'Toca menú, abajo a la derecha, si no lo ves pasa al paso 2',
  'install.step.more': 'Toca <strong>Más</strong>',
  'install.step.share': 'Toca <strong>Compartir</strong>',
  'install.step.shareAddressBar':
    'Toca <strong>Compartir</strong>, en la barra de direcciones',
  'install.step.shareBottomCenter':
    'Toca <strong>Compartir</strong>, abajo en el centro',
  'install.step.addToHome':
    'Elige <strong>Agregar a la pantalla de inicio</strong>',
  'install.step.addAppToHome':
    'Elige <strong>Agregar app a la pantalla de inicio</strong>',
  'install.step.add': 'Toca <strong>Agregar</strong>',
  'install.step.addTopRight':
    'Toca <strong>Agregar</strong>, arriba a la derecha',
  'install.step.installShortcut':
    'Elige <strong>Instalar y crear acceso directo</strong>',
  'install.step.installIcon': 'Toca el ícono de instalar, arriba en la barra',
  'install.step.install': 'Toca <strong>Instalar</strong>',
  'install.step.openInChrome': 'Para instalar la app, ábrela en Chrome',
  'family.menu.books': 'Libros',
  'family.menu.account': 'Cuenta',
  'family.menu.install': 'Instalar app',
  'family.installing':
    'Chrome está instalando Balam. Puede tardar un poco; después búscala entre tus apps.',
  'family.installClose': 'Cerrar mensaje',
  'family.title': 'Balam',
  'family.navbar.notices': 'Avisos',
  'family.navbar.progress': 'Avance',
  'family.navbar.attendance': 'Asistencia',

  'notices.loading': 'Cargando avisos',
  'notices.empty': 'Por ahora no hay avisos.',
  'notices.cached': 'Sin internet. Puede haber avisos nuevos.',
  'notices.offline': 'Sin internet. Conéctate para ver los avisos.',
  'notices.error': 'No se pudieron cargar los avisos.',
  'notices.retry': 'Intentar de nuevo',

  'account.title': 'Cuenta',
  'account.user': '<strong>Usuario:</strong>',
  'account.family': 'Mi familia',
  'account.app': 'App',
  'account.refresh': 'Actualizar datos',
  'account.refresh.error': 'Ocurrió un error, vuelva a intentar',
  'account.whatsapp': 'Canal de WhatsApp',
  'account.requests': 'Solicitudes y consultas',
  'account.logout': 'Cerrar sesión',
  'account.refresh.today': 'hoy',
  'account.refresh.yesterday': 'ayer',
  'account.refresh.lastTime': 'Última vez:',
  'account.refresh.noDate': 'sin registro',

  // Home (/): the person picks their app before logging in
  'home.question': '¿Cómo quiere entrar?',
  'home.family': 'Entrar como familia',
  'home.teacher': 'Entrar como docente',

  // Balam Admin (ADR 0038)
  'admin.name': 'Balam Admin',
  'admin.login.title': 'Iniciar sesión',
  'admin.login.subtitle': 'Ingresa con tu cuenta de administración',
  'admin.home.enroll': 'Inscribir alumno nuevo',
  'admin.home.add-child': 'Agregar alumno a una familia',
  'admin.home.accounts': 'Ver usuarios y claves',
  'admin.home.students': 'Buscar alumno',
  'admin.home.link': 'Crear cuenta a un alumno',
  'admin.students.title': 'Buscar alumno',
  'admin.students.search': 'Nombre o número de identidad',
  'admin.students.loading': 'Cargando alumnos…',
  'admin.students.empty': 'No hay alumnos con ese dato.',
  'admin.students.offline':
    'Sin internet: esta lista puede estar desactualizada.',
  'admin.students.error.offline':
    'Sin internet y sin lista guardada. Conéctate una vez para descargarla.',
  'admin.students.grade': 'Grupo',
  'admin.students.year': 'Inscrito en',
  'admin.students.with-family': 'Con cuenta de familia',
  'admin.students.without-family': 'Sin cuenta de familia',
  'admin.students.edit': 'Editar',
  'admin.edit.title': 'Editar alumno',
  'admin.edit.loading': 'Cargando datos…',
  'admin.edit.submit': 'Guardar cambios',
  'admin.edit.submitting': 'Guardando…',
  'admin.edit.saved': 'Cambios guardados.',
  'admin.edit.error.offline': 'Sin internet. Conéctate para guardar.',
  'admin.edit.error.not-allowed': 'Tu cuenta no puede editar alumnos.',
  'admin.edit.error.unknown': 'No se pudo guardar. Reintenta.',
  'admin.home.attendance': 'Asistencia del mes',
  'admin.attendance.title': 'Asistencia del mes',
  'admin.attendance.loading': 'Cargando asistencia…',
  'admin.attendance.previous': 'Mes anterior',
  'admin.attendance.next': 'Mes siguiente',
  'admin.attendance.days': 'Días de clase',
  'admin.attendance.days-save': 'Guardar días',
  'admin.attendance.days-saving': 'Guardando…',
  'admin.attendance.days-saved': 'Días de clase guardados.',
  'admin.attendance.days-suggested':
    'Número sugerido por el calendario. Escribe el que te dieron y guárdalo.',
  'admin.attendance.days-invalid': 'Escribe un número del 1 al 31.',
  'admin.attendance.girls': 'Niñas',
  'admin.attendance.boys': 'Niños',
  'admin.attendance.students': 'alumnos',
  'admin.attendance.absences': 'faltas',
  'admin.attendance.without-sex': 'Alumnos sin sexo registrado (no cuentan): ',
  'admin.attendance.empty': 'Todavía no hay alumnos en la lista.',
  'admin.attendance.error.offline':
    'Sin internet. Conéctate para ver el reporte.',
  'admin.attendance.error.unknown': 'No se pudo cargar. Reintenta.',
  'admin.home.ages': 'Edades del grupo',
  'admin.ages.title': 'Edades del grupo',
  'admin.ages.date': 'Edad cumplida al ',
  'admin.ages.loading': 'Cargando edades…',
  'admin.ages.grade': 'Grado',
  'admin.ages.age': 'Edad',
  'admin.ages.girls': 'Niñas',
  'admin.ages.girls-short': 'N',
  'admin.ages.boys': 'Varones',
  'admin.ages.boys-short': 'V',
  'admin.ages.total': 'Total',
  'admin.ages.incomplete':
    'Alumnos sin sexo o fecha de nacimiento (no cuentan): ',
  'admin.ages.empty': 'Todavía no hay alumnos en la lista.',
  'admin.ages.error.offline': 'Sin internet. Conéctate para ver las edades.',
  'admin.ages.error.unknown': 'No se pudo cargar. Reintenta.',
  'admin.home.photos': 'Respaldo de fotos',
  'admin.photo.label': 'Foto',
  'admin.photo.choose': 'Tomar o elegir foto',
  'admin.photo.change': 'Cambiar foto',
  'admin.photo.remove': 'Quitar foto',
  'admin.photo.only-here': 'La foto se guarda solo en este celular.',
  'admin.photo.error': 'No se pudo guardar la foto. Reintenta.',
  'admin.photos.title': 'Respaldo de fotos',
  'admin.photos.note':
    'Las fotos viven solo en este celular. Si lo pierdes o borras los datos del navegador, se pierden. Guarda un respaldo de vez en cuando.',
  'admin.photos.export': 'Guardar respaldo',
  'admin.photos.import': 'Recuperar respaldo',
  'admin.photos.exported': 'Respaldo guardado en tus descargas.',
  'admin.photos.imported': 'Fotos recuperadas.',
  'admin.photos.none': 'Todavía no hay fotos para respaldar.',
  'admin.photos.error.read': 'Ese archivo no es un respaldo de Balam.',
  'admin.photos.error.unknown': 'No se pudo completar. Reintenta.',
  'admin.accounts.title': 'Usuarios y claves',
  'admin.accounts.note':
    'Es la clave con la que se creó la cuenta. Si la familia la cambió, ya no sirve.',
  'admin.accounts.search': 'Buscar por usuario, apoderado o alumno',
  'admin.accounts.loading': 'Cargando…',
  'admin.accounts.empty': 'No hay cuentas con ese dato.',
  'admin.accounts.grade': 'grado',
  'admin.enroll.title': 'Inscribir alumno',
  'admin.enroll.tab.guardian': 'Apoderado (opcional)',
  'admin.enroll.guardian-hint':
    'Si todavía no hay apoderado, deja los tres datos vacíos. El alumno se inscribe igual.',
  'admin.enroll.tab.student': 'Alumno',
  'admin.enroll.guardian-first-name': 'Nombre del apoderado',
  'admin.enroll.guardian-first-name.example': 'María',
  'admin.enroll.guardian-last-name': 'Apellido del apoderado',
  'admin.enroll.guardian-last-name.example': 'López',
  'admin.enroll.guardian-phone': 'Teléfono del apoderado',
  'admin.enroll.guardian-id-number': 'Identidad del apoderado (opcional)',
  'admin.enroll.id-number': 'Identidad del alumno (opcional)',
  'admin.enroll.child-name': 'Nombre del alumno',
  'admin.enroll.child-name.example': 'Ana López',
  'admin.enroll.grade': 'Grado (1 a 12)',
  'admin.enroll.section': 'Sección',
  'admin.enroll.sex': 'Sexo',
  'admin.enroll.sex.female': 'Femenino',
  'admin.enroll.sex.male': 'Masculino',
  'admin.enroll.birth-date': 'Fecha de nacimiento',
  'admin.enroll.submit': 'Inscribir alumno',
  'admin.enroll.submitting': 'Inscribiendo…',
  'admin.enroll.back': 'Volver',
  'admin.enroll.done.title': 'Cuenta creada',
  'admin.enroll.done.username': 'Usuario:',
  'admin.enroll.done.password': 'Clave:',
  'admin.enroll.done-no-family.title': 'Alumno inscrito',
  'admin.enroll.done-no-family.text':
    'Quedó sin familia. Cuando el apoderado la pida, se le crea la cuenta.',
  'admin.duplicates.title': 'Ya hay un alumno parecido',
  'admin.duplicates.cancel': 'Revisar',
  'admin.duplicates.continue': 'Es otro alumno, inscribir',
  'admin.enroll.copy': 'Copiar',
  'admin.enroll.copied': 'Copiado',
  'admin.enroll.copy-failed': 'No se pudo copiar. Anótelo a mano.',
  'admin.enroll.error.empty': 'Llena este dato.',
  'admin.enroll.error.phone': 'Escribe al menos 8 números.',
  'admin.enroll.error.grade': 'Escribe un grado del 1 al 12.',
  'admin.enroll.error.section': 'Escribe una sección: 1, 2, 3…',
  'admin.enroll.error.sex': 'Elige una opción.',
  'admin.enroll.error.birth-date': 'Esa fecha no existe.',
  'admin.enroll.error.offline': 'Sin internet. Conéctate para crear la cuenta.',
  'admin.enroll.error.username-taken':
    'Ya existe una familia con ese usuario. Revisa si ya está inscrita.',
  'admin.enroll.error.not-allowed': 'Tu cuenta no puede inscribir familias.',
  'admin.enroll.error.unknown': 'No se pudo crear la cuenta. Reintenta.',
  'admin.addChild.title': 'Agregar alumno',
  'admin.addChild.loading': 'Cargando familias…',
  'admin.addChild.search': 'Buscar por usuario o apoderado',
  'admin.addChild.empty': 'No hay familias con ese dato.',
  'admin.addChild.family': 'Familia:',
  'admin.addChild.submit': 'Agregar alumno',
  'admin.addChild.submitting': 'Agregando alumno…',
  'admin.addChild.change-family': 'Elegir otra familia',
  'admin.addChild.again': 'Volver a las familias',
  'admin.addChild.done.title': 'Alumno agregado',
  'admin.addChild.done.refresh':
    'Pide a la familia que toque «Actualizar datos» en su cuenta para verlo.',
  'admin.addChild.error.offline':
    'Sin internet. Conéctate para agregar al alumno.',
  'admin.addChild.error.username-taken':
    'No se pudo agregar al alumno. Reintenta.',
  'admin.addChild.error.not-allowed': 'Tu cuenta no puede agregar alumnos.',
  'admin.addChild.error.unknown': 'No se pudo agregar al alumno. Reintenta.',
  'admin.link.title': 'Crear cuenta de familia',
  'admin.link.empty': 'No hay alumnos sin cuenta con ese dato.',
  'admin.link.student': 'Alumno:',
  'admin.link.submit': 'Crear cuenta',
  'admin.link.submitting': 'Creando cuenta…',
  'admin.link.change-student': 'Elegir otro alumno',
  'admin.link.error.offline': 'Sin internet. Conéctate para crear la cuenta.',
  'admin.link.error.username-taken':
    'Ya existe una familia con ese usuario. Revisa si ya tiene cuenta.',
  'admin.link.error.not-allowed': 'Tu cuenta no puede crear cuentas.',
  'admin.link.error.unknown': 'No se pudo crear la cuenta. Reintenta.',

  // Back arrow on the screens outside the app (logins)
  'outside.back': 'Volver',
  'teachers.groups.all-groups': 'Todos mis grupos',
  'teachers.groups.no-messages-yet': 'Aun no hay mensajes',
  'teachers.groups.no-groups-yet':
    'No estas agregado a ningún grupo. Contacta al administrador',
  'page-title.back': 'Volver atrás',

  'notice.edited': 'Editado',

  today: 'hoy',
  yesterday: 'ayer',
  'action-sheet.cancel': 'Cancelar',
  'notice.edit.title': 'Editar',
  'notice.edit.description': 'Modificar el contenido del aviso',
  'notice.delete.description': 'Quitar este aviso',
  'notice.delete.title': 'Eliminar',
  'composer.placeholder': 'Titulo en la primera linea',
  'composer.send': 'Enviar aviso',
  'composer.sending': 'Enviando el aviso…',
  'composer.offline': 'No se envió. Revise su internet.',
  'notice.delete.confirm-title': '¿Eliminar este aviso?',
  'notice.delete.confirm': 'Sí, eliminar',
  'notice.delete.confirm-description': 'Las familias ya no lo verán',
  'notice.delete.cancel': 'Cancelar',
  'notice.delete.cancel-description': 'Mantener este aviso',
  'notice.delete.error-title': 'No se pudo eliminar',
  'notice.delete.error-offline': 'Sin conexión a internet',
  'notice.delete.error-unknown': 'Intente de nuevo en un momento',
  'notice.delete.error-ok': 'Entendido',
  'notice.edit.cancel': 'Cancelar edición',
  'composer.save': 'Guardar cambios',
  'notice.copy.title': 'Copiar',
  'notice.copy.description': 'Agrega al portapapeles',
  'notice.share.title': 'Compartir',
  'notice.share.description': 'Enviar también a otros grupos',
  'notice.share.choose-title': '¿Con qué grupos?',
  'notice.share.confirm': 'Compartir',
  'notice.share.confirm-in': 'Compartir en',
  'notice.share.group': 'grupo',
  'notice.share.groups': 'grupos',
  'notice.share.error-title': 'No se pudo compartir',

  'teachers.navbar.progress': 'Avance',
  'teachers.navbar.attendance': 'Asistencia',
  'teachers.navbar.notices': 'Avisos',
  'teachers.navbar.finals': 'Finales',
  'teachers.finals.partial': 'Nota del parcial',
  'teachers.finals.hint':
    'Nota hasta hoy. Cuenta las clases dominadas en los quizzes.',
  'teachers.progress.student': 'alumno',
  'teachers.progress.students': 'alumnos',
  'teachers.progress.behind-one': 'clase atrás',
  'teachers.progress.behind-many': 'clases atrás',
  'teachers.progress.ahead-one': 'clase adelante',
  'teachers.progress.ahead-many': 'clases adelante',
  'teachers.progress.up-to-date': 'Al día',
  'teachers.progress.to-fix': 'a corregir',
  'teachers.progress.seen': 'Visto hoy',
  'teachers.progress.unsent-one': 'cambio guardado en el celular',
  'teachers.progress.unsent-many': 'cambios guardados en el celular',
  'teachers.progress.unsent-detail': 'Se enviará al volver el internet',
  'teachers.progress.loading': 'Cargando el grupo',
  'teachers.progress.offline': 'Sin internet. Conéctate para ver el grupo.',
  'teachers.progress.error': 'No se pudo cargar el grupo.',
  'teachers.progress.empty': 'Este grupo todavía no tiene alumnos.',
  'teachers.progress.no-classes':
    'Todavía no hay clases de este grado en la app.',
  'teachers.progress.refresh': 'Actualizar lista',
  'teachers.progress.refreshing': 'Actualizando la lista…',
  'teachers.progress.refresh-done': 'Lista actualizada.',
  'teachers.progress.refresh-offline':
    'Sin internet. Se muestra la lista guardada.',
  'teachers.progress.refresh-error':
    'No se pudo actualizar la lista. Se muestra la guardada.',
  'teachers.review.to-fix': 'Requiere corrección',
  'teachers.review.next': 'Siguiente',
  'teachers.review.page': 'pág.',
  'teachers.review.exercise': 'Ejercicio',
  'teachers.review.how-to':
    'Toca el último inciso que hizo. Otro toque lo marca incorrecto y otro le quita la marca.',
  'teachers.review.mark-fixed': 'Marcar corregido',
  'teachers.review.fixed': 'Corregido',
  'teachers.review.whole-exercise': 'Todo el ejercicio',
  'teachers.review.whole-class': 'Toda la clase',
  'teachers.review.check-book': 'Revisa el cuaderno con el libro.',
  'teachers.review.show-steps': 'Ver paso a paso',
  'teachers.review.hide-steps': 'Ocultar paso a paso',
  'teachers.review.save': 'Guardar',
  'teachers.review.all-done': 'Revisó todas las clases que hay en la app.',
  'teachers.review.not-found': 'No se encontró a este alumno.',
  'teachers.review.mastered': 'Clases dominadas',
  'teachers.review.remove': 'Quitar',
  'teachers.review.remove-confirm':
    '¿Quitar esta clase de las dominadas? Volverá en el siguiente quiz.',
  'teachers.review.removed': 'Clase quitada. Volverá en el siguiente quiz.',
  'teachers.review.remove-offline': 'Sin internet. Conéctate para quitarla.',
  'teachers.review.remove-error': 'No se pudo quitar la clase.',
  'teachers.review.state-unreviewed': 'Sin revisar',
  'teachers.review.state-right': 'Bien',
  'teachers.review.state-wrong': 'Incorrecto',
  'teachers.attendance.title': 'Marca quién faltó hoy',
  'teachers.attendance.today': 'Hoy',
  'teachers.attendance.absent': 'Faltó',
  'teachers.attendance.present': 'Vino',
  'teachers.quiz.title': 'Quiz semanal',
  'teachers.quiz.of': 'de',
  'teachers.quiz.previous': 'Alumno anterior',
  'teachers.quiz.next': 'Alumno siguiente',
  'teachers.quiz.class': 'Clase',
  'teachers.quiz.right': 'Correcta',
  'teachers.quiz.review': 'Por repasar',
  'teachers.quiz.left': 'Clases por calificar:',
  'teachers.quiz.save': 'Guardar',
  'teachers.quiz.next-student': 'Siguiente alumno',
  'teachers.quiz.empty': 'Esta semana no tiene clases para el quiz.',
  'teachers.quiz.done': 'Su quiz de esta semana ya está guardado.',
  'teachers.quiz.saved-offline':
    'guardado en el celular. Se enviará cuando haya conexión.',

  'status-label.mastered': 'Dominada',
  'status-label.reviewed': 'Revisada',
  'status-label.needs-fixing': 'Por corregir',
  'status-label.not-reviewed': 'Por revisar',
  'status-label.pending': 'Pendiente',
  'status-label.future': 'Futura',
  'status-label.current': 'En curso',
  'path-row.class': 'Clase',
  'answer-option.correct': 'correcta',
  'answer-option.wrong': 'incorrecta',
  'exercise-block.tag': 'Ejercicio',
  'exercise-block.to-fix-title': 'Lo que hay que corregir',
  'worked-example.title': 'Ejemplo resuelto',
  'help.title': 'Ayuda con la tarea',
  'help.title-fix': 'Cómo ayudar a',
  'help.fix-title': 'Lo que hay que corregir',
  'help.fix-text': 'Revisen en el cuaderno los incisos marcados.',
  'help.key-idea': 'La idea clave',
  'help.practice-with': 'Practicar con',
  'help.not-found': 'No encontramos esta ayuda.',
  'practice.of': 'de',
  'practice.steps': 'Preguntas de la práctica',
  'practice.review': 'Repaso',
  'practice.next': 'Siguiente',
  'practice.ready': 'ya puede hacer el ejercicio',
  'practice.ready-fix': 'ya puede corregir el ejercicio',
  'practice.reminder-title': 'Recordatorio',
  'practice.reminder': 'Deje que escriba la respuesta en su cuaderno.',
  'practice.back': 'Volver al camino',
  'illustration.now': 'Ahora',
  'illustration.minutes': 'minutos',

  'path-row.here': 'va aquí',
  'lesson-block.unit': 'Unidad',
  'lesson-block.lesson': 'Lección',
  'lesson-block.of': 'de',
  'lesson-block.classes-mastered': 'clases dominadas',
  'lesson-block.coming-soon': 'Próximamente',
  'lesson-block.goal': 'Meta:',
  'lesson-block.completed': 'completada',
  'progress.path-of': 'Camino de',
  'progress.class': 'Clase',
  'progress.of': 'de',
  'progress.course': 'Avance del curso',
  'progress.grade': 'Nota del parcial',
  'progress.grade-hint': 'Sube con cada clase que domina en los quizzes.',
  'progress.loading': 'Cargando el avance',
  'progress.cached': 'Sin internet. Puede haber cambios nuevos.',
  'progress.offline': 'Sin internet. Conéctate para ver el avance.',
  'progress.error': 'No se pudo cargar el avance.',
  'progress.retry': 'Intentar de nuevo',
  'attendance.loading': 'Cargando la asistencia',
  'attendance.offline': 'Sin internet. Conéctate para ver la asistencia.',
  'attendance.error': 'No se pudo cargar la asistencia.',
  'attendance.missed': 'faltó',
  'attendance.day': 'día',
  'attendance.days': 'días',
  'attendance.none': 'no ha faltado a clases.',
  'summary.learning': 'está aprendiendo',
  'summary.now': 'Qué hacer ahora',
  'summary.needs-help': 'necesita apoyo en:',
  'summary.how-to-help': 'Ver cómo ayudar a',
  'summary.see-path': 'Ver camino',
  'task.title': 'Tarea de',
  'task.loading': 'Cargando la tarea',
  'task.learns': 'aprende a:',
  'task.up-to-date': 'está al día. No hay tareas pendientes.',
  'task.offline': 'Sin internet. Conéctate para ver la tarea.',
  'task.error': 'No se pudo cargar la tarea.',
  'task.fix-note': 'El profesor revisará la corrección en clase.',
  'mark-done.button': 'terminó esta tarea',
  'mark-done.saving': 'Guardando…',
  'mark-done.offline': 'Sin internet. Conéctate para guardar la tarea.',
  'mark-done.error': 'No se pudo guardar la tarea. Intenta de nuevo.',
};

/**
 * A key that exists in the catalog. Typing it lets the editor flag a
 * misspelled key before the app runs.
 * @typedef {keyof typeof messages} MessageKey
 */

/**
 * A text from the catalog.
 * @typedef {(typeof messages)[MessageKey]} MessageText
 */

/**
 * Returns the text for a key, so the code never holds user-facing strings.
 * @param {MessageKey} key - Catalog key, e.g. `'button.loading'`.
 * @returns {MessageText} The text to show the user.
 */
export function t(key) {
  return messages[key] ?? 'no-existe';
}
