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
  'progress.loading': 'Cargando el avance',
  'progress.cached': 'Sin internet. Puede haber cambios nuevos.',
  'progress.offline': 'Sin internet. Conéctate para ver el avance.',
  'progress.error': 'No se pudo cargar el avance.',
  'progress.retry': 'Intentar de nuevo',
  'summary.learning': 'está aprendiendo',
  'summary.now': 'Qué hacer ahora',
  'summary.needs-help': 'necesita apoyo en:',
  'summary.how-to-help': 'Ver cómo ayudar a',
  'summary.see-path': 'Ver camino',
  'task.title': 'Tarea de',
  'task.loading': 'Cargando la tarea',
  'task.page': 'Libro, página',
  'task.learns': 'aprende a:',
  'task.up-to-date': 'está al día. No hay tareas pendientes.',
  'task.offline': 'Sin internet. Conéctate para ver la tarea.',
  'task.error': 'No se pudo cargar la tarea.',
  'mark-done.button': 'terminó esta tarea',
  'mark-done.button-fix': 'corrigió la tarea',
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
