# Investigación que guía a Balam

Resumen de la investigación que respalda las decisiones de Balam. Cada sección termina con **"Para Balam"**: qué significa en la práctica.

La idea que une todo: **la memoria de trabajo es pequeña**. Alumnos, familias y programadores solo pueden sostener unas pocas cosas a la vez. **Lo más simple es mejor.**

> Investigación hecha el 2026-11-26 con búsquedas web. Varias fuentes son resúmenes secundarios. Cuando un dato es dudoso o polémico, se indica.

---

## 1. Teoría de la Carga Cognitiva (la base de todo)

- **George Miller (1956):** la memoria a corto plazo retiene "7 ± 2" elementos. Estimaciones más recientes (Cowan; Hermans las cita) dan entre 2 y 6 "chunks" (grupos de información). Lo útil no es el número exacto, sino **agrupar** la información.
- **John Sweller (1988):** creó la teoría al estudiar a alumnos que resolvían problemas de matemáticas.
- **Sweller, van Merriënboer y Paas (1998):** formalizaron tres tipos de carga:
  - **Intrínseca:** la dificultad propia del tema. No se elimina, se dosifica en pasos y en orden.
  - **Extrínseca:** la que agrega una mala presentación. **Es la que hay que eliminar.**
  - **Germana:** el esfuerzo que sí construye aprendizaje.
- Las cargas **se suman**: cada gramo de carga extrínseca le quita espacio a la intrínseca.

**Para Balam:** en cada pantalla, cada línea de código y cada explicación, preguntarse: ¿esto ayuda a la tarea o solo ocupa memoria?

Fuentes: [Wikipedia: Cognitive load](https://www.Wikipedia.org/wiki/Cognitive_load) · [de Jong (2010), U. Twente](https://ris.utwente.nl/ws/files/6597420/Jong10cognitive.pdf) · [Educational Psychology Review (2010)](https://link.springer.com/article/10.1007/s10648-010-9133-8) · [EdTech Books](https://edtechbooks.org/docx/12980)

---

## 2. Aprender matemáticas al propio ritmo

### Ejemplos resueltos y desvanecimiento
- **Sweller y Cooper (1985), álgebra:** estudiar **ejemplos resueltos** enseña más a los principiantes que resolver problemas desde cero. Funciona mejor alternando un ejemplo con un problema parecido.
- **Renkl (desvanecimiento, *fading*):** se empieza con el ejemplo completo y se van quitando pasos hasta que el alumno resuelve solo. El desvanecimiento **adaptativo**, según lo que sabe cada alumno, supera al fijo.
- **Kalyuga, Ayres, Chandler y Sweller (2003), efecto de inversión por experiencia:** lo que ayuda al principiante estorba al experto. A medida que el alumno sabe más, necesita menos guía.

**Para Balam:** ejemplo resuelto → problema parecido → menos ayuda poco a poco. La ayuda debe poder retirarse cuando el alumno ya domina el tema.

Fuentes: [Wikipedia: Worked-example effect](https://en.wikipedia.org/wiki/Worked-example_effect) · [MIT: worked and faded examples](https://openlearning.mit.edu/mit-faculty/research-based-learning-findings/worked-and-faded-examples) · [Renkl, ASU](https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf) · [Manson y Ayres (2019)](https://repository.usp.ac.fj/id/eprint/14334/4/Manson%20Ayres%20%282019%29.pdf)

### Práctica espaciada, intercalada y de recuperación
- **Rohrer y colegas, práctica intercalada (*interleaving*):** ensayo aleatorio con 54 grupos de 7.º grado. Mezclar tipos de problema en vez de agruparlos subió el examen sorpresa de 38 % a 61 % (d = 0.83). Funciona porque el alumno aprende a **elegir la estrategia**, no solo a aplicarla. Casi todos los libros de texto hacen lo contrario.
- **Práctica espaciada:** un metaanálisis en matemáticas encontró un efecto pequeño a mediano (g = 0.28) a favor de repartir la práctica en el tiempo.
- **Práctica de recuperación (Agarwal y colegas):** recordar de memoria, como en un mini examen, fortalece lo aprendido.
- Los alumnos **subestiman** estas técnicas (Hartwig, Rohrer y Dedrick, 2022), así que la app debe aplicarlas por ellos.

**Para Balam:** repasar temas viejos mezclados con los nuevos, en sesiones cortas y repartidas en días.

Fuentes: [IES: interleaved math practice](https://ies.ed.gov/use-work/awards/efficacy-study-interleaved-mathematics-practice) · [Rohrer et al. (2014)](https://link.springer.com/article/10.3758/s13423-014-0588-3) · [Rohrer (2019)](https://Www.Gwern.net/doc/psychology/spaced-repetition/2019-rohrer.pdf) · [Nature Reviews Psychology (2022)](https://www.nature.com/articles/s44159-022-00089-1)

### Aprendizaje para el dominio (*mastery learning*)
- **Bloom (1984), "problema de las 2 sigmas":** las tutorías uno a uno con dominio rindieron 2 desviaciones estándar más. **El dato es polémico:** Slavin (1987) y otros encontraron efectos mucho menores en grupo.
- Un ensayo grande con práctica tipo Khan Academy encontró efectos de 0.12 a 0.22 DE, **que dependían del tiempo real de práctica**. Con menos de 5 minutos no hubo efecto.

**Para Balam:** avanzar solo cuando se domina el tema y hacer que practicar sea fácil y constante. Lo que importa es que el alumno practique, no tener muchas funciones.

Fuentes: [Wikipedia: Bloom's 2 sigma problem](https://en.wikipedia.org/wiki/Bloom%27s_2_sigma_problem) · [Slavin (1987)](https://Www.Gwern.net/doc/psychology/1987-slavin.pdf) · [Nintil: Bloom sigma](https://nintil.com/bloom-sigma/) · [Justin Skycak: historia del mastery learning](https://justinmath.com/a-brief-history-of-mastery-learning/) · [NBER](https://conference.nber.org/conf_papers/f197503.pdf)

### Retroalimentación
- **Hattie y Timperley (2007), *The Power of Feedback*:** la retroalimentación es muy poderosa, pero puede ayudar o perjudicar. Funciona mejor sobre **la tarea y el proceso** ("revisa el signo en el paso 2") y peor sobre **la persona** ("¡qué inteligente!").
- Un metaanálisis de 2020 (435 estudios) encontró d = 0.48, con mucha variación entre estudios.

**Para Balam:** los mensajes de error dicen qué revisar y cómo seguir, sin juzgar a la persona.

Fuentes: [Hattie y Timperley (2007)](https://www.uky.edu/~gmswan3/575/Hattie_Timperly_2007.pdf) · [Wisniewski et al. (2020), Frontiers](https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/full)

### Ansiedad matemática
- **Ashcraft y Krause (2007):** la ansiedad funciona como una **segunda tarea** que consume memoria de trabajo.
- **Beilock y Carr (2005):** bajo presión, como con **tiempo límite**, rinden peor incluso los alumnos con buena memoria de trabajo.
- Afecta más a los problemas de varios pasos que a los datos memorizados.

**Para Balam:** sin cronómetros visibles ni presión de tiempo. Un ambiente tranquilo también reduce la carga.

Fuentes: [Ashcraft y Krause (2007)](https://dx.doi.org/10.3758/BF03194059) · [EdWeek: math anxiety](https://www.edweek.org/education/understanding-math-anxiety/2007/02) · [Mr Barton Maths: anxiety](https://mrbartonmaths.com/research/anxiety.html)

### Principios multimedia de Mayer
De los principios de Richard Mayer, los que reducen la carga extrínseca:
- **Coherencia:** quitar lo que no es esencial (18 de 19 experimentos lo confirman).
- **Señalización:** resaltar lo importante.
- **Redundancia:** no repetir lo mismo en texto y en audio a la vez.
- **Segmentación:** dividir en partes cortas que el alumno avanza a su ritmo. El metaanálisis de [Rey et al. (2019)](https://doi.org/10.1007/S10648-018-9456-4) halló efectos de pequeños a medianos en retención y transferencia, y menos carga cognitiva, a cambio de más tiempo. En retención ayudó más a quienes ya sabían algo del tema, así que no garantiza más a los principiantes. En Balam: el ejemplo resuelto muestra un paso por toque y los anteriores quedan a la vista (información pasajera).

**Para Balam:** nada de decoración que distraiga. Una idea por pantalla. El alumno controla cuándo avanza.

Fuentes: [Mayer, principios (UNH)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) · [Mayer (2020)](https://ugc.futurelearn.com/uploads/files/7d/d6/7dd6188d-c343-4311-b064-ac98d2c95abc/Multimedia_Principles._R._E._Mayer__2020.pdf)

### Pantallas con baja carga cognitiva: lo que dice la evidencia

- **Señalización** (Richter, Scheiter y Eitel, 2016; Schneider et al., 2018; Alpizar et al., 2020): marcar a qué parte de la ecuación se refiere el texto ayuda a aprender. Tres metaanálisis encuentran un efecto positivo pequeño a mediano. El efecto más estable: **la señal une el texto con su lugar en la imagen o la expresión**. Si el texto dice "el 5" y el 5 no está marcado, el alumno gasta memoria en buscarlo.
- **Contigüidad y atención dividida** (Ginns, 2006: 50 estudios, d ≈ 0.85): la explicación va **pegada** a lo que explica, no en otra parte de la pantalla ni en otra pantalla. El efecto es más fuerte cuando el material es complejo, como una ecuación con varios pasos.
- **Color con significado fijo** (Ozcelik; Keller): el color ayuda cuando une el texto con la parte correspondiente y significa siempre lo mismo. En matemáticas los resultados son mixtos (preprint de 2024), y un estudio de 2022 ("When color coding backfires") encontró que, en material simple, el color puede estorbar. Pocos colores y siempre con el mismo significado.
- **Inversión por pericia** (Kalyuga, 2007): la ayuda que sirve al novato estorba al que ya sabe. Las señales y las explicaciones se **retiran poco a poco**, igual que los ejemplos resueltos (Renkl).
- **Etiquetas de submeta** (Catrambone, 1998; Margulieux y Catrambone, 2016): en un ejemplo resuelto, una etiqueta corta que diga **para qué** sirve cada paso ("quitar el número suelto") mejora la solución de problemas nuevos. Funciona mejor cuando la etiqueta está en el texto y también en el ejemplo.
- **Información pasajera** (Leahy y Sweller, 2011): lo que desaparece, como la voz o una animación, carga la memoria. El texto escrito se queda en pantalla, y la voz solo lo acompaña.

**Para Balam:** la lista de revisión de cada pantalla está en el [ADR 0130](decisions/0130-screen-checklist-low-cognitive-load.md).

Fuentes: [Richter, Scheiter y Eitel (2016)](https://www.bohrium.com/paper-details/signaling-text-picture-relations-in-multimedia-learning-a-comprehensive-meta-analysis/814569585163370497-11949) · [Señalización según la carga extrínseca (2020)](https://link.springer.com/article/10.1007/s10339-020-01002-5) · [Resumen de metaanálisis de señalización](https://www.qic-wd.org/sites/default/files/Umbrella%20Summary%20-%20Signaling%20in%20Training%20111021.pdf) · [Atención dividida (Wikipedia)](https://en.wikipedia.org/wiki/Split_attention_effect) · [Contigüidad (Frontiers, 2019)](https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2019.00086/pdf) · [Kalyuga (2007)](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf) · [Color y carga cognitiva (Frontiers, 2021)](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.773328/pdf) · [Color en matemáticas (arXiv, 2024)](https://pdf.arxiv.org/pdf/2411.14605) · [Etiquetas de submeta (GSU)](https://scholarworks.gsu.edu/items/80aa2cc7-cce3-4d9f-8b7c-c6e21bd3cb58) · [Información pasajera (Cambridge)](https://resolve-he.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/transient-information-principle-in-multimedia-learning/670D96C3B9520320CE558AA855A49EE9)


### Ecuaciones con x en los dos lados (ejercicio 1.10)

- **El salto es real** (Filloy y Rojano, 1989; Kieran): con x solo de un lado, el alumno puede resolver con aritmética ("deshacer la cuenta"). Con x en los dos lados necesita operar con la incógnita misma. Es un "corte didáctico": por eso se trabaja un solo paso nuevo (pasar un **término con x**) sobre la estructura que ya conoce del 1.9.
- **Errores frecuentes** (De Moreno y De Castellano, 1997; Pérez et al., 2019; Sleeman, 1984):
  1. No cambiar el signo al pasar el término (`6x − 2x = 8`, en vez de `6x + 2x = 8`).
  2. Cambiar el signo de un término en un lado sin hacer lo mismo en el otro.
  3. Pasar el término equivocado (el número suelto en vez del término con x).
  4. Juntar mal las x (`8x²`) o con la operación equivocada.
  5. Perder el signo menos con un coeficiente negativo (`−5x = 5`, dar `x = 1`).
- **El signo menos es el error que más dura** (Booth y Koedinger, 2008): los alumnos con ideas erradas sobre el signo menos y el signo igual resuelven menos ecuaciones y aprenden más despacio. Por eso la práctica mezcla coeficientes positivos y negativos, y el signo que cambia se marca en azul.
- **Comparar dos métodos para el mismo problema** (Rittle-Johnson y Star, 2007, 2009): mejora la flexibilidad y la destreza con los procedimientos. El ejemplo del cuaderno muestra el caso 1 y el caso 2 lado a lado, con el mismo término marcado.
- **Ejemplos con error señalado** (Booth, Lange, Koedinger y Newton, 2013): combinar ejemplos correctos e incorrectos ayuda sobre todo a quien sabe poco, siempre que el error esté marcado como error. Las opciones equivocadas de la práctica son estos errores reales.
- **Regla de la clase** (Guía del Docente, 7.º, pág. 93): a un lado las x, al otro los números. La pista del primer paso lo dice así, y marca en la ecuación el término con x que hay que pasar (ADR 0130, regla 2).

**Para Balam:** [ADR 0131](decisions/0131-x-on-both-sides-practice.md).

### Ecuaciones con x y números en los dos lados (ejercicio 1.11)

- **Lo nuevo es pasar dos términos a la vez** (`5x − 4 = 3x + 6` → `5x − 3x = 6 + 4`). Lo difícil no es cada paso, sino cuántas cosas hay que tener en la mente al mismo tiempo (interactividad de elementos; Sweller; Ngu, Chung y Yeung, 2015). En el 1.10 eran unas 4 y en el 1.11 son unas 6.
- **El método de la clase ayuda:** en ecuaciones con mucha interactividad, transponer carga menos que la balanza, porque se trabaja un lado a la vez (Ngu et al.). Los ejemplos resueltos rinden más que resolver sin guía mientras la carga es alta (Sweller y Cooper, 1985, con álgebra).
- **Errores frecuentes** (Moreno y Castellanos, 1997; Sánchez, 2014):
  1. Mover solo uno de los dos términos (`5x − 3x − 4 = 6`).
  2. Cambiar el signo de un término y no el del otro (`5x − 3x = 6 − 4`).
  3. Cambiar el signo de un término que no se movió.
  4. Juntar términos que no son semejantes (`5x − 4` → `x`).
  5. Separar el menos de su número (`−2x` leído como `2x`; Herscovics y Linchevski).
  6. Al dividir, perder el menos o pasar a restar el número que multiplicaba (`x = 15 − 5`).
  7. Confundir transponer con "hacer lo mismo en los dos lados", o creer que el orden de los pasos no importa.
- **"Cambia de lado, cambia de signo" sin explicación** provoca los errores 2 y 3. El modelo de la balanza le da sentido (Vlassis, 2002). La retroalimentación puede dar la razón en una línea ("sumamos 4 a los dos lados"), sin cambiar el método de la clase.
- **Mover los términos con la mano** (Graspable Math, From Here to There; Ottmar et al.): mejora la comprensión de la ecuación (efecto pequeño, +0.14 en un ensayo con 1,119 alumnos de 7.º; la autora también es fundadora de la app). En esas apps el signo cambia solo, y justo ese cambio es lo que hay que practicar.

**Para Balam:** [ADR 0132](decisions/0132-tap-to-move-terms.md): tocar el término y elegir el signo con el que llega.

Fuentes: [Sweller y Cooper (1985)](https://doi.org/10.1207/s1532690xci0201_3) · [Ngu et al.: interactividad en ecuaciones](https://link.springer.com/10.1007/s10648-016-9397-8) · [Moreno y Castellanos (1997)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1143257/30_Moreno1997Secuencia_RevEMA.pdf) · [Sánchez (2014)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1233239/Extenso_JNEM_2014.pdf) · [Vlassis (2002)](https://link.springer.com/article/10.1023/A:1020229023965) · [Crítica a la regla (RSC)](https://edu.rsc.org/maths/a-better-approach-to-algebra/4011537.article) · [From Here to There (IES)](https://ies.ed.gov/use-work/awards/efficacy-here-there-dynamic-technology-improving-algebraic-understanding) · [Evidence for ESSA](https://www.evidenceforessa.org/?p=2055)

Fuentes: [Booth y Koedinger (2008)](https://pact.cs.cmu.edu/pubs/BoothKoedingerCogSci2008.pdf) · [Errores con el signo menos](https://core.ac.uk/download/77937877.pdf) · [Rittle-Johnson y Star: comparar métodos](https://www.gse.harvard.edu/ideas/usable-knowledge/08/12/developing-flexibility-math-problem-solving) · [Comparación (capítulo, 2017)](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/3147/2020/01/RittleJohnson_Star_Durkin_2017_ComparisonChapter.pdf) · [Causas de errores en ecuaciones lineales (PNA, 2019)](https://revistaseug.ugr.es/index.php/pna/article/view/v13i2.7613) · [Kieran y Filloy: el álgebra escolar](https://ensciencias.uab.cat/article/download/v7-n3-kieran-filloy/2883/22000) · [Letras en los dos lados (estudio sudafricano)](https://core.ac.uk/download/4278269.pdf)

### El procedimiento completo y el número negativo pegado a la x (ejercicio 1.12)

- **Lo nuevo es pequeño, pero difícil** (Guía del Docente, 7.º, pág. 94, Ejemplo 1.14): al juntar las x, el número pegado a la x puede quedar negativo (`7x − 9x = 23 + 3` → `−2x = 26`) y hay que **dividir entre un negativo**. En el 1.12 pasa en los incisos b y c. Lo demás (pasar dos términos, juntar) ya se practicó en el 1.11.
- **Errores frecuentes al dividir entre un negativo:**
  1. Perder el menos: `−2x = 26` → `x = 13` (Booth y Koedinger, 2008; los errores de signo duran hasta la universidad: Cangelosi et al., 2013).
  2. Sumar o restar en vez de dividir: con `−3x = 12`, sumar 3 en los dos lados. Escribir el número entre paréntesis, `(−3)x`, deja ver que es una multiplicación (Fagan, U. Delaware).
  3. Dividir al revés: `x = −2 ÷ 26`.
  4. Creer que un número negativo pegado a la x da siempre una solución negativa: con `−3x = −15` esperan `x = −5` (Barton, *Probing Questions*). Por eso la práctica mezcla soluciones positivas y negativas.
- **El orden de los términos cambia** (Guía, incisos e y f): `4x + 8 = 20 + 2x` trae el término con x al final de la derecha. La práctica también varía el orden, para que el alumno busque "el término con x" y no "el último".
- **Retirar la ayuda paso a paso** (Atkinson, Renkl y Merrill, 2003; van Merriënboer, 1990): del ejemplo resuelto se pasa a problemas donde se quitan pasos resueltos, empezando por el último. Funciona mejor si cada paso que se deja trae una pregunta que pida pensar. El 1.12 es el último ejercicio de la serie: el paso que ya dominan (pasar) se pregunta con menos ayuda, y el paso nuevo (dividir) lleva la explicación.
- **Etiquetas de submeta** (Catrambone, 1998): la guía da el procedimiento en tres pasos (pasar, juntar, dividir). Esos tres nombres cortos van como etiquetas en el ejemplo del cuaderno.
- **Pasar las x al lado donde el número pegado a la x es mayor** evita el negativo y da más flexibilidad (Rittle-Johnson y Star, 2007), pero es una segunda regla en el mismo ejercicio. Se mantiene la regla de la clase: las x a la izquierda.

**Para Balam:** [ADR 0133](decisions/0133-divide-by-negative-coefficient.md).

Fuentes: [Fagan, U. Delaware](https://www1.udel.edu/artsci/DTI/units/2014/02/Units/14.02.03.pdf) · [Errores de signo persistentes (CORE)](https://core.ac.uk/download/77937877.pdf) · [Barton: Probing Questions](https://mrbartonmaths.com/solving-linear-equations-probing-questions/) · [Renkl y Atkinson: retirar pasos](https://faculty.engineering.asu.edu/mre/wp-content/uploads/sites/31/2020/02/Exp_Rev_LI06.pdf) · [Rittle-Johnson y Star](https://www.gse.harvard.edu/ideas/usable-knowledge/08/12/developing-flexibility-math-problem-solving)

### Ecuaciones con paréntesis (ejercicio 1.13)

- **Lo nuevo es un solo paso al inicio** (Guía del Docente, 7.º, pág. 94, Ejemplo 1.15): quitar el paréntesis con la propiedad distributiva (`3(x − 2)` → `3x − 6`). Lo demás (pasar, juntar, dividir) ya se practicó del 1.10 al 1.12. En el inciso c el paréntesis está a la derecha. (Errata de la guía: la solución del inciso c aparece como "b) x = 5".)
- **El error viene de la memoria de trabajo, no de la regla** (Ayres, 2001, *Contemporary Educational Psychology*, 26): con alumnos de 8.º y 9.º, los errores de signo se concentraron en la **segunda** multiplicación del paréntesis, no en la primera. En voz alta, los alumnos sabían la regla; la memoria de trabajo se saturaba en ese punto (lo confirmó con una tarea doble).
- **Primero cada multiplicación por separado, luego juntas** (Ayres, 2006, *Applied Cognitive Psychology*, 20): practicar cada multiplicación aislada (`3·x`, luego `3·(−2)`) bajó la carga para todos, pero solo mejoró el aprendizaje de quienes sabían poco. A quienes ya sabían les fue mejor con la tarea completa (efecto de inversión por pericia, Kalyuga). Conviene empezar separado y retirar esa ayuda.
- **Errores frecuentes** (Ayres, 2001; Pérez, Diego, Polo y González, 2019, *PNA*; Veiga, 2014):
  1. Multiplicar solo el primer término: `3(5x − 4)` → `15x − 4`. Es el más común.
  2. Perder el signo del segundo término: `3(x − 2)` → `3x + 6`.
  3. Sumar en vez de multiplicar: `3(5x − 4)` → `8x − 4`.
  4. Usar "lo de afuera multiplica a todo" donde no hay paréntesis (sobregeneralizar la regla).
  5. Los errores del 1.10 al 1.12 (al pasar y al dividir) vuelven, porque ahora hay más pasos.
- **Por qué multiplica a los dos términos:** `3(x − 2)` son tres veces `(x − 2)`: `(x − 2) + (x − 2) + (x − 2) = 3x − 6`. Esta razón en una línea ataca el error 1 sin agregar otro método.
- **Comparar métodos** (Rittle-Johnson y Star, 2007, *Journal of Educational Psychology*, 99): en `3(x + 1) = 15` también sirve dividir primero entre 3. Pero en el 1.13 el otro lado no siempre se divide exacto (inciso b: `−x + 6`), así que se mantiene una sola regla: primero quitar el paréntesis.
- **Lo que llega después:** el número negativo afuera (`−5(x − 5)`) y los paréntesis en los dos lados son del Ejemplo 1.16 y el ejercicio 1.14.

**Para Balam:** [ADR 0134](decisions/0134-equations-with-parentheses.md).

Fuentes del 1.13: [Ayres (2001)](https://doi.org/10.1006/ceps.2000.1051) · [Ayres, MERGA (2000)](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2000%20Annual%20Conference%20Proceedings/RP_Ayres_2000.pdf) · [Ayres (2006)](https://doi.org/10.1002/acp.1245) · [Rittle-Johnson y Star (2007)](https://dash.harvard.edu/server/api/core/bitstreams/7312037c-9058-6bd4-e053-0100007fdf3b/content) · [Pérez et al. (2019), PNA](https://revistaseug.ugr.es/index.php/pna/article/view/v13i2.7613) · [Veiga (2014)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1168422/Veiga2014La.pdf) · [La distributiva como "multiplica todo" (NSF)](https://par.nsf.gov/servlets/purl/10481786)

### Paréntesis en los dos lados y número negativo afuera (ejercicio 1.14)

- **Lo nuevo son tres cosas a la vez** (Guía del Docente, 7.º, pág. 95, Ejemplo 1.16: `4(x − 2) + 1 = −5(x − 5) − 5`):
  1. Paréntesis en los dos lados.
  2. Un número negativo afuera: su signo también multiplica (`−5(x − 5)` → `−5x + 25`).
  3. Un paso nuevo antes de pasar: **juntar los números de cada lado** (`4x − 8 + 1` → `4x − 7`). La guía lo dice así: "Antes de hacer transposición, reduzca a cada lado términos semejantes."
- **Los incisos no traen lo mismo:**
  - a) `5(3x − 2) = 2(x + 3) − 3` → `x = 1`: dos paréntesis con el número de afuera positivo, y un número suelto afuera (`− 3`).
  - b) `5 − 4(3x + 1) = 1 + 4(2x + 20)` → `x = −4`: el número negativo está escondido como resta (`5 − 4(…)`), el término con x queda segundo (`1 − 12x`), y al final se divide entre un negativo (`−20x = 80`), como en el 1.12.
- **Es la ecuación más larga hasta ahora.** El inciso b tiene unos siete pasos y muchos signos, así que la interactividad de elementos es la más alta de la serie. Cuando es tan alta, conviene presentar primero los elementos **por separado** y después juntos (Pollock, Chandler y Sweller, 2002, *Learning and Instruction*, 12). Es lo mismo que Ayres (2006) encontró con los paréntesis, y que en el 1.13 ya funcionó: cada multiplicación sola y después el paréntesis completo.
- **Errores frecuentes:**
  1. Multiplicar el negativo solo por el primer término: `−4(3x + 1)` → `−12x + 4`. Ayres (1995, 2001) vio que los errores de signo se juntan en la **segunda** multiplicación y en el **segundo** paréntesis, y que a veces el negativo se aplica a un paréntesis y no al siguiente. Anderson (tesis, Memorial University) lo registra como "distribuir parcialmente un negativo".
  2. Separar el menos de su número: leer `5 − 4(3x + 1)` como `5 + 4(…)`, o multiplicar por `4` y poner el menos donde caiga. Herscovics y Linchevski (1991) lo llaman *separar el signo del término*. Vlassis (2004) explica que el menos cumple varios papeles: el de restar y el de número negativo, y aquí son el mismo signo. En Balam la regla ya es que el menos va con su número: `(−4) × 1 = −4`.
  3. Restar antes de multiplicar: `5 − 4(3x + 1)` → `1(3x + 1)`. Es la lectura de izquierda a derecha; Linchevski y Livneh (1999) la encontraron también con solo números, y un estudio con alumnos de 9.º reporta que suman y restan antes de multiplicar, sobre todo cuando hay paréntesis.
  4. Multiplicar también el número de afuera del paréntesis: `2(x + 3) − 3` → `2x + 6 − 6`. Es la sobregeneralización de "lo de afuera multiplica a todo" (error 4 del 1.13; estudio con alumnos de 8.º, ERIC EJ1294052).
  5. Juntar mal en cada lado: `−8 + 1` como `−9`, o juntar un número con una x (`4x − 7` → `−3x`).
  6. Los errores del 1.10 al 1.13 vuelven (pasar sin cambiar el signo, perder el menos al dividir), porque hay más pasos.
- **Juntar antes de pasar no es la única forma correcta**, pero es la de la guía y deja menos términos que mover. Comparar órdenes ayuda a la flexibilidad (Rittle-Johnson y Star, 2007), pero sería una segunda regla en el ejercicio más cargado. Se mantiene una sola: quitar paréntesis, juntar en cada lado, pasar, juntar, dividir.
- **Por qué el negativo cambia los dos signos:** `−2(…)` ya se explicó en la clase de expresiones (g7-c047) como "haz dos copias y pon el espejo". Usar la misma imagen evita un modelo nuevo: `−4(3x + 1)` son cuatro copias de `(3x + 1)` en el espejo, `−12x − 4`.
- **Retirar la ayuda** (inversión por pericia, Kalyuga): el paréntesis con número positivo ya se practicó en el 1.13 y puede ir completo. Solo lo nuevo (el negativo afuera y juntar en cada lado) va por separado al principio.

**Para Balam:** [ADR 0136](decisions/0136-parentheses-on-both-sides.md).

Fuentes del 1.14: [Pollock, Chandler y Sweller (2002)](https://ro.uow.edu.au/edupapers/145) · [Ayres, MERGA (1995)](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/1995%20Annual%20Conference%20Proceedings/RP_Ayres_1995.pdf) · [Ayres (2001), resumen](https://www.bohrium.com/paper-details/systematic-mathematical-errors-and-cognitive-load/812456787692224514-6126) · [Anderson: errores al simplificar polinomios](https://research.library.mun.ca/7640/3/Anderson_AnnGladys.pdf) · [Herscovics y Linchevski, citado en Vlassis (PME)](https://orbilu.uni.lu/bitstream/10993/12890/1/Vlassis_RR041.pdf) · [Vlassis (2004)](https://moodle2.units.it/pluginfile.php/556774/mod_resource/content/2/Making%20sense%20of%20negative%20sign.pdf) · [Linchevski y Livneh (1999)](https://doi.org/10.1023/A:1003606308064) · [Errores de alumnos de 8.º (ERIC)](https://files.eric.ed.gov/fulltext/EJ1294052.pdf) · [Errores con paréntesis, 9.º grado (2024)](https://www.tandfonline.com/doi/full/10.1080/18117295.2024.2334989) · [Rittle-Johnson y Star (2007)](https://dash.harvard.edu/server/api/core/bitstreams/7312037c-9058-6bd4-e053-0100007fdf3b/content)

### Ecuaciones con decimales (ejercicio 1.15)

- **Lo nuevo es un solo paso al inicio** (Guía del Docente, 7.º, pág. 96, Ejemplo 1.17: `x + 0.6 = 0.2x + 3`): multiplicar los dos lados por 10 para que no queden decimales. La guía lo escribe con paréntesis, `(x + 0.6) × 10 = (0.2x + 3) × 10`, y luego aplica la distributiva del 1.13. Después siguen pasar, juntar y dividir, como en el 1.12.
- **Los incisos** (solo décimas, se multiplica por 10; las centésimas son del 1.16):
  - a) `0.4x − 0.2 = 0.6` → `x = 2`: un solo término con x.
  - b) `0.3x + 1.8 = 0.2x + 2.2` → `x = 4`: x en los dos lados, todo con decimales.
  - c) `0.9x + 2 = x + 1.7` → `x = 3`: hay términos **sin decimales** (`2` y `x`) que también se multiplican (`20` y `10x`), y al final queda `−x = −3`, dividir entre un negativo como en el 1.12.
- **Por qué multiplicar por 10:** los decimales hacen que el alumno no reconozca una ecuación que ya sabe resolver. Holmlund (2023, tesis, Chalmers/Gotemburgo; 110 alumnos con calculadora) encontró que `42 = 3x` lo resolvían dividiendo, pero ante `0.12 = 0.4x` los mismos alumnos dudaban ("no estoy seguro") o respondían `x = 3`, porque leían los decimales como si fueran enteros (sesgo del número natural). Filloy y Rojano (1989) lo llaman *pérdida temporal de habilidades previas*. Pasar a enteros devuelve la ecuación conocida: baja la carga intrínseca en vez de enseñar otro procedimiento.
- **Errores frecuentes:**
  1. Multiplicar por 10 solo los términos con decimales y olvidar los enteros y la x sola: `0.9x + 2 = x + 1.7` → `9x + 2 = x + 17`. Es el error más citado al quitar decimales o denominadores (Prank et al., T-algebra, Universidad de Tartu: en papel "olvidan multiplicar el número que no es fracción"; textos de álgebra de OpenStax y LibreTexts). El inciso c está hecho para que aparezca.
  2. Multiplicar solo un lado de la ecuación.
  3. "Agregar un cero": `0.4 × 10 = 0.40`. Viene de la regla de los enteros (`3 × 10 = 30`) llevada a los decimales; la explicación correcta es que **las cifras se mueven un lugar** (el punto se corre a la derecha), no que se agrega un cero (Steinle y Stacey; estudio de Notre Dame sobre "pseudo-procedimientos").
  4. Olvidar que la x sola tiene un 1 escondido: `x × 10` → `x` o `x10`. Es el mismo "1 escondido" del ADR 0114.
  5. Los errores del 1.10 al 1.13 vuelven (pasar sin cambiar el signo, perder el menos al dividir `−x = −3`).
- **Una sola regla** (Rittle-Johnson y Star, 2007): la guía muestra "otra manera" resolviendo con decimales (`0.8x = 2.4`), pero dividir entre un decimal es justo lo que falla (Holmlund). Se mantiene una regla: primero multiplicar por 10.
- **Reutilizar lo que ya saben:** escribir el 10 como un paréntesis, `10(x + 0.6)` (la guía pone `(x + 0.6) × 10`), conecta con el 1.13 ("lo de afuera multiplica a todos los términos") y ataca el error 1 sin una regla nueva. La razón de que se pueda hacer es la misma propiedad de la igualdad: lo mismo a los dos lados.
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002): primero multiplicar por 10 un término a la vez (con decimal, entero y x sola), después la ecuación completa, y al final resolverla toda.

**Para Balam:** [ADR 0137](decisions/0137-equations-with-decimals.md).

Fuentes del 1.15: [Holmlund (2023), tesis](https://research.chalmers.se/publication/535594/file/535594_Fulltext.pdf) · [Holmlund (2024), *Mathematical Thinking and Learning*](https://www.tandfonline.com/doi/full/10.1080/10986065.2024.2314067) · [Prank et al.: errores en papel y en T-algebra](https://www.researchgate.net/publication/228408659_Comparison_of_student_errors_made_during_linear_equation_solving_on_paper_and_in_interactive_learning_environment) · [OpenStax: ecuaciones con decimales](https://openstax.org/books/elementary-algebra/pages/2-5-solve-equations-with-fractions-or-decimals) · [Steinle y Stacey: errores con decimales](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/miscon.htm) · [Pseudo-procedimientos al multiplicar por 10](https://researchonline.nd.edu.au/edu_article/247) · [Pérez et al. (2019), PNA](https://revistaseug.ugr.es/index.php/pna/article/view/v13i2.7613)

### Ecuaciones con centésimas (ejercicio 1.16)

- **El procedimiento es el del 1.15; lo nuevo es una decisión** (Guía del Docente, 7.º, pág. 96, Ejemplo 1.18: `−0.2x + 0.15 = −0.25x` → `x = −3`): antes de multiplicar hay que **elegir entre 10 y 100**, mirando el término con más cifras decimales. La guía lo pregunta así: "¿Por qué número se debe multiplicar a ambos lados de la ecuación?".
- **Los incisos:**
  - a) `4x + 5 = 2 + 3.25x` → `400x + 500 = 200 + 325x` → `75x = −300` → `x = −4`. Tres de los cuatro términos **no tienen decimales** y también se multiplican: es la trampa del error 1 del 1.15, ahora más fuerte.
  - b) `2 + 1.25x = 10 − 2.75x` → `200 + 125x = 1000 − 275x` → `400x = 800` → `x = 2`.
  - En el ejemplo se **mezclan décimas y centésimas**: `−0.2x × 100 = −20x`. El número con una sola cifra decimal también salta dos lugares.
- **Errores frecuentes (nuevos):**
  1. **Elegir 10 por costumbre** (lo que se practicó en el 1.15) o por el primer término que se ve: `0.15 × 10 = 1.5` y quedan decimales. Los textos de álgebra lo señalan como error típico al quitar denominadores: "queda una fracción sin quitar" (OpenStax, Lumen).
  2. **La décima con ×100 se mueve un solo lugar:** `0.2 × 100 = 2` en vez de `20`. Es la regla de "agregar ceros" mal llevada a los decimales (Oak National Academy; Western Sydney MESH): no hay cifra que mover y el alumno no sabe que falta un cero. Escribir `0.2 = 0.20` (20 centésimas) lo resuelve y además ataca el error "más largo es mayor" (Steinle y Stacey: cerca del 40 % en 5.º grado, 5 % en 10.º; aquí `0.25` y `0.2`).
  3. **Los enteros con ×100:** `5 × 100 = 50` (un cero de menos) o `5` (olvidado, error 1 del 1.15).
  4. **Números grandes:** después de ×100 aparecen `400x − 325x` y `−300 ÷ 75`. Los problemas con números grandes y con "llevar" tienen más errores porque ocupan la memoria de trabajo (efecto del tamaño del problema; Anderson, Reder y Lebiere, 1996). En ese estudio, un error de signo **ajeno a las fracciones** subía cuando la ecuación tenía fracciones: la carga de un elemento irrelevante dispara errores en otro.
  5. Vuelven los errores del 1.12 al 1.15: el menos al pasar, dividir entre negativo, resultados negativos (`x = −4`, `x = −3`).
- **Elegir es lo que se aprende** (Rohrer, práctica intercalada; ver la sección 2): si todas las ecuaciones piden ×100, el alumno no decide nada. Mezclar ecuaciones de décimas (×10) y de centésimas (×100) hace que la pregunta "¿por cuánto multiplico?" sea real.
- **Una sola regla, ampliada** (Rittle-Johnson y Star, 2007): no se enseña un procedimiento nuevo. La regla del 1.15 cambia solo en el número: "cuenta las cifras después del punto en el término que tenga más; una cifra → 10, dos cifras → 100". La guía generaliza a 10, 100, 1000; Balam no usa milésimas (YAGNI).
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002): primero la elección del número, después un término a la vez (centésima, décima con ×100, entero con ×100), y al final la ecuación completa.

**Para Balam:** [ADR 0138](decisions/0138-equations-with-hundredths.md).

Fuentes del 1.16: [OpenStax: ecuaciones con decimales](https://openstax.org/books/elementary-algebra/pages/2-5-solve-equations-with-fractions-or-decimals) · [Lumen: quitar fracciones](https://courses.lumenlearning.com/mathforliberalartscorequisite/chapter/solving-equations-by-clearing-fractions/) · [Steinle y Stacey: errores con decimales](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/miscon.htm) · [Steinle y Stacey: frecuencia por grado](https://extranet.education.unimelb.edu.au/SME/TNMY/Decimals/Decimals/tests/incidenc.htm) · [Oak National Academy: multiplicar por 100](https://www.thenational.academy/teachers/programmes/maths-primary-ks2/units/understand-what-happens-when-a-number-is-multiplied-or-divided-by-10-and-100/lessons/explain-the-use-of-placeholders-when-multiplying-whole-numbers-by-100) · [Western Sydney MESH: multiplicar decimales](https://www.westernsydney.edu.au/mesh/mesh/support_and_resources/number_sense/rational_numbers/decimals/more_on_multiplying_decimals) · [Anderson, Reder y Lebiere (1996): memoria de trabajo y errores en álgebra](https://www.cmu.edu/dietrich/psychology/memorylab/publications/96_jra_lmr_cl.pdf) · [Ayres (2000), MERGA](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/2000%20Annual%20Conference%20Proceedings/RP_Ayres_2000.pdf)

### Ecuaciones con fracciones de igual denominador (ejercicio 1.17)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 97, Ejemplo 1.19: `⅔x = ⅓x − 1` → `x = −3`): los mismos pasos del 1.12 (pasar, juntar, dividir), pero con fracciones. **No quita denominadores**; eso es el 1.18 (m.c.m.), donde la guía pide comparar los dos caminos.
- **Los incisos:**
  - a) `³⁄₇x = ²⁄₇x + 2` → `¹⁄₇x = 2` → `x = 14`.
  - b) `¹⁄₉x − ¹⁄₅ = ⅘` → `¹⁄₉x = ⅘ + ¹⁄₅ = ⁵⁄₅ = 1` → `x = 9`. Los denominadores (9 y 5) son distintos, pero **nunca se operan entre sí**: los quintos se juntan con quintos.
- **Por qué seguir a la guía y no "primero multiplicar" como en el 1.15:**
  - Casi nada es nuevo. Los pasos y sus nombres son los del 1.12 (ADR 0135); juntar `⅔x − ⅓x` es juntar términos semejantes con "tercios" como unidad (2 tercios − 1 tercio = 1 tercio, como 2x − x = x); y `⅓x = −1` es dividir entre una fracción, ya practicado en el 2.9 (ADR 0121). Pocos elementos nuevos = baja carga intrínseca (Sweller).
  - En el inciso b, multiplicar primero exige el m.c.m. de 9 y 5 = 45 (`5x − 9 = 36`): números grandes, que suben los errores en otros pasos (Anderson, Reder y Lebiere, 1996), y un concepto del 1.18 antes de tiempo.
  - Comparar dos métodos ayuda **cuando el alumno ya domina uno** (Rittle-Johnson, Star y Durkin, 2009); para quien empieza conviene uno solo. La guía hace eso: un camino en el 1.17 y la comparación en el 1.18.
- **Las fracciones son la puerta del álgebra:** saber ubicar fracciones en la recta numérica predice el rendimiento en álgebra; los enteros no (Booth y Newton, 2012; DeWolf et al., 2015). Los errores de fracciones reaparecen dentro de las ecuaciones.
- **Errores frecuentes:**
  1. **Sumar o restar también los denominadores:** `⅔ − ⅓ = ¹⁄₀` o `⅘ + ¹⁄₅ = ⁵⁄₁₀`. Viene de tratar arriba y abajo como dos enteros sueltos (Siegler, Thompson y Schneider, 2011). Es menos frecuente con denominadores iguales, pero aparece. Decir "tercios" como unidad ("2 tercios menos 1 tercio") lo previene.
  2. **Dividir entre el denominador en vez de multiplicar:** `⅓x = −1` → `x = −⅓`. Es el error más citado con coeficiente fraccionario (Oak National Academy; Lumen). Comprobar sustituyendo lo descubre: `⅓ × (−⅓) ≠ −1`.
  3. **No simplificar `⁵⁄₅`** a `1`, o no ver que `¹⁄₉x = 1` da `x = 9`.
  4. **El 1 escondido arriba:** `x/3` y `⅓x` son lo mismo; el alumno debe leer `¹⁄₉x` como "un noveno de x" (ADR 0102, 0114).
  5. Vuelven los errores del 1.10 al 1.12: el signo al pasar (`−¹⁄₅` pasa como `+¹⁄₅`) y el resultado negativo (`x = −3`).
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002): primero juntar fracciones de igual denominador solas, después despejar `¹⁄ₙx = número` solo, y al final la ecuación completa.

**Para Balam:** [ADR 0139](decisions/0139-equations-with-like-fractions.md).

Fuentes del 1.17: [Rittle-Johnson, Star y Durkin (2009)](https://dash.harvard.edu/entities/publication/73120378-9609-6bd4-e053-0100007fdf3b) · [Rittle-Johnson, Star y Durkin (2020): comparar y explicar](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/3147/2021/01/Rittle-JohnsonStarDurkin2020_Current-Directions_CompareandExplain_Revision2.pdf) · [DeWolf et al. (2015): fracciones y álgebra](https://reasoning.psych.ucla.edu/KH%20pdfs/DeWolf_et_al_jecp_2015.pdf) · [Fracciones → álgebra (Temple)](https://sites.temple.edu/stemlearning/?p=57) · [Errores al sumar fracciones (NFER)](https://www.nfer.ac.uk/assessment-hub/what-are-the-common-mistakes-when-adding-fractions/) · [Siegler y Lortie-Forgues (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5018237) · [Oak National Academy: ecuaciones con fracciones](https://www.thenational.academy/teachers/programmes/maths-secondary-ks4-higher/units/algebraic-fractions/lessons/checking-and-securing-understanding-of-solving-with-simple-algebraic-fractions) · [Lumen: coeficientes fraccionarios](https://courses.lumenlearning.com/wm-developmentalemporium/chapter/solving-equations-with-fraction-coefficients/)

### Ecuaciones con fracciones de distinto denominador (ejercicio 1.18)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 97, Ejemplo 1.20: `½x − 5 = −⅓x` → `x = 6`): multiplicar toda la ecuación por el **m.c.m. de los denominadores** (6) para que todos los coeficientes sean enteros: `3x − 30 = −2x`, y después pasar, juntar y dividir. Al lado muestra la "solución alternativa" con las fracciones, como en el 1.17 (`½x + ⅓x = 5` → `⅚x = 5`), y pregunta: "¿cuál es la diferencia?". Pide escribir el m.c.m. "de otro color". Para encontrarlo, la guía usa listas de múltiplos ("Múltiplo de 2: 2, 4, 6…; de 3: 3, 6, 9…").
- **Los incisos:**
  - a) `½x − 3 = ⅕x` → ×10 → `5x − 30 = 2x` → `x = 10`. Denominadores sin factor común: el m.c.m. es el producto.
  - b) `¼x + 2 = ½x` → ×4 → `x + 8 = 2x` → `x = 8`. **Un denominador contiene al otro:** el m.c.m. es el mayor, no el producto (8).
  - c) `⅓x − 1 = ½x` → ×6 → `2x − 6 = 3x` → `−x = 6` → `x = −6`. Termina dividiendo entre −1, como en el 1.12.
- **Lo nuevo es una decisión, como en el 1.16:** antes era "¿10 o 100?"; ahora es "¿por cuánto multiplico?" y la respuesta es el m.c.m. Lo demás ya se practicó: multiplicar todos los términos (1.15), pasar y juntar (1.12), dividir entre negativo (1.12).
- **Errores frecuentes (nuevos):**
  1. **Usar el producto de los denominadores** en vez del m.c.m.: `4 × 2 = 8` en el inciso b. La ecuación sale bien, pero con números más grandes. Muchos alumnos creen que el m.c.m. siempre es el producto o que tiene que ser mayor que los dos números (Mr Barton, *Probing Questions*: el m.c.m. de 4 y 6 es 12, no 24).
  2. **Confundir m.c.m. con m.c.d.** (Mr Barton; CPALMS): elegir 2 para 4 y 6.
  3. **Multiplicar arriba y abajo:** `6 × ½ = ⁶⁄₁₂`, como al hacer fracciones equivalentes. Es el sesgo del número natural (Siegler y Lortie-Forgues). Multiplicar un entero por una fracción es difícil: en la prueba nacional del Reino Unido de 2019 solo el 43 % lo hizo bien (NFER). No encontré estudios de este error dentro de ecuaciones; la evidencia viene de las fracciones solas.
  4. **Olvidar el entero o un lado:** `−3` queda `−3` y no `−30`, o solo se multiplica un lado (Lumen: "el error más común al quitar fracciones"). Es el error 1 del 1.15, que vuelve.
  5. **Signos:** `−⅓x × 6 = −2x`; `−x = 6` → `x = −6` (1.12).
- **Comparar los dos caminos ahora sí conviene:** comparar métodos mejora la flexibilidad y la comprensión, pero sobre todo **cuando el alumno ya domina uno de ellos** (Rittle-Johnson, Star y Durkin, 2009: 162 alumnos de 7.º y 8.º, ecuaciones). Aquí conoce los dos: quitar decimales primero (1.15, 1.16) y resolver con fracciones (1.17). Comparar funciona mejor con los dos ejemplos juntos, a la vista al mismo tiempo, y con una pregunta que pida explicar la diferencia (Rittle-Johnson, Star y Durkin, 2020).
- **Por qué gana el m.c.m.:** el camino con fracciones obliga a sumar `½ + ⅓ = ⅚`, fracciones de distinto denominador. Un paso así ocupa la memoria de trabajo y sube los errores en los otros pasos (Anderson, Reder y Lebiere, 1996). Con el m.c.m. todos los números son enteros.
- **Una sola regla para decimales y fracciones** (Rittle-Johnson y Star, 2007): "si hay decimales o fracciones, primero quítalos multiplicando los dos lados". Con decimales, por 10 o 100; con fracciones, por el m.c.m. La misma regla sirve para el 1.21 (`(x − 2)/3 = (x + 4)/6`).
- **Elegir es lo que se aprende** (Rohrer, práctica intercalada): si siempre fuera ½ y ⅓, el m.c.m. sería siempre 6. Mezclar parejas cuyo m.c.m. es el producto (2 y 5), el mayor (2 y 4) u otro número (4 y 6 → 12) hace que la pregunta sea real.
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002): primero el m.c.m. solo, después multiplicar un término a la vez (fracción, entero) y al final la ecuación completa.

**Para Balam:** [ADR 0140](decisions/0140-equations-with-unlike-fractions.md).

Fuentes del 1.18: [Rittle-Johnson, Star y Durkin (2009)](https://dash.harvard.edu/entities/publication/73120378-9609-6bd4-e053-0100007fdf3b) · [Rittle-Johnson, Star y Durkin (2020): comparar y explicar](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/3147/2021/01/Rittle-JohnsonStarDurkin2020_Current-Directions_CompareandExplain_Revision2.pdf) · [Rittle-Johnson, Star y Durkin (2017): capítulo sobre comparar](https://cdn.vanderbilt.edu/t2-my/my-prd/wp-content/uploads/sites/3147/2020/01/RittleJohnson_Star_Durkin_2017_ComparisonChapter.pdf) · [Mr Barton: errores con el m.c.m.](https://mrbartonmaths.com/lowest-common-multiple-probing-questions/) · [CPALMS: m.c.m. y m.c.d.](https://cpalms.org/PreviewStandard/Preview/15423) · [NFER: fracciones, decimales y porcentajes](https://www.nfer.ac.uk/assessment-hub/a-closer-focus-fractions-decimals-and-percentages/) · [Siegler y Lortie-Forgues (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5018237) · [Lumen: quitar fracciones](https://courses.lumenlearning.com/mathforliberalartscorequisite/chapter/solving-equations-by-clearing-fractions/) · [Anderson, Reder y Lebiere (1996)](https://www.cmu.edu/dietrich/psychology/memorylab/publications/96_jra_lmr_cl.pdf)

### Ecuaciones con fracciones de dos términos arriba (ejercicio 1.19)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 97, Ejemplo 1.21: `(x − 2)/3 = (x + 4)/6` → `x = 8`): multiplicar los dos lados por el m.c.m. (6), **simplificar** (`6 ÷ 3 = 2`), escribir `(x − 2) × 2 = (x + 4) × 1`, aplicar la propiedad distributiva (`2x − 4 = x + 4`) y después pasar, juntar y dividir. En el margen muestra cómo se simplifica: `(x − 2)/3 × 6 = (x − 2) × 2`.
- **Los incisos** (en los tres, el m.c.m. es el denominador mayor, así que un lado queda `× 1`):
  - a) `(x − 4)/2 = (x + 2)/4` → ×4 → `(x − 4) × 2 = x + 2` → `2x − 8 = x + 2` → `x = 10`.
  - b) `(2x − 7)/5 = (x − 5)/10` → ×10 → `(2x − 7) × 2 = x − 5` → `4x − 14 = x − 5` → `x = 3`.
  - c) `(5x − 1)/6 = (x + 3)/2` → ×6 → `5x − 1 = (x + 3) × 3` → `5x − 1 = 3x + 9` → `x = 5`.
- **Lo único nuevo es el paréntesis escondido:** la raya de fracción agrupa todo lo de arriba, como un paréntesis. Al quitar el denominador, ese paréntesis **tiene que aparecer escrito**. Todo lo demás ya se practicó: el m.c.m. (1.18, ADR 0141), multiplicar toda la ecuación (1.15), un número por dos términos con las copias del paréntesis (2.11, ADR 0122) y pasar, juntar y dividir (1.12). Es la misma idea que el "1 escondido" (ADR 0114): hacer visible lo que la notación oculta.
- **Por qué escribir el paréntesis como un paso aparte:** los alumnos reaccionan a cómo *se ve* la expresión más que a la regla (Kirshner y Awtry, 2004, "saliencia visual"). Cuando la raya desaparece, `x − 4` se ve como dos términos sueltos y el número "se pega" solo al primero. La guía lo resuelve igual: primero `(x − 2) × 2` ("simplificar") y en otra línea `2x − 4` ("propiedad distributiva").
- **Errores frecuentes (nuevos):**
  1. **Multiplicar solo el primer término:** `(x − 4)/2 × 4` → `2x − 4`. Es el error central del 1.19: el de "un número por dos términos" (ADR 0122) más el olvido del agrupamiento de la raya. Los textos de álgebra lo señalan como el error más común al quitar fracciones (Lumen; Pearson); no encontré estudios con porcentajes en ecuaciones de 7.º.
  2. **Multiplicar por el m.c.m. sin dividir:** `(x − 4) × 4` en vez de `(x − 4) × 2`. Se salta "m.c.m. ÷ denominador".
  3. **Tachar a través de una resta:** `(x − 4)/2` → `x − 2`, simplificando solo un término (Kirshner y Awtry, 2004). En un curso de álgebra, cerca de un tercio de los alumnos lo hacía al iniciar (MAA, relato de un profesor, no estudio controlado).
  4. **Multiplicar en cruz** (`4(x − 4) = 2(x + 2)`): aquí funciona, pero da números más grandes y es una regla que se generaliza mal: los alumnos la aplican donde no sirve, como en el 1.20 (`(x + 4)/7 + (x − 8)/2 = 3`), y la confunden con otras operaciones con fracciones (estudios con futuros maestros; caso de la UGA). Una sola regla, "multiplica todo por el m.c.m.", sirve para el 1.18, el 1.19 y el 1.20 (Rittle-Johnson y Star, 2007).
  5. **El menos dentro del paréntesis:** `(2x − 7) × 2 = 4x − 7` o `4x + 14`. El menos va con su número: `2 × (−7) = −14` (ADR 0122).
  6. Vuelven los del 1.12: el signo al pasar y el resultado.
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002) y **desvanecimiento** (Renkl): primero solo "m.c.m. ÷ denominador", después solo escribir el paréntesis, después solo distribuir, y al final la ecuación completa.
- **Comparar con el 1.18** (Rittle-Johnson, Star y Durkin, 2009; Rohrer, práctica intercalada): poner juntos `½x × 6 = 3x` (un término, sin paréntesis) y `(x − 4)/2 × 4 = (x − 4) × 2` (dos términos, con paréntesis) ayuda a decidir *cuándo* hace falta el paréntesis. Mezclar los dos tipos en el repaso hace que la decisión sea real.
- **Comprobar sustituyendo** descubre los errores 1 a 3: con `x = 10`, `(10 − 4)/2 = 3` y `(10 + 2)/4 = 3`.

**Para Balam:** [ADR 0142](decisions/0142-fractions-with-two-terms-on-top.md).

Fuentes del 1.19: [Kirshner y Awtry (2004): saliencia visual (JRME)](https://www.nctm.org/Publications/journal-for-research-in-mathematics-education/2004/Vol35/Issue4/Visual-Salience-of-Algebraic-Transformations/) · [Kirshner y Awtry (texto completo)](https://lchc.ucsd.edu/MCA/Paper/KA5formatted.pdf) · [Booth et al. (2014): errores persistentes en álgebra](https://docs.lib.purdue.edu/jps/vol7/iss1/3) · [Caso de la UGA: multiplicar en cruz](https://jwilson.coe.uga.edu/Situations/Situation.6/SIT%20M%20050618%20CrossMult.pdf) · [Multiplicar en cruz en ecuaciones donde no aplica](https://webapps.nsc.edu/Textbook/sec-bap-5-deeper.html) · [Mal-reglas con fracciones en futuros maestros](https://www.x-mol.com/paperRedirect/1410133908165283840) · [MAA: tachar a través de una suma](https://maa.org/node/121544) · [Lumen: quitar fracciones](https://courses.lumenlearning.com/mathforliberalartscorequisite/chapter/solving-equations-by-clearing-fractions/) · [Pearson: ecuaciones con fracciones](https://www.pearson.com/channels/beginning-algebra/study-guides/solving-linear-equations-with-fractions-and-decimals) · [La raya como símbolo de agrupación](https://www.mathnasium.com/math-terms/vinculum)

### Ecuaciones con varias fracciones y números sueltos (ejercicio 1.20)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 98, Ejemplo 1.22: `(x − 2)/4 − ½ = (x − 1)/3` → `x = −8`): multiplicar **cada término** por el m.c.m. (12; la guía escribe `× 12` detrás de cada uno), simplificar (`(x − 2) × 3 − 1 × 6 = (x − 1) × 4`), eliminar paréntesis (`3x − 6 − 6 = 4x − 4`), **juntar los términos semejantes del mismo lado** (`3x − 12 = 4x − 4`), pasar, juntar y dividir entre −1 (1.12).
- **Los incisos** (en los tres hay solo dos denominadores distintos; el de tres es solo el ejemplo):
  - a) `(x + 4)/7 + (x − 8)/2 = 3` → ×14 → `(x + 4) × 2 + (x − 8) × 7 = 42` → `2x + 8 + 7x − 56 = 42` → `9x = 90` → `x = 10`. Dos paréntesis del mismo lado y **un número suelto** (`3 → 42`). El m.c.m. es el producto.
  - b) `5/3 − x/3 = (1 − x)/2` → ×6 → `10 − 2x = 3 − 3x` → `x = −7`. **Denominador repetido** (3, 3, 2): el m.c.m. es 6, no 18. El menos va delante de `x/3`, un solo término.
  - c) `x/2 − 4 = (x − 6)/3` → ×6 → `3x − 24 = 2x − 12` → `x = 12`. Número suelto (`4 → 24`), y la x escrita `x/2` (ADR 0102).
- **Lo nuevo es que cada lado tiene varios términos.** En el 1.19 había una fracción por lado; ahora el m.c.m. **tiene que llegar a cada término**, también al número que no tiene raya (`3`, `4`) y a la fracción de un solo término (`½`). Es la propiedad distributiva del 1.13 a escala de la ecuación: el m.c.m. multiplica a todo el lado, como el número de afuera multiplica a todo el paréntesis. Lo demás ya se practicó: m.c.m. (1.18, ADR 0141), el paréntesis escondido (1.19), dos paréntesis (ADR 0127), pasar, juntar y dividir (1.12).
- **Por qué el número suelto es la trampa:** los alumnos reaccionan a cómo *se ve* la expresión (Kirshner y Awtry, 2004). Si todos los términos menos uno tienen raya, el número sin raya "no parece" necesitar el ×14. Es el error 1 del 1.15 (olvidar el entero), ahora más fuerte. Los textos de álgebra insisten en que el m.c.m. multiplica **cada término de los dos lados** y lo señalan como error frecuente (Lumen; Pearson); no encontré estudios con porcentajes para este error en ecuaciones con fracciones (tampoco en la literatura en español: Pérez et al., 2019, clasifica errores de ecuaciones lineales en general).
- **Errores frecuentes (nuevos o más fuertes):**
  1. **No multiplicar el número suelto:** `… = 3` queda `3`. En el inciso a da `9x − 48 = 3` → `x = 51/9`: comprobar lo descubre (no sale entero).
  2. **Producto en vez de m.c.m. con denominador repetido:** `3 × 3 × 2 = 18` en el inciso b, o `4 × 2 × 3 = 24` en el ejemplo. Sale bien, con números más grandes (1.18). Con listas de múltiplos, el 3 repetido se escribe una sola vez.
  3. **Quedarse con un múltiplo común que no es el menor** o creer que el m.c.m. siempre es mayor que los números (Mr Barton; el m.c.m. de 2 y 4 es 4).
  4. **Multiplicar solo el primer término del paréntesis** y **olvidar dividir** (`(x − 8) × 14`): los del 1.19, ahora dos veces por lado.
  5. **Signos:** `−½ × 12 = −6`, `−x/3 × 6 = −2x`, `(x − 8) × 7 = 7x − 56`. El menos va con su número (ADR 0122). Muchos alumnos leen el menos solo como "restar" y no como parte del término (Booth y Koedinger, 2008), y eso causa errores al distribuir.
  6. **Perder términos al juntar** (`2x + 8 + 7x − 56`): cinco términos en una línea ocupan la memoria de trabajo; un elemento difícil (las fracciones) sube los errores de signo en otros pasos (Anderson, Reder y Lebiere, 1996).
  7. **Multiplicar en cruz donde no sirve:** en el inciso a, el lado izquierdo es una suma; la regla del 1.19 que no se enseñó aquí se nota (ADR 0142).
- **El menos delante de una fracción de dos términos** (`− (x − 8)/2`) es el error de signo más difícil al quitar denominadores (el menos debe llegar a todo lo de arriba). **La guía lo evita en 7.º**: en el ejemplo y los incisos, el menos solo va delante de fracciones de un término (`−½`, `−x/3`). Seguir a la guía y dejarlo fuera (YAGNI).
- **Separado y luego junto** (Ayres, 2006; Pollock, Chandler y Sweller, 2002) con **desvanecimiento** (Renkl): primero decidir *qué términos* se multiplican, después un término a la vez (fracción de dos términos, número suelto), después juntar del mismo lado, y al final la ecuación completa con comprobación.
- **Elegir es lo que se aprende** (Rohrer): mezclar denominadores cuyo m.c.m. es el producto (7 y 2), uno repetido (3, 3, 2) y uno que contiene al otro, y que el número suelto aparezca a veces a la izquierda y a veces a la derecha.

**Para Balam:** [ADR 0143](decisions/0143-every-term-gets-the-lcm.md).

### Problemas con dinero: del enunciado a la ecuación (ejercicio 2.1, lección 2)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 99, Ejemplo 2.1: Ana compró 3 cuadernos y 2 lápices a 7 lps, pagó 41 → `3x + 14 = 41` → `x = 9`): cinco pasos con nombre: 1) dibujo, 2) datos dados y buscados, 3) nombrar con x el dato desconocido y expresar lo demás con x (`3 cuadernos → 3x`), 4) ecuación en palabras y luego en símbolos (`precio de 3 cuadernos + precio de 2 lápices = total`), 5) resolver. Respuesta con una oración y la unidad. Después del ejemplo: "ya no es necesario escribir el nombre de cada paso" (la guía misma retira la ayuda).
- **El ejercicio:** Carlos compró 3 lápices y un cuaderno de 15 lps, pagó 45 → `3x + 15 = 45` → `3x = 30` → `x = 10`. Es más fácil que el ejemplo: el dato conocido ya es un solo precio (no hay `2 × 7`). Ejercicio adicional de la guía: `2x + 15 = 75` → `x = 30`.
- **Lo nuevo no es resolver, es plantear.** `3x + 15 = 45` es del tipo que ya se dominó (1.8). Los alumnos suelen resolver bien la ecuación pero plantean con dificultad la de un problema verbal sencillo (PUCP, 1.º de secundaria; Rodríguez-Domingo et al., 2015). Toda la ayuda va al paso del texto a la ecuación; resolver va casi sin ayuda.
- **Efecto de composición** (Heffernan y Koedinger, 1997, 1998): el alumno que escribe bien `3x` y bien `algo + 15` por separado falla al juntarlos en `3x + 15`. La dificultad no es leer, es "hablar" el idioma del álgebra. Por eso se arma la ecuación por partes: primero `3x` (el precio de 3 lápices), luego toda la ecuación.
- **Ventaja verbal** (Koedinger y Nathan, 2004): en problemas sencillos como este, muchos aciertan **sin ecuación**, deshaciendo la cuenta (`45 − 15 = 30`, `30 ÷ 3 = 10`). No es un error: es el puente. Cada paso de la ecuación corresponde a un paso de esa cuenta (`3x = 45 − 15` es "quitar lo del cuaderno"). En problemas con la x dos veces la ventaja se invierte y la ecuación gana (Koedinger, Alibali y Nathan, 2008): así será en el 2.2 (`9x − 2 = 6x + 7`).
- **El dibujo de barras** (método de modelos de Singapur; Ng y Lee, 2009): rectángulos iguales para la cantidad desconocida y uno para la conocida, bajo una barra con el total. Es el paso 1 de la guía (`? lps ? lps ? lps 7 lps 7 lps = 41 lps`). Hace ver que `3x` son tres cajas iguales (repetir, ADR 0080) y no `x + 3`, y que el total abarca todo.
- **Errores frecuentes** (Clement, 1982; Cerdán, 2010; Rodríguez-Domingo et al., 2015):
  1. **x nombra otra cantidad:** el precio de los 3 lápices, el del cuaderno o el total. La guía insiste: x es el precio de **un** lápiz.
  2. **Olvidar multiplicar** (composición): `x + 15 = 45` → `x = 30`, o sumar los datos `3 + x + 15 = 45`.
  3. **Traducir palabra por palabra** (Clement: error de inversión, en 1.º de ingeniería la respuesta equivocada más común fue `6S = P`): el alumno ordena los símbolos como las palabras. Si el enunciado nombra el cuaderno primero, escribe `15 + 3x`, que está bien; el problema es cuando el orden lo lleva a juntar números que no van juntos.
  4. **Palabras clave** ("y" = sumar, "por todo" = total): funcionan en menos de la mitad de los problemas de un paso y en menos del 10 % de los de varios pasos. Balam no las enseña; enseña qué cantidad es cada número.
  5. **Responder 30**, el precio de los 3 lápices: se detiene antes de dividir o no relee la pregunta.
  6. **Respuesta sin contexto:** `x = 10` sin decir "cada lápiz vale 10 lempiras", y sin comprobar en el problema (`3 × 10 + 15 = 45`).
- **Instrucción por esquemas** (Jitendra et al., 2007): reconocer el **tipo** de problema (aquí: "varias cosas iguales + una cosa = total") ayuda más que una lista general de pasos, sobre todo a quien tiene dificultades. Los 4 problemas de la lección 2 son de tipos distintos (dinero, reparto, …); el dibujo de cada tipo es su esquema.
- **Elegir es lo que se aprende** (Rohrer): variar el orden del enunciado (la cosa conocida antes o después), la cantidad de cosas iguales y los objetos, para que el alumno no copie el orden de las palabras. Respetar la regla de las plantillas: precios realistas en lempiras y respuestas enteras.

**Para Balam:** [ADR 0144](decisions/0144-money-problem-from-words-to-equation.md).

Fuentes del 2.1: [Heffernan y Koedinger: efecto de composición](https://www.cs.cmu.edu/~neil/my_papers/RevisedCogPsy976.0.html) · [Heffernan y Koedinger (1998)](https://www.cs.cmu.edu/~neil/my_papers/Cog%20Sci%201998%20Final%20Version.html) · [Koedinger y Nathan (2004)](https://website.education.wisc.edu/~mnathan/Publications_files/2004_Koedinger%26Nathan_JLS_Story.pdf) · [Koedinger, Alibali y Nathan (2008)](https://website.education.wisc.edu/~mnathan/Publications_files/2008_Koedinger_CogSci_SymAdv.pdf) · [Ng y Lee (2009), JRME](https://nctm.org/Publications/Journal-for-Research-in-Mathematics-Education/2009/Vol40/Issue3/The-Model-Method_-Singapore-Children_s-Tool-for-Representing-and-Solving-Algebraic-Word-Problems) · [Error de inversión (PMC)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9755259/) · [Palabras clave (Yale)](https://teachers.yale.edu/curriculum/units/2017/5/8) · [Rodríguez-Domingo et al. (2015), PNA](https://revistaseug.ugr.es/index.php/pna/article/view/6099) · [Plantear ecuaciones en 1.º de secundaria (PUCP)](https://repositorio.pucp.edu.pe/index/handle/123456789/144573) · [Jitendra: instrucción por esquemas (APA)](https://www.apa.org/monitor/apr07/schema)

Fuentes del 1.20: [Lumen: quitar fracciones](https://courses.lumenlearning.com/mathforliberalartscorequisite/chapter/solving-equations-by-clearing-fractions/) · [Pearson: ecuaciones con fracciones](https://www.pearson.com/channels/beginning-algebra/study-guides/solving-linear-equations-with-fractions-and-decimals) · [Kirshner y Awtry (2004)](https://lchc.ucsd.edu/MCA/Paper/KA5formatted.pdf) · [Booth y Koedinger (2008): el signo menos y el signo igual](https://escholarship.org/content/qt66v8b7nc/qt66v8b7nc.pdf) · [Mr Barton: errores con el m.c.m.](https://mrbartonmaths.com/lowest-common-multiple-probing-questions/) · [CPALMS: distribuir a un solo término](https://www.cpalms.org/PreviewStandard/Preview/15497) · [Anderson (MUN): patrones de error al simplificar](https://research.library.mun.ca/7640/3/Anderson_AnnGladys.pdf) · [Pérez et al. (2019), PNA](https://revistaseug.ugr.es/index.php/pna/article/download/v13i2.7613/7339) · [Anderson, Reder y Lebiere (1996)](https://www.cmu.edu/dietrich/psychology/memorylab/publications/96_jra_lmr_cl.pdf)

### Problemas de reparto: sobran y faltan (ejercicio 2.2, lección 2)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 100, Ejemplo 2.2: Andrea reparte galletas; a 6 por amigo sobran 7, a 9 por amigo faltan 2 → `9x − 2 = 6x + 7` → `x = 3`; la bolsa tiene 25). Los mismos pasos del 2.1: dibujo (dos filas, "Caso 1: … Sobran", "Caso 2: … Faltan"), datos, x = **cantidad de amigos**, cada caso escrito con x, ecuación, resolver. Nota de la guía: "cuando sobran, se suman a lo que se repartió; cuando faltan, se restan". Sugerencia al docente: recalcar que **la cantidad de galletas es igual en cada caso**.
- **El ejercicio:** confites a niños; a 8 por niño faltan 3, a 7 por niño sobran 4 → `8x − 3 = 7x + 4` → `x = 7` niños (la bolsa tiene 53). Aquí el caso que falta va **primero**, al revés que el ejemplo. Ejercicio adicional: tarjetas, a 6 sobran 8, a 8 faltan 6 → `x = 7`, y pide también el total (`6 × 7 + 8 = 50`).
- **Qué es nuevo respecto al 2.1** (son tres cosas; se presentan una por pantalla):
  1. **x cuenta personas, no es un precio.** La pregunta es "¿cuántos niños?", no "¿cuánto vale?".
  2. **Sobran suma y faltan resta.** Es lo más difícil: "sobran" suena a quitar. La razón: los confites de la bolsa son los que se repartieron **más** los que quedaron (`7x + 4`); si faltan, la bolsa tiene **menos** de los que se necesitaban (`8x − 3`).
  3. **La ecuación iguala dos expresiones de la misma cantidad.** En el 2.1 era "partes = total, que es un número"; aquí ningún lado es un número conocido. Entender el `=` como "lo mismo que" (y no como "da como resultado") predice el éxito al resolver ecuaciones (Knuth, Stephens, McNeil y Alibali, 2006). El dibujo lo hace ver: las dos filas miden lo mismo porque son la misma bolsa.
- **Resolver no es nuevo:** x en los dos lados se practicó desde el 1.10 y el 1.11. La ayuda va otra vez a **plantear**.
- **La ecuación gana aquí** (Koedinger, Alibali y Nathan, 2008): en problemas sencillos la cuenta informal acierta más que el álgebra; en problemas más complejos, con la incógnita repetida, pasa lo contrario. El 2.2 es el primer problema verbal donde escribir la ecuación es más fácil que adivinar.
- **El puente con la cuenta** (método de exceso y defecto, capítulo 7 de *Los nueve capítulos*, China, siglo I; hoy se enseña en Singapur como *excess and shortage*): pasar de 7 a 8 por niño pide **1 confite más a cada niño**; para eso se usan los 4 que sobraban y aún faltan 3: `4 + 3 = 7` confites extra, uno por niño → 7 niños. Es exactamente `8x − 7x = 4 + 3`. Sirve para la retroalimentación de `solve` (qué significa cada lado), no como método aparte.
- **El dibujo de dos filas** (método de modelos de Singapur; Ng y Lee, 2009; es el dibujo de la guía): una fila por caso, cada una con x cajas iguales (8 y 7) y "…" en medio, porque x es lo que se busca: dibujar 7 cajas daría la respuesta. Una línea vertical marca **dónde termina la bolsa**, igual para las dos filas. En el caso que sobra, una caja "sobran 4" llega hasta la línea; en el caso que falta, la última parte **se sale** de la línea con borde punteado: "faltan 3". Así se ve que sobran suma y faltan resta, y que las dos filas son la misma bolsa.
- **Errores frecuentes** (guía; Clement, 1982; Cerdán, 2010; Rodríguez-Domingo et al., 2015; lo del signo se deduce de la nota de la guía y del error de traducción literal):
  1. **Signos al revés:** `7x − 4` porque "sobran" suena a restar, u `8x + 3` porque "faltan" suena a agregar. Es el error que la guía previene con su nota.
  2. **x nombra otra cantidad:** los confites de la bolsa, los confites por niño o los que sobran.
  3. **No igualar:** escribir cada caso bien pero no saber qué hacer con dos expresiones (composición, Heffernan y Koedinger, 1997), o sumarlas (`15x + 1`), o igualar cada una a un número del enunciado (`8x − 3 = 4`).
  4. **Restar mal al juntar:** `8x − 7x = 4 − 3` (el −3 cambia de lado y su signo no cambia). Ya se trabajó en el 1.11 con la transposición.
  5. **Responder la bolsa** (53) en vez de los niños, o `x = 7` sin "niños".
- **Comprobar en el problema** tiene aquí un sentido claro: con 7 niños, los dos casos dan la **misma bolsa** (`8 × 7 − 3 = 53` y `7 × 7 + 4 = 53`). Si salen distintos, algo está mal. Responde además la pregunta del ejercicio adicional (cuántos confites hay).
- **Plantillas:** se genera x y lo demás sale de ahí: `(a − b)·x = sobran + faltan`. Los dos casos pueden aparecer en cualquier orden, para que el alumno no aprenda "el primero lleva menos". Que la diferencia por niño sea 1 o 2 (con 3 o más, faltan muchos y el cuento deja de ser creíble). Que lo que falta sea menor que lo que recibe cada uno (si no, a un niño no le tocaría nada). Los casos de "sobran en los dos" o "faltan en los dos" existen (*Los nueve capítulos*, MasterMaths) pero el libro no los pide: quedan fuera (YAGNI).
- **¿Ilustraciones?** Solo las que muestran el problema, nunca las que lo adornan:
  - **Los adornos estorban** (Mayer, principio de coherencia; metaanálisis de Rey, 2012, sobre "detalles seductores"): un niño sonriente o un frasco de confites atrae la mirada sin explicar nada, y baja el aprendizaje.
  - **Lo realista estorba** (McNeil, Uttal, Jarvin y Sternberg, 2009): alumnos que resolvieron problemas de dinero con billetes y monedas realistas acertaron menos que con fichas simples. Lo realista invita a pensar en el objeto y no en la cantidad. Lo genérico se transfiere mejor (Kaminski, Sloutsky y Heckler, 2008).
  - **De lo concreto a lo abstracto, poco a poco** (*concreteness fading*; Fyfe, McNeil, Son y Goldstone, 2014): primero objetos, luego un dibujo esquemático y al final símbolos. Funciona mejor que empezar por cualquiera de los extremos.
  - **Probar con un número antes de usar la x** (*concrete articulation*, Heffernan y Koedinger; *inductive support*, Koedinger y Anderson, 1998): quien primero calcula un caso concreto ("si fueran 2 amigos: 6 × 2 + 7") escribe mejor la expresión con x (`6x + 7`), porque ve qué operación hizo.
  - **Para Balam:** en el ejemplo del cuaderno se prueba con **2 amigos** (no es la respuesta, que es 3). Los confites se dibujan como **puntos simples** dentro de cada caja, y lo que falta como **puntos vacíos** con borde punteado. Con 2 amigos las bolsas salen distintas (19 y 16), y eso muestra que la x es el número que las hace iguales. Luego se pasa a cajas con "…" y a la expresión. En la práctica solo hay cajas; el número de prueba vuelve en la pista. Los puntos se hacen con HTML y CSS, sin imágenes y sin emojis (cada marca de Android los dibuja distinto, y los celulares viejos pueden mostrar cuadritos vacíos).

Fuentes del 2.2: [Schwartz: exceso y defecto en Los nueve capítulos (MAA)](https://old.maa.org/node/1635496) · [Haack: el método en clase (MAA)](https://old.maa.org/node/863327) · [MasterMaths: problemas de exceso y defecto](https://mastermaths.com.sg/?p=22028) · [Koedinger, Alibali y Nathan (2008)](https://website.education.wisc.edu/~mnathan/Publications_files/2008_Koedinger_CogSci_SymAdv.pdf) · [Koedinger: presentación sobre complejidad (Brookings)](https://www.brookings.edu/wp-content/uploads/2012/04/Koedinger_Presentation.pdf) · [Heffernan y Koedinger (1998)](https://www.cs.cmu.edu/~neil/my_papers/Cog%20Sci%201998%20Final%20Version.html) · [Modelos de barras de Singapur (U. de Patras)](https://eclass.upatras.gr/modules/document/file.php/PDE1544/WordProblems%20Singapore.pdf) · [Problemas de "sobran y faltan" (GeoGebra)](https://www.geogebra.org/m/y3junf33) · Knuth, Stephens, McNeil y Alibali (2006), *Does understanding the equal sign matter?*, JRME 37(4) · McNeil, Uttal, Jarvin y Sternberg (2009), *Should you show me the money?*, Learning and Instruction 19(2) · Rey (2012), metaanálisis de detalles seductores, Educational Research Review 7(3) · Kaminski, Sloutsky y Heckler (2008), Science 320 · Fyfe, McNeil, Son y Goldstone (2014), *Concreteness fading in mathematics and science instruction*, Educational Psychology Review 26(1)

**Para Balam:** [ADR 0145](decisions/0145-sharing-problem-two-cases-one-bag.md).

### Problemas de alcance: el que sale después alcanza al otro (ejercicio 2.3, lección 2)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 101, Ejemplo 2.3: Gloria sale caminando a 50 m/min; 6 minutos después sale Luis a 80 m/min → `80x = 50(6 + x)` → `x = 10`). Los mismos pasos del 2.1 y 2.2: datos, x = **tiempo que camina Luis**, un dibujo de cada recorrido (dos segmentos que salen de la casa: el de Gloria partido en "6 min" y "x min"; el de Luis, solo "x min"), cada distancia con x, ecuación, resolver. Sugerencias al docente: recalcar que **distancia = velocidad × tiempo** y que, cuando se encuentran, **los dos recorrieron la misma distancia**.
- **El ejercicio:** el auto A sale a 50 km/h; 2 horas después sale el auto B a 70 km/h en la misma dirección → `50(2 + x) = 70x` → `x = 5` horas. Ejercicio adicional: Juan corre a la escuela y tarda 3 minutos menos que caminando (`x/70 − 3 = x/100`, la x es la **distancia**). Es otro tipo de problema, con fracciones: queda fuera por ahora (YAGNI).
- **Lo nuevo no es resolver.** Paréntesis (1.13) y x en los dos lados (1.11) ya se dominaron. La ayuda va otra vez a **plantear**. Lo nuevo son tres cosas, una por pantalla:
  1. **Distancia = rapidez × tiempo.** Es la primera vez que la x es un tiempo y se multiplica por una rapidez.
  2. **Los dos no viajan el mismo tiempo.** El que sale primero viaja `2 + x`. Es lo más difícil: hay que ver que la x es el tiempo del **segundo** y que al primero se le suma la ventaja.
  3. **Alcanzar es estar en el mismo punto**, o sea, haber recorrido la misma distancia desde la salida. Es la misma estructura del 2.2 ("la misma bolsa", Knuth et al., 2006): dos expresiones de una misma cantidad.
- **La velocidad se entiende tarde.** La relación distancia-rapidez-tiempo la entiende mal la mayoría de la gente; los alumnos meten dos números sin unidades en `d = v·t` sin saber qué representan (Taylor & Francis, cap. sobre razonamiento multiplicativo). Thompson y Thompson (1994) muestran que la rapidez como cociente (cuánto se avanza en cada unidad de tiempo) se construye despacio, aun con buena enseñanza. Por eso cada hora se dibuja como una caja: "en 1 hora avanza 50 km" se ve, no se recuerda.
- **"Más rápido" = "el que pasa al otro"** (Piaget; resumen en *Physics Today*, 1972): la primera idea de rapidez es de orden: el que estaba atrás y queda adelante es el más rápido. Keshavarz et al. (2010) encontraron además un **sesgo de distancia**: se juzga que llega primero el que ya está más cerca. En este problema eso confunde al principio: B es más rápido pero va **atrás**. El dibujo hora por hora muestra las dos cosas.
- **El puente con la cuenta: la ventaja se achica** (método de Singapur, *head start ÷ difference in speeds*; tablas de Illustrative Mathematics, *Friends Meeting on Bicycles*, 6.º grado): A lleva `2 × 50 = 100` km de ventaja cuando sale B; cada hora B le quita `70 − 50 = 20` km; la ventaja se acaba en `100 ÷ 20 = 5` horas. Es exactamente la ecuación `70x − 50x = 100`. Una **tabla hora por hora** (horas de B, ventaja: 100, 80, 60, 40, 20, 0) lo hace ver sin álgebra. Igual que en el 2.2, se usa para dar sentido a las líneas de `solve`, no como un segundo método.
- **Probar con un número** (Heffernan y Koedinger; Koedinger y Anderson, 1998): "si B viaja 2 horas: A recorre `50 × (2 + 2) = 200`, B recorre `70 × 2 = 140`; no están en el mismo punto". Hace ver que a A se le suma la ventaja y que la x es el número que iguala las distancias.
- **Errores frecuentes** (guía; Geniebook; Garelick; caso de Wits; traducción literal de Clement, 1982; lo del tiempo de ventaja se deduce de la nota de la guía y del efecto de composición):
  1. **La ventaja mal puesta:** `50x = 70(x + 2)` (al revés), `50(x − 2)` (restar porque "sale después"), o `50x + 2` (sumar horas con kilómetros: composición, Heffernan y Koedinger, 1997).
  2. **Olvidar la ventaja:** `50x = 70x`. Da `x = 0`: "salen juntos".
  3. **Sumar las rapideces** (`50 + 70`): sirve cuando van en sentidos contrarios, no en el mismo (Geniebook lo lista; Garelick pide clasificar el tipo antes de resolver).
  4. **x nombra otra cantidad:** la distancia o el tiempo de A. Responder **7** (las horas de A, `2 + 5`) en vez de 5.
  5. **Ecuaciones sin sentido:** juntar rapideces y tiempos sin modelar el movimiento ("la suma de las rapideces es el tiempo", caso de Wits; es de un solo alumno, sirve como ejemplo, no como dato).
  6. **Distribuir a un solo término:** `50(2 + x) = 100 + x`. Ya se trabajó en el 1.13.
  7. **Respuesta sin unidad** o sin decir desde cuándo se cuenta ("5 horas después de salir B").
- **Comprobar en el problema:** con `x = 5`, A viajó 7 horas (`50 × 7 = 350`) y B 5 horas (`70 × 5 = 350`). La misma distancia: el mismo punto. Si salen distintas, algo está mal.
- **Plantillas:** se genera la x y lo demás sale de ahí: `ventaja = rapidez₁ × h = (rapidez₂ − rapidez₁) · x`. Siempre el que sale después es el más rápido (si no, nunca lo alcanza). Sin convertir minutos a horas: el libro no lo pide. Quedan fuera los problemas de encuentro (sentidos contrarios), que el libro no pide en esta clase.
- **No hay un estudio específico** sobre los errores en problemas de alcance. La lista de arriba junta la guía, fuentes de enseñanza y los errores de traducción ya documentados en el 2.1 y el 2.2. Las fuentes de Singapur son sitios de tutoría, no del Ministerio.

**Para Balam:** [ADR 0146](decisions/0146-catch-up-problem-same-point.md).

Fuentes del 2.3: [Illustrative Mathematics: Friends Meeting on Bicycles](https://tasks.illustrativemathematics.org/content-standards/tasks/137) · [Open Curriculum: la misma tarea](https://opencurriculum.org/5713/6rp-friends-meeting-on-bicycles/) · [Geniebook: modelos para problemas de rapidez (PSLE)](https://geniebook.com/exam-preparation/psle/article/visualising-speed-problems-graphs-and-models-psle-math-guide) · [UBC: carrera con ventaja](https://scienceres-edcp-educ.sites.olt.ubc.ca/files/2015/01/sec_phys_kinematics_1D_race.pdf) · [WCCUSD: problemas de rapidez con barras](https://www.wccusd.net/cms/lib/CA01001466/Centricity/domain/60/lessons/Grade%208%20Lessons/Algebra1RateProblemsUsingBarModelsV6.pdf) · [Taylor & Francis: distancia, rapidez y tiempo](https://www.taylorfrancis.com/books/9781135606787/chapters/10.4324%2F9781410617132-22) · [Wits: caso de ecuaciones sin sentido](https://wiredspace.wits.ac.za/server/api/core/bitstreams/ef621777-4193-43c7-903c-6be68517f5ae/content) · [Garelick: clasificar el tipo de movimiento](https://barrygarelick.substack.com/p/ep5-traditional-math-uniform-motion) · [Physics Today (1972): Piaget y la intuición de rebasar](https://aip.brightspotcdn.com/PTO.v25.i6.23_1.online.pdf) · [Piaget (1963)](https://unige.ch/piaget/piaget1963a09) · [Keshavarz et al. (2010)](https://www.staff.uni-mainz.de/oberfeld/downloads/keshavarz_et_al_2010.pdf) · [Thompson y Thompson (1994), JRME](https://www.bohrium.com/paper-details/talking-about-rates-conceptually-part-ii-mathematical-knowledge-for-teaching/812098451062915073-10867) · [Praxis (2019): errores con ecuaciones de primer grado](https://doaj.org/article/920da89ae0674803aae8be4894f473ed)

### Problemas de comparación: dos cantidades con una sola letra (ejercicio 2.4, lección 2)

- **Lo que pide la guía** (Guía del Docente, 7.º, pág. 102, Ejemplo 2.4: Carmen compra 6 manzanas y 10 peras por 140 lps; una pera cuesta 6 lps más que una manzana → `6x + 10(x + 6) = 140` → `x = 5`, la pera vale 11). Los mismos pasos del 2.1: dibujo, datos, x = **precio de una manzana**, la pera escrita con x (`x + 6`), ecuación en palabras y en símbolos, resolver, y **sustituir x en `x + 6`** para la segunda respuesta. Sugerencia al docente: preguntar "¿cómo se puede representar el precio de una manzana y el de una pera?".
- **El ejercicio:** José necesita dos cintas; la verde mide 10 cm más que la amarilla y juntas miden 100 cm → `x + (x + 10) = 100` → `2x = 90` → `x = 45`; la verde mide 55. Es más fácil que el ejemplo: una cosa de cada una, sin grupos ni `10(x + 6)`. Ejercicio adicional: tres números que suman 70, el segundo el doble del primero y el tercero el doble del segundo → `x + 2x + 4x = 70`. Es comparación multiplicativa ("el doble"), otra idea: queda fuera por ahora (YAGNI).
- **Lo nuevo es una sola cosa: hay dos cantidades desconocidas y una sola letra.** La x nombra la **cantidad menor** (con la que se compara la otra) y la otra se escribe con ella: `x + 10`. Hay que responder **las dos**. Resolver no es nuevo (`x + (x + 10)` es quitar un paréntesis con + delante y juntar, unidad 2 y 1.13). La ayuda va otra vez a **plantear**.
- **Llamar x a la menor** (es lo que hace la guía en los dos casos): así la otra es "x **más** algo" y no aparece una resta. Si la x es la verde, la amarilla es `x − 10`; está bien, pero agrega un signo menos y una idea más. Balam no lo prohíbe en la explicación, pero siempre propone la menor.
- **El orden de las palabras confunde** (Lewis y Mayer, 1987, *efecto de consistencia*): cuando el enunciado dice la relación al revés de como se escribe ("la amarilla mide 10 cm **menos** que la verde", para quien piensa en sumar), aparecen **errores de inversión**: en universitarios, 13 % con enunciados inconsistentes y menos de 1 % con consistentes. El efecto es más fuerte con "menos que" que con "más que". Las réplicas son mixtas (Van der Schoot et al.), pero los alumnos con dificultades son los más afectados. El libro solo usa "más que" y en orden consistente ("la verde mide 10 más que la amarilla" → `verde = amarilla + 10`). Balam hace lo mismo; "menos que" queda fuera (YAGNI).
- **La x es un número, no una etiqueta** (MacGregor y Stacey, 1993, más de 1000 alumnos de secundaria): el error de inversión (`6S = P`) no se explica solo por copiar el orden de las palabras; muchos alumnos leen la letra como **el objeto** ("S = estudiantes") y no como **la cantidad** ("número de estudiantes"): *comparación estática*. Por eso Balam siempre dice "x: **cm que mide** la amarilla" o "x: **precio de** una manzana", nunca "x: la amarilla".
- **"Más que" no siempre es sumar** (dificultades en ecuaciones aditivas, Funes): aquí sí se suma, pero porque la verde es la amarilla **más** un pedazo, no por la palabra. Igual que en el 2.1, Balam no enseña palabras clave: enseña qué es cada cantidad.
- **El dibujo: las cintas ya son barras** (método de modelos de Singapur, *modelo de comparación*: dos barras, una más larga, la diferencia es el pedazo que sobresale; Ng y Lee, 2009). Las dos barras empiezan en el mismo borde; la verde es una barra igual a la amarilla **más** un pedazo de 10. Una llave a la derecha abarca las dos: "juntas: 100 cm". El dibujo muestra sin palabras que `verde = x + 10` y que el total es `x + (x + 10)`, no `x + 10`.
- **El puente con la cuenta: cortar lo de más** (problemas de *suma y diferencia* de Singapur): si a la verde se le cortan los 10 cm de más, quedan dos cintas iguales que juntas miden `100 − 10 = 90`; cada una mide `90 ÷ 2 = 45`. Es exactamente `2x = 100 − 10`. Como en el 2.2 y el 2.3, sirve para dar sentido a las líneas de `solve`, no se enseña como un segundo método.
- **Probar con un número** (Heffernan y Koedinger; Koedinger y Anderson, 1998): "si la amarilla midiera 40, la verde mediría 50 y juntas 90; no son 100". Hace ver que la verde depende de la amarilla y que la x es el número que hace que la suma dé el total.
- **Errores frecuentes** (Lewis y Mayer, 1987; MacGregor y Stacey, 1993; efecto de composición de Heffernan y Koedinger, 1997; los dos últimos se deducen de la estructura del problema, no encontré un estudio que los mida):
  1. **La x en la mayor y el + en la menor:** x = verde y amarilla = `x + 10` (inversión).
  2. **Olvidar una cantidad** (composición): `x + 10 = 100` → `x = 90`.
  3. **La misma x para las dos:** `x + x = 100` → 50 y 50; o en el ejemplo `6x + 10x = 140`.
  4. **"10 más" como "10 veces":** `10x` en vez de `x + 10`.
  5. **Partir a la mitad y luego sumar la diferencia:** 50 y 60 (suman 110). Es la cuenta intuitiva; la mitad solo sirve si las dos son iguales.
  6. **Cambiar de lado sin cambiar el signo:** `2x = 100 + 10` (ya trabajado en el 1.11).
  7. **Responder una sola cantidad** (45) o cambiarlas (amarilla 55, verde 45).
  8. **En el ejemplo, multiplicar solo el primer término:** `10(x + 6) = 10x + 6` (ya trabajado en el 1.13).
- **Comprobar en el problema** revisa **las dos** condiciones: la suma (`45 + 55 = 100`) y la diferencia (`55 − 45 = 10`). El error 5 cumple la diferencia pero no la suma; el error 3 cumple la suma pero no la diferencia. Por eso se comprueban las dos.
- **Plantillas:** se generan x y la diferencia d; el total sale de ahí (`T = 2x + d`). d **par**, para que la mitad del total (el error 5) sea un número entero y la opción falsa sea creíble. `d < x`, para que la mayor no llegue al doble (eso es el ejercicio adicional, otra idea). Nunca 100 y 10 (la tarea).
- **¿Y los colores de las cintas?** "Verde" y "amarilla" son nombres, no colores del dibujo: en Balam cada color tiene un solo significado (ADR 0130). Las barras van con el color neutro y el nombre escrito al lado.

**Para Balam:** [ADR 0147](decisions/0147-comparison-problem-two-amounts-one-letter.md).

Fuentes del 2.4: [Lewis y Mayer: el efecto de consistencia (Van der Schoot, Utrecht)](https://dspace.library.uu.nl/bitstream/handle/1874/31676/schoot%20-%20the%20consistency%20effect.pdf?sequence=2) · [Enunciados de comparación mal comprendidos](https://www.bohrium.com/paper-details/students-miscomprehension-of-relational-statements-in-arithmetic-word-problems/812137003897323520-11152) · [Prueba de Lewis y Mayer con movimiento de ojos](https://typeset.io/pdf/solving-compare-problems-an-eye-movement-test-of-lewis-and-6248qxxz6y.pdf) · [MacGregor y Stacey (1993), JRME](https://www.bohrium.com/paper-details/cognitive-models-underlying-students-formulation-of-simple-linear-equations/812576259639869441-10867) · [Stacey y MacGregor (1996), MERGA](https://merga.net.au/wp-content/uploads/DOCS/common/Uploaded%20files/Annual%20Conference%20Proceedings/1996%20Annual%20Conference%20Proceedings/RP_MacGregor_Stacey_1996.pdf) · [Hubbard: error de inversión](https://sites.unipa.it/grim/21_project/21_brno03_Hubbard.pdf) · [Modelos de barras de Singapur (U. de Patras)](https://eclass.upatras.gr/modules/document/file.php/PDE1544/WordProblems%20Singapore.pdf) · [Modelo de comparación con barras (Third Space Learning)](https://thirdspacelearning.com/us/blog/teach-bar-model-method) · [Dificultades en ecuaciones aditivas (Funes)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1771172/MAD11_Grupo1_EcuacionesAditivas_Anexo01_DificultadesErrores.pdf) · [Errores en ecuaciones de primer grado (Gutiérrez, 2016, Funes)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1163868/Gutierrez2016Errores.pdf) · [Suma y diferencia resuelto (OpenStax)](https://openstax.org/books/elementary-algebra/pages/3-1-use-a-problem-solving-strategy)

---

### Punto, recta y plano (clase 70, unidad 4)

- **Lo que pide la guía** (Guía del Docente, 7.º, págs. 107–111; LE págs. 86–87): una sola clase, sin ejercicios. El punto es una marca de lápiz que se imagina cada vez más fina: solo indica una posición, no tiene largo ni ancho, y se nombra con mayúscula. La recta sale de muchos puntos por el borde de una regla: no tiene ancho y su largo no se puede medir porque **no tiene principio ni fin**. Se nombra de dos formas: con minúscula (ℓ, m) o con dos de sus puntos (recta AB). El plano es la cara de un cubo que se extiende sin límite; se dibuja como paralelogramo y se nombra con mayúscula (plano P). Indicador de logro: **nombran puntos, rectas y planos usando letras**. La guía pide no memorizar definiciones: basta captar las ideas de forma intuitiva.
- **Errores comunes:**
  - Los tres conceptos se confunden entre sí. Lo encontraron Dane y Başkurt con 461 alumnos de 6.º a 8.º, y Öksüz (2010) con 7.º; sigue pasando en futuros maestros (Dane, 2008).
  - **La recta termina donde termina el dibujo** o la hoja, y solo tienen puntos los lugares marcados (Mansfield, *Points, lines and their representations*, FLM).
  - **El dibujo no es la figura** (Parzysz, 1988; Duval): el punto dibujado tiene tamaño y el paralelogramo tiene bordes; el punto y el plano de la geometría no.
  - **Prototipos** (Hershkowitz; Fujita y Jones, 2007): si las rectas siempre salen horizontales, el alumno cree que una recta inclinada es «menos recta». Hay que variar la dirección.
  - Creer que «recta AB» y «recta BA», o «recta AB» y «recta AC» (con C en la misma recta), son rectas distintas. Es el error de nombrar, que es justo el indicador de la clase.
- **Carga cognitiva:**
  - **Atención dividida** (Tarmizi y Sweller, 1988; Chandler y Sweller, 1992; Kalyuga, Chandler y Sweller, 1999): en geometría se aprende más cuando el texto va pegado a la figura que cuando hay que ir y venir entre los dos. Por eso las letras van sobre el dibujo, junto al punto o a la flecha.
  - **Seguir con el dedo** (Hu, Ginns y Bobis, 2015): alumnos de 9 a 13 años que recorrieron con el dedo los elementos de un ejemplo resuelto de geometría sacaron mejores notas.
- **Geometría dinámica:** arrastrar y ver qué no cambia ayuda a entender (Jones, 2002), pero importa *cómo* se usa. Para la clase 70 no hace falta arrastrar; Mover ya llega en la clase 72.
- **Para Balam:**
  - Las flechas de la recta llegan al borde de la pizarra.
  - La recta toma sola su minúscula.
  - Las posiciones cambian en cada intento, con rectas inclinadas y verticales.
  - Una pregunta pide medir la recta: así sale a la luz «la recta termina donde termina el dibujo».
  - Otra da tres puntos sobre la misma recta para nombrarla, con errores reales entre las opciones.

### Trazar un segmento con una longitud dada (ejercicio 2.1, clase 71)

- **Lo que pide la guía** (GD 7.º, págs. 112–114; LE pág. 90): ejercicio 2.1, «Trace el segmento AB con 8 cm de longitud». El ejemplo 2.4 que lo prepara es el ejemplo resuelto: con una regla se miden 4 cm **desde el 0**, se traza y se marcan y nombran los extremos F y G. Antes, la clase define rayo y segmento como partes de una recta y la longitud de AB como la distancia entre A y B; distingue A̅B̅ (el segmento, una figura) de AB (su longitud, un número): «AB = 8 cm».
- **Errores comunes:**
  - **Contar las rayitas y no los espacios.** El niño cuenta las marcas de la regla o los puntos, y le sale una unidad de más (Lehrer, Jenkins y Osana, 1998; Lehrer, 2003). En la cuadrícula es el mismo error: contar los **cruces** desde A, con A incluido, da un segmento de n − 1 cuadritos.
  - **Empezar en 1 o no alinear el 0.** El 89 % de los niños que estudiaron Irwin y Ell (2004) no sabía que el primer número de la regla marca el **final** de la primera unidad, no su comienzo. Kamii y Clark (1997, 383 niños de 1.º a 5.º) concluyen que se aprende el procedimiento sin el concepto; acertar con el objeto alineado en el 0 puede ser solo eso, procedimiento.
  - **La diagonal mide un cuadrito.** Muchos creen que la diagonal de un cuadrado mide lo mismo que el lado. En una cuadrícula esto lleva a contar cuadritos en diagonal como si fueran unidades.
  - **Segmento, rayo y recta se confunden** (los mismos estudios de la clase 70): se traza la recta, con flechas, cuando se pidió el segmento.
  - **A̅B̅ y AB son lo mismo.** El libro lo advierte: uno es la figura y el otro el número.
  - **Prototipos** (Hershkowitz): si el segmento siempre sale horizontal, uno vertical «no se mide igual». Hay que variar la dirección.
- **Carga cognitiva:**
  - **Ejemplo resuelto y luego desvanecimiento** (Renkl): primero se ve contar los espacios uno por uno; luego la ayuda se retira.
  - **Señalización** (Mayer): numerar los espacios (1, 2, 3…) sobre el segmento muestra qué se cuenta, sin texto extra.
  - **Cuidado con el ensayo y error:** si la pizarra muestra la longitud mientras se toca, el alumno puede tocar hasta que el texto diga el número pedido, sin medir. Arzarello y otros (2002) separan el arrastre «sin plan», que busca al azar, del arrastre «guiado», hacia una meta. El segundo es el que construye la idea.
- **Para Balam:**
  - En la pizarra se mide en **cuadritos**; en el cuaderno, con regla y en **cm** (el ejemplo fijo del libro, FG = 4 cm, desde el 0).
  - En 320 px los cruces van del 1 al 7: **el segmento más largo recto es de 6 cuadritos**. Los 8 cm del libro no caben; la plantilla usa de 2 a 6.
  - Lo que cuenta es la longitud, no la dirección: un segmento inclinado de 3 × 4 mide 5 cuadritos y es correcto (5² = 3² + 4²). El ejemplo y las preguntas lo piden recto, pero no se marca mal.
  - Una pregunta de opción múltiple pregunta cuánto mide un segmento dibujado, con los errores reales entre las opciones: n + 1 (contó los cruces) y n − 1.

### Resolver paso a paso con preguntas guía (ejercicio 2.2, clase 71)

- **Lo que pide el libro** (LE pág. 90, Ejemplo 2.5 → ejercicio 2.2): B está en AC, AC = 7 y AB = 4 → `AB + BC = AC` → `4 + BC = 7` → `BC = 7 − 4` → `BC = 3`. El ejercicio: G en FH, FH = 9, GH = 2 → FG = 7. La solución del libro ya tiene pasos con nombre: figura con llaves, relación, «sustituir», «trasponer términos», respuesta. Lo nuevo no es la cuenta (trasponer ya se domina, unidad 3): es **ver la parte y el todo en la figura y escribir la relación**.
- **Hasta ahora Balam corrige respuestas; aquí corrige pasos.** VanLehn (2011) comparó tutores por el tamaño de lo que revisan: los que revisan solo la respuesta final rinden d ≈ 0.31; los que revisan **cada paso**, d ≈ 0.76, casi como un tutor humano (d ≈ 0.79). Revisar sub-pasos más finos no agregó más (d ≈ 0.40). La ganancia está en el paso, no en ir más fino.
- **El dilema de la ayuda** (Koedinger y Aleven, 2007): dar demasiada ayuda y dar muy poca perjudican. La salida es una ayuda que **se retira según lo que hace cada alumno**. Salden, Aleven, Schwonke y Renkl (2010), en un tutor de geometría: retirar los pasos resueltos según el desempeño (desvanecimiento adaptativo) dio mejor transferencia en la prueba diferida que retirarlos en un orden fijo, y este mejor que solo resolver.
- **Explicar el porqué de cada paso** (Aleven y Koedinger, 2002, tutor de geometría): los alumnos que en cada paso elegían la regla que lo justifica entendieron más y transfirieron mejor. Sin revisión, los alumnos ignoran las preguntas de «explica»; elegir la razón de una lista corta y que el tutor la revise sí funciona.
- **Pedir ayuda sin intentar perjudica.** Pedir pista antes de intentar se asocia con aprender menos (Aleven y Koedinger). *Gaming the system* (Baker): pedir pista tras pista hasta que la app da la respuesta; quienes lo hacen aprenden cerca de 2/3 de lo que aprenden los demás. Un estudio de 2026 (An et al., LAK) confirma que pedir la pista antes de tiempo y leerla por encima van con menos aprendizaje. La última pista, la que da el paso resuelto, se llama *bottom-out hint*.
- **Medir «sin ayuda».** Los tutores cuentan como ayuda las pistas y los intentos: un paso con pista no cuenta como dominado (Wang y Heffernan, modelo de asistencia: sumar pistas e intentos predice mejor que solo acierto/error). ASSISTments da por dominado un tema con **3 aciertos seguidos**; estudios recientes advierten que esa regla sube los aciertos pero no siempre el aprendizaje diferido, y que hay que exigir que los aciertos sean **sin pista** y en problemas distintos.
- **El efecto Topaze** (Brousseau, contrato didáctico): si las preguntas guía son tan cerradas que la respuesta ya va dentro («¿4 más qué da 7?»), el alumno responde sin pensar la matemática. Es lo que la literatura de aula llama preguntas **embudo** (llevan a la respuesta) frente a preguntas que **enfocan** (Herbel-Eisenmann y Breyfogle, 2005): dejan el trabajo al alumno. Las preguntas guía de Balam dicen **qué meta tiene el paso**, no qué escribir.
- **Etiquetas de submeta** (Catrambone, 1998, ya en la sección de pantallas): la pregunta guía es la etiqueta del paso («¿Qué parte falta?»). Cuando se retira la pregunta, queda la etiqueta corta; al final, nada.
- **Geometría: la figura y el número** (Duval; Parzysz, ya en la clase 70): la figura se ve de golpe (aprehensión perceptiva), pero resolver pide **descomponerla** en partes (aprehensión operatoria). Poner los datos sobre la figura (llaves con 4 y 7, como en el libro) hace esa descomposición visible y evita la atención dividida (Tarmizi y Sweller, 1988).
- **Errores frecuentes** (guías de enseñanza del «postulado de la suma de segmentos»; no encontré un estudio con datos de 7.º, así que son observaciones de aula, más los errores ya documentados de la unidad 3):
  1. **Sumar cuando hay que restar:** FG = 9 + 2 = 11. Confunde el todo con una parte. FG sería más largo que FH, que lo contiene.
  2. **El todo como parte:** `FG + FH = GH`. No ve cuál segmento contiene a los otros.
  3. **Leer mal el orden de los puntos:** creer que G está entre F y H cuando no lo dice la figura; o al revés.
  4. **Confundir el segmento con su longitud:** F̅G̅ (la figura) y FG (el número). Ya en la clase 71.
  5. **Trasponer sin cambiar el signo:** `FG = 9 + 2`. Ya trabajado en el 1.11 (unidad 3).
  6. **Respuesta sin comprobar:** no ver que `7 + 2 = 9` confirma, y que 11 no puede ser.
- **Celulares sencillos:** escribir ecuaciones con el teclado del celular tapa media pantalla y obliga a interpretar lo escrito. Armar la relación tocando fichas (FG, GH, FH, +, =) y escribir solo números con el teclado numérico es más simple y se revisa sin ambigüedad.
- **Para Balam:** [ADR 0151](decisions/0151-guided-steps-with-fading-help.md).

Fuentes: [VanLehn (2011), ERIC](https://eric.ed.gov/?id=EJ946764) · [VanLehn: presentación (MIT)](https://quality.mit.edu/files/2012/01/Quality-Symposium-Kurt-VanLehn.pdf) · [Koedinger y Aleven (2007): el dilema de la ayuda](https://pslcdatashop.web.cmu.edu/KDDCup/FAQ/Koedinger-Aleven-EPR-07.pdf) · [Salden, Aleven, Schwonke y Renkl (2010)](https://link.springer.com/doi/10.1007/s11251-009-9107-8) · [Aleven y Koedinger (2002): explicar con el tutor](https://serc.carleton.edu/resources/40402.html) · [Baker: gaming the system](https://www.cs.cmu.edu/~rsbaker/gaming.html) · [Baker: retrospectiva](https://learninganalytics.upenn.edu/ryanbaker/PSCS-gaming-v6.pdf) · [An et al. (2026): el botón de pista](https://www.cs.cmu.edu/afs/cs.cmu.edu/Web/People/bmclaren/pubs/AnEtAl-RevisitingTheHintButton-LAK2026.pdf) · [Wang y Heffernan: modelo de asistencia](https://web.cs.wpi.edu/~nth/pubs_and_grants/papers/2011/FLAIRS/Wang-24_ITS_draftv8.pdf) · [Dominio con IA en ASSISTments](https://edworkingpapers.com/sites/default/files/ai26-1552.pdf) · [Crítica a «3 seguidos» (AIME-Con 2026)](https://aclanthology.org/2026.aimecon-main.76/) · [Brousseau (1984): el contrato](https://ardm.eu/guy-brousseau/guy-brousseau.com/wp-content/uploads/2012/02/84-Le-r%c3%b4le-central-du-contrat.pdf) · [Efectos del contrato didáctico (Funes)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1187912/S25C325A1nchez-Garc25C325ADa2020Efectos.pdf) · [Preguntas embudo y de enfoque](https://mathmedic.com/blog/focusing-vs-funneling-questions/) · [Duval (2016): aprehensiones de la figura](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1147994/Duval2016Las.pdf) · [Errores con la suma de segmentos (Albert)](https://www.albert.io/blog/?p=115551) · [Suma de segmentos (Bhanzu)](https://bhanzu.com/math/geometry/segment-addition-postulate)

### Elegir el punto medio y explicar por qué (ejercicio 4, clase 72)

- **Lo que pide el libro** (LE pág. 93, ejercicio 4): «Si PT = 10, identifique cuál de los siguientes puntos es el punto medio del segmento PT. Explique por qué». La figura da PQ = 1, RS = 2 y ST = 3; **QR no tiene número**. Posiciones: P 0, Q 1, R 5, S 7, T 10. El camino corto usa el lado que tiene todas sus medidas: RT = RS + ST = 2 + 3 = 5, que es la mitad de 10; luego PR = 10 − 5 = 5. QR nunca hace falta.
- **La figura engaña a favor:** está a escala y R *se ve* en medio. Se puede acertar a ojo sin saber explicar. Duval: la aprehensión perceptiva no puede establecer las propiedades de una figura; hay que separar la magnitud de lo que se ve. Un estudio de 2024 (secundaria) encontró que las tareas perceptivas son más fáciles que las discursivas: el «explique por qué» es justo el paso difícil.
- **Van Hiele:** en el nivel visual se juzga la figura como un todo («está en medio»). Los niveles dependen de la enseñanza, no de la edad, y no se saltan. Pasar a justificar con propiedades (las medidas) es el avance que pide este ejercicio.
- **Posición y longitud se confunden** (Massey et al., 2016; Petitto, 1990): no distinguir dónde está un punto de cuánto mide una parte es una dificultad documentada de la medición lineal. Aquí: leer el «2» de la llave como el lugar de un punto.
- **Las dos condiciones del punto medio:** sobre el segmento **y** a la misma distancia de los extremos. Las imágenes del concepto que el alumno ya tiene pesan más que la definición formal (Funes, 2021, con la altura del triángulo).
- **Errores probables** (no encontré un estudio de 7.º sobre el punto medio; son de estudios cercanos y criterio de aula):
  1. **A ojo:** «R, porque está en medio», sin medidas.
  2. **Olvidar la parte sin número:** 1 + 2 + 3 = 6 como el todo, la mitad es 3 y elige S porque ST = 3.
  3. **Longitud como posición:** cree que el número de la llave dice dónde está un punto.
  4. **Una sola parte:** RT = 3 (solo ST) o PR = 1 (solo PQ).
  5. **Una sola condición en la explicación:** «está en medio», sin PR = RT.
- **Explicar sin escribir:** escribir en el teclado del celular es caro; elegir la razón de una lista corta y que el tutor la revise sí mejora la comprensión (Aleven y Koedinger, 2002, ya arriba). Sobre marcos de oraciones para justificar por escrito no encontré estudios controlados, solo recursos de aula.
- **Para Balam:** [plan del ejercicio 4](midpoint-choice-plan.md). Una sola manera de resolver: la mitad, el lado con todas sus medidas, el otro lado. Sin regla deslizante: leer posiciones mezcla posición y longitud (error 3) y sería un segundo camino.

Fuentes: [Massey et al. (2016), UCLA](https://kellmanlab.psych.ucla.edu/files/massey_et_al_2016.pdf) · [Petitto (1990)](https://lchcautobio.ucsd.edu/wp-content/uploads/2015/10/Petitto-1990-Development-of-Numberline-and-Measurement-Concepts.pdf) · [Aprehensiones de la figura (Springer, 2024)](https://link.springer.com/article/10.1007/s10649-024-10317-5) · [Diagrams not drawn accurately (Loughborough)](https://repository.lboro.ac.uk/articles/journal_contribution/Diagrams_not_drawn_accurately/20850652) · [Modelo de van Hiele (Ohio)](https://education.ohio.gov/getattachment/Topics/Learning-in-Ohio/Mathematics/Model-Curricula-in-Mathematics/Van-Hiele-Model-of-Geometric-Thinking.pdf.aspx?lang=en-US) · [Las dos condiciones del punto medio (CodeSignal)](https://codesignal.com/learn/courses/midpoints-of-segments/lessons/checking-midpoint-conditions) · [Imágenes del concepto y definición (Funes, 2021)](https://funes.uniandes.edu.co/wp-content/uploads/tainacan-items/32454/1190366/Morales2021Errores.pdf) · [Marcos de oraciones (Iowa)](https://educate.iowa.gov/media/12436/download)

### Bisectores de un segmento (ejercicio 2.5, clase 72)

- **Lo que pide el libro** (LE pág. 94; GD pág. 118): «Cuando una recta pasa por el punto medio de un segmento, se dice que la recta biseca al segmento. La recta que biseca a un segmento se le llama **bisector** del segmento.» El ejemplo 2.9 traza tres rectas ℓ, m, n por B, el punto medio de AC. El ejercicio 2.5 pide lo mismo con G, punto medio de FH. La solución de la guía dice: «hay más de una solución correcta, puede trazar cualquier recta que pase por el punto G». Después, el ejemplo 2.10 concluye que por un punto pasan infinitas rectas, así que hay infinitos bisectores. En la guía, el 2.5 **cierra la clase 72** («Hasta aquí Clase 2»).
- **Lo nuevo es una sola idea:** lo que hace bisector a una recta es **solo** que pase por el punto medio. La dirección no importa.
- **Un choque con lo que ya estaba programado:** la práctica de la clase 72 llamaba «bisector» a los puntos con PA = PB fuera de AB. Eso es la **mediatriz**, que el libro enseña más adelante en 7.º con ese nombre (74 menciones en la guía). Además de adelantar un concepto con otro nombre, empujaba al error más común: creer que el bisector tiene que ser perpendicular. Se corrigió en el [ADR 0155](decisions/0155-bisector-is-any-line-through-the-midpoint.md).
- **Errores comunes** (no encontré un estudio de 7.º sobre el bisector; son de recursos de enseñanza de geometría y de estudios cercanos):
  1. **El bisector tiene que ser perpendicular.** Por reflejo se traza la recta en ángulo recto, y la inclinada «no cuenta». Las guías de enseñanza advierten que hay que tratar bisector y mediatriz como dos ideas distintas: un segmento tiene infinitos bisectores y una sola mediatriz. Es el fenómeno de los **prototipos** (Hershkowitz), ya visto en la clase 70.
  2. **Pasar cerca del punto medio y no por él.** La figura engaña: a ojo «se ve» que pasa (Duval, aprehensión perceptiva; ya en el ejercicio 4).
  3. **Pasar por un extremo** (F o H) en vez del punto medio.
  4. **La recta del propio segmento.** Pasa por G, pero cubre todo el segmento en vez de cortarlo en G. Las definiciones usuales la dejan fuera.
  5. **La misma recta dos veces**, trazada por otros cruces: parecen dos, pero es una (dos puntos definen una sola recta, el ejemplo 2.11).
  6. **Solo hay 3.** El «a lo sumo 3» del libro se puede leer como un límite. Por eso Balam dice «Traza 3» y cierra con «podrías trazar muchas más», un puente al ejemplo 2.10.
  7. **Recta, segmento y rayo se confunden** (estudios turcos con secundaria: ver la clase 70). Por eso la pizarra solo ofrece la herramienta Recta.
- **Teoría de la variación** (Marton; Watson y Mason, 2006): se aprende qué es esencial en un concepto viendo **qué cambia y qué se mantiene**. Aquí cambia la dirección y se mantiene «pasa por el punto medio». Los **no-ejemplos** (pasa por un extremo, pasa al lado) separan lo esencial. Hay estudios de laboratorio en los que los ejemplos variados ayudan a extender el concepto, y los ejemplos parecidos dejan una idea demasiado estrecha.
- **Carga cognitiva:**
  - Un ejemplo resuelto antes de practicar: el ejemplo 2.9 va en el cuaderno.
  - Una sola herramienta en la pizarra (Recta), la misma de la clase 70: no hay nada nuevo que aprender a usar.
  - Una sola cosa que mirar: «¿pasa por el punto medio?». La pista no habla de ángulos.
  - La ayuda se retira: la primera pantalla dice dónde empezar; la tercera, no.
- **Herramienta:** no hace falta una nueva. Girar una recta alrededor del punto medio mostraría bien los «infinitos» (arrastre guiado, Arzarello), pero sería una herramienta para un solo ejercicio. El giro ya está pensado para los ángulos (unidad 5). Trazar las rectas a mano es lo que pide la tarea del cuaderno.
- **Para Balam:** [plan del ejercicio 2.5](bisector-practice-plan.md). Tres pantallas: trazar una recta por el punto medio; decir si una ℓ **inclinada** es bisector (pasa por el punto medio, por un extremo o al lado); trazar tres distintas.

Fuentes: [Bisector de un segmento: definición y errores (Bhanzu)](https://bhanzu.com/math/geometry/segment-bisector) · [Illustrative Mathematics, Geometría 2.14](https://im.kendallhunt.com/HS/teachers/2/2/14/index.html) · [CPALMS: la mediatriz y la equidistancia](https://cpalms.org/PreviewStandard/Preview/15701) · [Teoría de la variación (Cambridge Mathematics)](https://cambridgemaths.org/Images/espresso_20_variation_theory_in_mathematics_education.pdf) · [Ejemplos variados y parecidos (Indiana)](https://pc.cogs.indiana.edu/papers/variationpreparation.pdf) · [Teoría de la variación (HKU)](https://kb.edu.hku.hk/approaches_variation_theory/) · [Variación con alumnos que batallan (Research School)](https://researchschool.org.uk/devon/news/variation-theory-as-a-tool-to-reach-struggling-learners-in-maths) · [Errores con segmento y rayo (IOJET)](https://distantreader.org/stacks/journals/iojet/iojet-1777.pdf)

### Puntos colineales (clase 73, ejercicios 2.6 y 2.7)

- **Lo que pide el libro** (LE págs. 94–96; GD págs. 118–120): por un punto pasan infinitas rectas, pero **dos puntos definen una y solo una** (ejemplos 2.10 y 2.11). «Dos o más puntos son colineales si están en una misma recta». Para comprobarlo, el ejemplo 2.12 **traza una recta** y mira cuál queda fuera. El ejemplo 2.13 y el ejercicio 2.7 piden hallar los tres colineales entre siete puntos.
- **Lo nuevo es una sola idea:** son colineales cuando **una** recta pasa por todos, y se comprueba trazándola, no mirando.
- **Errores probables** (hay poca investigación para esta edad; son de recursos de enseñanza y estudios cercanos):
  1. **Juzgar a ojo** (Duval, aprehensión perceptiva): tres puntos que «parecen» alineados y uno está a un cuadrito.
  2. **Prototipos** (Hershkowitz): solo cuentan las filas horizontales; una inclinada «no es recta».
  3. **Solo separados por igual o en orden alfabético.**
  4. **«Dos puntos no son colineales»** o «se necesitan tres».
  5. **Muchas rectas por dos puntos** (confunde 2.10 con 2.11).
  6. **Definición circular** (recta: puntos colineales; colineal: en una recta): comprobar trazando rompe el círculo.
- **Para Balam:** [plan de la clase 73](collinear-practice-plan.md), [ADR 0156](decisions/0156-collinear-is-checked-by-drawing-the-line.md).

### Examen de la unidad 5: construir, no elegir (ADR 0172)

- **Escribir la respuesta ayuda a recordar tanto o más que elegirla, siempre que el alumno pueda acertar** (Smith y Karpicke, 2014; Rowland, 2014). Los metaanálisis no se ponen de acuerdo: Adesope (2017) encontró lo contrario.
- **Errores típicos:** leer la escala equivocada del transportador y confundir el complemento (90°) con el suplemento (180°).
- **Construcciones:** las guías de aula califican por separado el proceso (arcos, marcas) y el resultado. En geometría digital, un trazo medido a ojo puede verse bien sin ser una construcción correcta.

**Para Balam:** el examen pide trazar, escribir y construir en los mismos tableros de las clases. Elegir entre dibujos solo muestra que el alumno reconoce la construcción, no que sabe hacerla.

Fuentes: [Smith y Karpicke (2014)](https://learninglab.psych.purdue.edu/downloads/2014/2014_Smith_Karpicke_Memory.pdf) · [Greving y Richter (2018)](https://www.frontiersin.org/articles/10.3389/fpsyg.2018.02412/pdf) · [Comparación de formatos (UMC Utrecht)](https://researchinformation.umcutrecht.nl/en/publications/the-battle-of-question-formats-a-comparative-study-of-retrieval-p/) · [Errores con ángulos (DergiPark)](https://dergipark.org.tr/en/download/article-file/1917468) · [Escala del transportador (Open University)](https://www.open.edu/openlearn/mod/oucontent/view.php?id=83403&section=3.1) · [Validez de construcciones en geometría digital (Springer)](https://link.springer.com/content/pdf/10.1007/s10758-004-6999-x.pdf)

### Octavo y noveno: un grado se apoya en el anterior (ADR 0173)

> Investigación hecha el 2026-12-18 para las 12 primeras clases de 8.º (polinomios, despeje, ecuaciones con dos variables) y de 9.º (polinomios, productos notables, factorización).

**Lo que el alumno trae del grado anterior**

- **Las lagunas de grados anteriores pesan en el grado nuevo.** Un informe de TNTP encontró que los alumnos con lagunas de grados anteriores rinden menos en álgebra, y que importa cómo las atiende el docente. Cuando falta conocimiento previo, la memoria de trabajo se satura y lo nuevo no entra (Alreshidi, 2023). La evidencia no es unánime: un estudio de 2015 no encontró ese efecto.
- **La propia Guía del Docente de 8.º lo confirma.** En las pruebas diagnósticas de 2016, solo el 32 % de los alumnos de institutos resolvió 5(2a + 3b), y el 6 % resolvió (7x + 5y) − 2(3x − 2y). La guía pide empezar con números sencillos y recuerda que hacen falta los números negativos de la unidad 1 de 7.º.

**Cómo enseñar cuando el alumno sabe más**

- **Ejemplos resueltos en álgebra (Sweller y Cooper, 1985).** Es el estudio que dio origen al efecto del ejemplo resuelto, y fue justamente en álgebra. Usaron **pares ejemplo-problema**: un ejemplo resuelto y enseguida un problema parecido. Quienes estudiaron ejemplos acertaron más y más rápido. La guía de 8.º y 9.º sigue el mismo orden: ejemplo, ejercicio, solución.
- **Efecto de inversión de la pericia (Kalyuga, 2003 y 2007).** Lo que ayuda al principiante estorba al que ya sabe: un ejemplo completo le hace leer pasos que ya domina. La solución es retirar la ayuda poco a poco, y mejor si se retira según cómo responde cada alumno que con un orden fijo (Salden y otros, 2010). En 9.º, un alumno que domina la distributiva necesitará menos pasos guiados que en 8.º.
- **Ejemplos con un error (Booth y otros, 2013).** Mezclar ejemplos correctos con ejemplos que tienen un error, y pedir al alumno que encuentre el error, mejoró la comprensión del álgebra más que ver solo ejemplos correctos. Ayudó sobre todo a los alumnos con menos conocimiento previo. Siempre van después de un ejemplo correcto, y el error queda marcado como error.

**Errores comunes de cada tema**

| Tema | Error típico | Qué lo explica | Qué ayuda |
| --- | --- | --- | --- |
| Términos semejantes | 5x + 4 = 9x; x² + x² = x⁴ | Juntar todo lo que está escrito junto | Sustituir un número y ver que no da lo mismo |
| La letra como objeto (Küchemann, 1981) | 3a + 2b son «3 manzanas y 2 bananos» | Leer la letra como una cosa, no como un número | Evitar las frutas; decir «3 por un número» y sustituir |
| Signo menos delante del paréntesis | −(5a − 2b) = −5a − 2b | Cambiar solo el primer signo | Ver el menos como −1 que multiplica a cada término |
| Multiplicar monomios | x · x = 2x; (−2a)² = −4a² | Sumar en vez de multiplicar; el exponente 1 que no se escribe | Escribir la multiplicación repetida: x × x, (−2a) × (−2a) |
| Cuadrado de un binomio | (a + b)² = a² + b² | Repartir la potencia como si fuera una multiplicación | El rectángulo dividido en 4 partes, que usa la guía |
| Factorización | Sacar un factor que no es el mayor; olvidar el 1 | Detenerse antes de terminar | Comprobar multiplicando de vuelta |
| Despeje | Dividir solo un término; «cambia de lado, cambia de signo» mal aplicado | El signo igual leído como «da»; la regla sin la razón | Hacer lo mismo a los dos lados (la balanza) |
| Ecuación con dos variables | Creer que tiene una sola solución | En 7.º, cada ecuación tenía un solo valor | La tabla de pares de la guía (jabones: 1 y 7, 3 y 4, 5 y 1) |

- **El signo igual (Knuth y otros, 2006).** De 177 alumnos de 6.º a 8.º, la mayoría lo leía como «aquí va el resultado» y no como «los dos lados valen lo mismo». Quienes lo entendían como igualdad resolvían mejor las ecuaciones, aun con la misma nota en matemáticas. Esto pesa en el despeje de 8.º.
- **«Cambia de lado, cambia de signo».** Las investigaciones sobre despejar fórmulas (MTU, Irlanda; RSC) encuentran que esta regla, sin la razón, causa muchos errores. Palabras como «pasar» o «llevar al otro lado» hacen creer que los términos saltan. La guía de 8.º usa la transposición (ejemplo 1.2), pero primero despeja haciendo lo mismo a ambos lados (ejemplo 1.1).
- **El modelo de área (rectángulos y fichas de álgebra).** La guía lo usa para la distributiva, los productos notables y la factorización. Hay pocos estudios controlados que midan su efecto; la mayoría son materiales de aula. Su límite: no existe un «área negativa», así que con signos menos el dibujo ya no sirve.

**Para Balam:**

- El camino de un alumno no se corta al cambiar de grado: si un alumno de 8.º no terminó 7.º, sigue donde quedó (ADR 0018, ADR 0049).
- Las primeras clases de 8.º y 9.º empiezan con un repaso corto de lo que necesitan del grado anterior: signos, distributiva, multiplicación de monomios (ADR 0052).
- Las plantillas empiezan con números sencillos y positivos, y luego agregan negativos y fracciones.
- Cada error típico de la tabla tiene su propia línea de retroalimentación, que dice por qué está mal.
- En el despeje se dice «hacemos lo mismo a los dos lados», no «pasa al otro lado».
- Los rectángulos se usan donde todos los términos son positivos.

Fuentes: [Sweller y Cooper (1985), en Wikipedia](https://en.wikipedia.com/wiki/Worked-example_effect) · [Kalyuga (2007)](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf) · [Inversión de la pericia (Wikipedia)](https://en.wikipedia.org/wiki/Expertise_reversal_effect) · [Salden y otros (2010)](https://link.springer.com/doi/10.1007/s11251-009-9102-0) · [Booth y otros (2013), proyecto IES](https://ies.ed.gov/use-work/awards/improving-students-skill-solving-equations-through-better-encoding-algebraic-concepts) · [Ejemplos incorrectos (Journal of Mathematics Education)](https://journalofmathed.scholasticahq.com/article/89954.pdf) · [Knuth y otros (2006)](https://labweb.education.wisc.edu/knuth/taar/papers_rep_pub/JRME2006.pdf) · [Küchemann y la letra como objeto (Open University)](https://www.open.ac.uk/blogs/MathEd/?p=1118) · [Letra como objeto (Springer, 2025)](https://link.springer.com/article/10.1007/s10649-025-10428-7) · [Errores al simplificar polinomios (Anderson, MUN)](https://research.library.mun.ca/7640/3/Anderson_AnnGladys.pdf) · [Términos semejantes (HKBU)](https://scholars.hkbu.edu.hk/en/publications/understanding-students-misconceptions-in-combining-like-terms/) · [Despejar fórmulas (RSC)](https://edu.rsc.org/maths/changing-the-subject/2000159.article) · [Errores de transposición (MTU)](https://mathematics.mtu.ie/common-errors-and-misconceptions) · [Freshman's dream (Wikipedia)](https://en.wikipedia.com/wiki/Freshman%27s_dream) · [Errores al factorizar (CPALMS)](https://cpalms.org/PreviewStandard/Preview/15498) · [Fichas de álgebra (Wikipedia)](https://en.wikipedia.com/wiki/Algebra_tile) · [Ecuaciones con muchas soluciones (TI)](https://education.ti.com/en/building-concepts/activities/expressions/sequence1/what-is-a-solution-to-a-system-of-equations) · [Lagunas de grados anteriores (EdWeek)](https://www.edweek.org/teaching-learning/a-subset-of-math-skills-predicts-algebra-1-success-what-are-they/2025/05) · [Conocimiento previo (Frontiers, 2023)](https://frontiersin.org/articles/10.3389/feduc.2023.1050468/full)

### Polinomio por un número (8.º, clase 120, ejercicio 1.8)

- **Lo que pide la guía** (Guía del Docente, 8.º, pág. 6, Ejemplo 1.8): `5(2a + 3) = 5 × 2a + 5 × 3 = 10a + 15`, `(2a − 3) × (−3) = −6a + 9` y `(20a − 12b) × (−¼) = −5a + 3b`. Siempre escribe una línea con cada multiplicación antes del resultado. El ejercicio pide `7(5x + 4y)`, `−4(2a − 3b)`, `(12x − 16y) × (−¼)` y `(14a − 7b) × (−⅐)`.
- **Casi todo ya se vio en 7.º.** En la clase 47 (g7-c047, «Binomio por un número») el alumno multiplicó `2(6x − 4)` y `(5x + 3) × 7`, con la imagen de las copias («haz dos copias y pon el espejo»), y el menos ya va con su número. Por la inversión de la pericia (Kalyuga), aquí basta un ejemplo resuelto corto con la misma imagen en una línea, y la ayuda se retira pronto.
- **Lo nuevo son dos cosas:** dos letras distintas (`5x + 4y`), y **multiplicar por una fracción negativa** (`12x × (−¼) = −3x`): el coeficiente se divide entre 4. La guía elige números que se dividen exacto.
- **El error está en la segunda multiplicación** (Ayres, 2001 y 2006; ver el 1.13): primero cada multiplicación por separado y después todo junto. Los materiales de recuperación de Virginia y CPALMS señalan el mismo error principal: multiplicar solo el primer término (`7(5x + 4y)` → `35x + 4y`). Según Paul Dawkins, pasa más cuando el segundo término es solo un número, como en `5(2a + 3)`.
- **Errores que la práctica debe reconocer**, cada uno con su propia línea que dice por qué:
  1. Multiplicar solo el primer término: `35x + 4y`.
  2. Sumar en vez de multiplicar: `7 × 5x` → `12x`.
  3. Perder el signo con un número negativo: `−4 × (−3b)` → `−12b`. El menos va con su número: `(−4) × (−3b) = +12b`.
  4. Con la fracción, multiplicar por el de abajo en vez de dividir: `12x × (−¼)` → `−48x`.
  5. Escribir `1b`: con la fracción puede quedar coeficiente 1 (`(14a − 7b) × (−⅐) = −2a + b`).
- **Señalar qué multiplica a qué** (ADR 0130, Mayer): marcar el número de afuera y el término que multiplica en ese paso. No encontré estudios que prueben las flechas («arcos») de la distributiva como ayuda. Lo que sí está medido es que el alumno reacciona a cómo *se ve* la expresión (Kirshner, saliencia visual), así que el resaltado de cada par es la opción con respaldo.

Fuentes del 1.8: [Ayres (2001)](https://doi.org/10.1006/ceps.2000.1051) · [Ayres (2006)](https://doi.org/10.1002/acp.1245) · [Virginia DOE: aplicar la distributiva](https://www.doe.virginia.gov/home/showpublisheddocument/63749/638893731789300000) · [CPALMS: distribuir a un solo término](https://cpalms.org/PreviewStandard/Preview/15497) · [Paul Dawkins: errores comunes de álgebra](https://tutorial.math.lamar.edu/extras/commonerrors/AlgebraErrors.aspx) · [Anderson: errores al simplificar polinomios (MUN)](https://research.library.mun.ca/7640/3/Anderson_AnnGladys.pdf) · [Kirshner y Awtry: saliencia visual](https://lchc.ucsd.edu/MCA/Paper/KA5formatted.pdf)

### Polinomio entre un número (8.º, clase 120, ejercicio 1.9)

- **Lo que pide la guía** (Guía del Docente, 8.º, pág. 6, Ejemplo 1.9): convertir la división en multiplicación por el recíproco y luego distribuir: `(6y + 2) ÷ 2 = (6y + 2) × ½ = 6y × ½ + 2 × ½ = 3y + 1`, y `(4m − 6n + 2) ÷ ⅔ = (4m − 6n + 2) × 3/2 = 6m − 9n + 3`. Al margen da «otra forma»: escribir la fracción `(6y + 2)/2` y simplificar. El ejercicio pide `(−8x + 6y) ÷ 2`, `(5a − 15b) ÷ (−5)` y `(12x − 9y) ÷ 3/2` (respuestas `−4x + 3y`, `−a + 3b`, `8x − 6y`).
- **Un solo camino: el recíproco.** Es el método principal de la guía, sirve igual para los tres incisos (también para dividir entre una fracción, donde la raya de fracción daría una fracción dentro de otra) y reutiliza lo que el alumno acaba de practicar en el 1.8: `(12x − 16y) × (−¼)` ya era dividir entre −4. Enseñar dos métodos a la vez suma carga sin necesidad (Sweller). La «otra forma» no se enseña aquí.
- **Lo nuevo es un solo paso:** cambiar `÷ n` por `× 1/n`, y con una fracción, voltearla (`÷ 3/2` → `× 2/3`). Lo demás es la distributiva del 1.8. Por la inversión de la pericia (Kalyuga), el ejemplo resuelto puede ser corto y centrarse en ese paso.
- **El recíproco sin razón falla.** Tirosh (2000) encontró que muchos saben «voltear y multiplicar» pero no saben por qué, y un error típico es voltear el número equivocado (el dividendo en vez del divisor). La razón en una línea: dividir entre 2 es sacar la mitad, y la mitad es multiplicar por ½.
- **La raya de fracción invita a tachar mal.** Con `(6y + 2)/2` aparece la cancelación ilegal (`(x + 2)/2 = x`), causada por la saliencia visual y por no distinguir términos de factores (Ruhl y otros, 2011; Kirshner). Otra razón para no usar la «otra forma» todavía.
- **Errores que la práctica debe reconocer**, cada uno con su línea que dice por qué:
  1. Dividir solo el primer término: `(−8x + 6y) ÷ 2` → `−4x + 6y`. Es el mismo error del 1.8 con otra cara.
  2. Voltear mal o no voltear: `÷ 3/2` → `× 3/2` (`18x − 27/2 y`). Si aparecen fracciones donde no debería haber, algo se volteó mal.
  3. Perder el signo al dividir entre un negativo: `(5a − 15b) ÷ (−5)` → `a − 3b` o `−a − 15b`. El recíproco de −5 es −⅕: el signo se queda.
  4. Escribir `−1a` en vez de `−a`.
- **Para Balam:** ejemplo resuelto con la línea del recíproco resaltada (lo que cambia, ADR 0130), luego preguntas con ayuda («¿Por qué número se multiplica?») y después sin ella (ADR 0174). Plantillas con divisores que dividen exacto y distintos de 2, −5 y 3/2.

### Dos paréntesis y reducir (8.º, clase 121, ejercicio 1.10)

- **Lo que pide la guía** (Guía del Docente, 8.º, pág. 6, Ejemplo 1.10): `2(−8a + b) − 3(2a − 4b) = −16a + 2b − 6a + 12b = −16a − 6a + 2b + 12b = −22a + 14b`. Tres líneas: quitar los dos paréntesis, juntar los semejantes y reducir. Al margen recuerda `a(b + c) = a × b + a × c`. El ejercicio pide `4(a + b) + 2(2a + b)`, `2(3x − y) + 3(x + 2y)`, `6(4x + y) − 7(x − 2y)` y `3(5a − b) − 2(2a − 2b)` (respuestas `8a + 6b`, `9x + 4y`, `17x + 20y`, `11a + b`).
- **No hay nada nuevo, hay más cosas juntas.** Cada pieza ya se practicó: la distributiva (1.8), el menos de afuera (1.6 y 1.8) y reducir semejantes (1.5 y 1.6). Lo difícil es que todas van en un mismo problema, así que hay muchos elementos que interactúan (Sweller). Cuando pasa eso, conviene presentar las piezas **por separado y luego juntas** (Pollock, Chandler y Sweller, 2002). Es lo mismo que funcionó en el 1.14 de 7.º (`4(x − 2) + 1 = −5(x − 5) − 5`), que tiene la misma estructura.
- **Un orden fijo, el de la guía:** primero quitar cada paréntesis, después juntar y al final reducir. Los materiales de práctica (Albert, Lumen, NCETM) enseñan el mismo orden: «primero distribuye, después reduce». Por la inversión de la pericia (Kalyuga), en este punto el alumno ya domina cada paréntesis, así que basta con un paso por paréntesis, no un paso por cada multiplicación.
- **El menos de en medio es el número de afuera:** en `− 3(2a − 4b)` el que multiplica es `−3`, no `3`. Es la regla de Balam de que el menos va con su número: `(−3) × (−4b) = +12b`. Herscovics y Linchevski (1991) llaman a este error *separar el signo del término*. Vlassis (2004) explica que aquí el menos hace dos papeles a la vez: restar y ser negativo.
- **Dónde se equivocan** (Ayres, 1995 y 2001): los errores de signo se juntan en el **segundo** paréntesis y en su **segunda** multiplicación. Ahí se satura la memoria de trabajo, aunque el alumno sepa la regla. Por eso la ayuda va sobre todo en el segundo paréntesis.
- **Errores que la práctica debe reconocer**, cada uno con su línea que dice por qué:
  1. El negativo multiplica solo al primer término: `−3(2a − 4b)` → `−6a − 4b`. Anderson (MUN) lo registra como «distribuir parcialmente un negativo».
  2. Separar el menos de su número: `− 3(2a − 4b)` → `− 6a − 12b`. Aquí se multiplicó por `3` y el menos se puso solo al principio.
  3. Restar antes de multiplicar: `2(−8a + b) − 3(…)` → `−1(…)`. Es leer de izquierda a derecha (Linchevski y Livneh, 1999).
  4. Juntar términos que no son semejantes: `−16a + 2b` → `−14ab` o `−14a`. Ya era un error del 1.5.
  5. Perder el signo al juntar: al mover `−6a` junto a `−16a` se escribe `+6a`. El término se mueve con su signo.
  6. Escribir `1b`: el inciso d da `11a + b`.
- **Para Balam:**
  - Un ejemplo resuelto con una tarjeta por línea de la guía. En cada una se resalta solo lo que cambia: el primer paréntesis, el segundo con su `−3` marcado, y luego los semejantes del mismo color (ADR 0130).
  - Después, preguntas con ayuda que piden escribir cada paréntesis por separado, luego el resultado reducido, y la ayuda se va retirando. Al final, un problema sin pasos (ADR 0174).
  - Plantillas con un caso de `+` entre paréntesis y otro de `−` (ahí está la dificultad). Algunos casos dejan coeficiente 1. Ninguno usa los números de la tarea.
  - Repaso del 1.9.

Fuentes del 1.10: [Ayres (2001)](https://doi.org/10.1006/ceps.2000.1051) · [Pollock, Chandler y Sweller (2002)](https://doi.org/10.1016/S0959-4752(01)00005-6) · [Anderson: errores al simplificar polinomios (MUN)](https://research.library.mun.ca/7640/3/Anderson_AnnGladys.pdf) · [Theba, Pournara y Takker (2024), Pythagoras: paréntesis](https://scielo.org.za/pdf/pythagoras/v45n1/04.pdf) · [Wits: errores con paréntesis en 10.º](https://wiredspace.wits.ac.za/bitstreams/4a8b863a-53bd-44a9-9f29-e83caafa3a59/download) · [Paul Dawkins: errores comunes de álgebra](https://tutorial.math.lamar.edu/Extras/CommonErrors/AlgebraErrors.aspx) · [Albert: distribuir y luego reducir](https://www.albert.io/blog/?p=115501) · [NCETM KS3 1.4](https://www.ncetm.org.uk/media/zeeniedj/ncetm_ks3_cc_1_4.pdf)

Fuentes del 1.9: [Tirosh (2000), JRME](https://www.nctm.org/Publications/journal-for-research-in-mathematics-education/2000/Vol31/Issue1/Enhancing-Prospective-Teachers_-Knowledge-of-Children_s-Conceptions_-The-Case-of-Division-of-Fractions/) · [Ruhl, Belward y Balatti (2011): cancelación](https://researchonline.jcu.edu.au/21097/1/Volcanic_Delta_2011_Proceedings_ruhl_belward_balatti.pdf) · [Lumen: dividir un polinomio entre un monomio](https://courses.lumenlearning.com/uvu-introductoryalgebra/chapter/9-5-dividing-polynomials-by-a-monomial/) · [Bhanzu: dividir solo el primer término](https://bhanzu.com/math/algebra/dividing-polynomials-by-monomials) · [UNG: cancelar partes de una suma](https://ung.edu/learning-support/video-transcripts/mistake-3-cancelling-parts-of-a-sum.php)

### Polinomios en fracción (8.º, clase 121, ejercicio 1.11)

- **Lo que pide la guía** (Guía del Docente, 8.º, pág. 7, Ejemplo 1.11): `(3x + 2y)/2 − (2x − y)/3 = 3(3x + 2y)/6 − 2(2x − y)/6 = (3(3x + 2y) − 2(2x − y))/6 = (9x + 6y − 4x + 2y)/6 = (5x + 8y)/6`. Al margen muestra cada fracción convertida y una «otra forma»: `5/6 x + 4/3 y`. El ejercicio pide `(x + 5y)/2 + (4x − 3y)/5` y `(x + 2y)/3 − (2x − y)/2` (respuestas `(13x + 19y)/10` y `(−4x + 7y)/6`). Ejercicios adicionales: `(2a + 2b)/3 + (a + b)/4` y `(a − b)/2 − (2a + b)/3`.
- **Es el ejercicio con más elementos que interactúan hasta ahora.** Junta cinco piezas: m.c.m. (7.º), fracción equivalente (7.º), distributiva (1.8), el menos de afuera (1.10) y reducir semejantes (1.5). Además hay que sostener el denominador mientras se trabaja arriba. Por eso conviene **separar las piezas y después juntarlas** (Pollock, Chandler y Sweller, 2002), igual que en el 1.10.
- **Lo único nuevo:** el numerador es un polinomio, así que el número que agranda la fracción multiplica **a todo el numerador**. La raya de la fracción agrupa como un paréntesis. La guía lo hace visible escribiendo `3(3x + 2y)`: se conserva el paréntesis.
- **El m.c.m. como en 7.º, no una analogía nueva.** Se probó empezar con `1/3 − 1/4` y el profesor lo descartó: los alumnos no ven la relación y la tarjeta se vuelve una cosa más que recordar. En su lugar se usa el procedimiento que ya conocen (ADR 0141): escribir 6 múltiplos de cada denominador, marcar los que se repiten y tomar el más pequeño. Después, dividir el m.c.m. entre cada denominador y poner ese número arriba. Para bajar la carga:
  - **Una fracción por tarjeta** (*segmenting*, Mayer): la primera fracción y la segunda van en pasos separados, cada una con su división `12 ÷ 3 = 4`.
  - **Marcar solo lo que se busca** (*signaling*, ADR 0130): en las listas solo se marcan los comunes. Con estos denominadores casi siempre hay uno solo.
  - **Siempre los mismos pasos, en el mismo orden.** Se escriben igual en el ejemplo, en las preguntas y en el cuaderno.
  - **La ayuda se retira poco a poco:** las preguntas guiadas muestran las dos listas y después ya no. Si se equivoca, las listas aparecen junto a la retroalimentación.
- **Nombres para los pasos** (Catrambone, *subgoal labels*): un título corto y general en cada paso del ejemplo resuelto ayuda a ver la estructura y a transferirla. Cuatro pasos, como las líneas de la guía: *busca el m.c.m.*, *la primera fracción*, *la segunda fracción*, *una sola fracción*, *quitar paréntesis*, *reducir*.
- **La «otra forma»** (`5/6 x + 4/3 y`) agrega una idea más sin que la tarea la pida. Por redundancia (Sweller) queda fuera de la práctica.
- **Errores que la práctica debe reconocer**, con el ejemplo de la guía:
  1. Sumar arriba con arriba y abajo con abajo: en el inciso a, `(5x + 2y)/7`. Es el error más común con fracciones numéricas y pasa igual a las algebraicas.
  2. Cambiar solo el denominador: `(3x + 2y)/6 − (2x − y)/6`.
  3. Multiplicar solo el primer término del numerador: `3(3x + 2y)` → `9x + 2y`.
  4. El menos solo al primer término del segundo numerador: `− 2(2x − y)` → `− 4x − 2y`, que da `(5x + 4y)/6`. Es el error del 1.10; los materiales coinciden en que es el más frecuente al restar fracciones algebraicas.
  5. Quitar el denominador como si fuera ecuación: `5x + 8y`. La literatura lo llama *equationalization* o *de-fractionalization*: con una ecuación se puede multiplicar todo por 6, con una expresión no.
  6. Tachar términos: `(9x + 6y …)/6` → tachar el `6` de abajo con el de `6y`. Solo se tachan factores, no términos (Ruhl, Belward y Balatti, 2011).
- **Para Balam:**
  - Un ejemplo resuelto con tarjetas, cada una con su nombre de paso. La primera busca el m.c.m. con listas de múltiplos.
  - Piezas por separado: una pregunta que solo convierte una fracción, otra con el mismo denominador que solo junta y resta. Después, las dos juntas con ayuda, y al final sin ella (ADR 0174).
  - Plantillas con un caso de `+` y otro de `−`; denominadores pequeños (2, 3, 4, 5), primos entre sí, para que el m.c.m. sea el producto y no se vuelva otro problema. Ninguno usa los números de la tarea ni deja una fracción que se pueda simplificar.
  - Reutilizar el m.c.m. y las fracciones de 7.º (`unlike-fractions.js`).
  - Repaso del 1.10.

Fuentes del 1.11: [Pollock, Chandler y Sweller (2002)](https://doi.org/10.1016/S0959-4752(01)00005-6) · [Catrambone: aprendizaje por submetas](https://mrbartonmaths.com/resourcesnew/8.%20Research/Problem%20Solving/The%20Subgoal%20Learning%20Model.pdf) · [Rudolph: fracciones algebraicas por analogía (Delaware)](https://www1.udel.edu/artsci/DTI/units/2015/03/Units/15.03.09.pdf) · [Ruhl, Belward y Balatti (2011): cancelación](https://researchonline.jcu.edu.au/21097/1/Volcanic_Delta_2011_Proceedings_ruhl_belward_balatti.pdf) · [Errores al simplificar fracciones algebraicas en 10.º](https://www.researchgate.net/publication/331299570_Dealing_With_Grade_10_Learners'_Misconceptions_and_Errors_When_Simplifying_Algebraic_Fractions) · [Errores al sumar fracciones en 7.º (EJMSTE)](https://www.ejmste.com/download/misconception-on-addition-and-subtraction-of-fractions-in-seventh-grade-middle-school-students-12070.pdf) · [Expresión o ecuación (SBCC)](https://209-129-54-249.sbcc.edu/mathematics/mathlab/docs/worksheets/mix_of_rational_expressions_and_equations.pdf) · [Paul Dawkins: expresiones racionales](https://tutorial.math.lamar.edu/classes/alg/RationalExpressions.aspx)

## 3. Comunicación entre la escuela y las familias

- **Kraft y Rogers:** mensajes personalizados del maestro a las familias mejoraron la permanencia de los alumnos. Kraft considera los mensajes cortos el canal **menos usado y con más potencial**.
- **Bergman y Chan (2017):** alertas por texto a las familias redujeron las materias reprobadas y aumentaron la asistencia (+17 % de clases), sin mejorar los exámenes estandarizados. Es un borrador de investigación y uno de los autores tenía relación con la empresa.
- **El efecto se desvanece:** en Chile, el impacto fue mayor justo después del mensaje y bajó con los días.
- **Saturación:** demasiados mensajes, o mensajes irrelevantes, provocan **fatiga**: las familias silencian las notificaciones o abandonan el grupo. La recomendación es **pocos mensajes, útiles y dirigidos**.
- **Brecha:** el correo electrónico deja fuera a familias de bajos ingresos, mientras que el celular llega a casi todas. Bergman encontró poca adopción de las plataformas en escuelas de bajos ingresos, y un ensayo encontró que el uso de una app cayó cuando terminó el apoyo intensivo.

**Para Balam:** cada aviso debe ser importante y estar dirigido a quien le sirve. La app debe ser tan fácil que no necesite capacitación para seguir usándose.

Fuentes: [Kraft (2017), Harvard](https://scholar.harvard.edu/sites/scholar.harvard.edu/files/mkraft/files/kraft_2017_engaging_parents_through_better_communication_systems_el.pdf) · [Bergman y Chan](https://conference.iza.org/conference_files/EcoEdu_2017/chan_e25715.pdf) · [NBER w24450](https://www.nber.org/system/files/working_papers/w24450/w24450.pdf) · [J-PAL](https://www.povertyactionlab.org/print/pdf/node/2353) · [Annenberg, Brown](https://annenberg.brown.edu/publications/can-technology-transform-communication-between-schools-teachers-and-parents-evidence) · [Boston Fed](https://www.bostonfed.org/publications/communities-and-banking/2016/spring/the-underutilized-potential-of-teacher-parent-communication.aspx) · [KQED MindShift](https://kqed.org/mindshift/42715/what-can-be-done-to-improve-parent-teacher-communication) · [Romper: administrative parenting](https://www.romper.com/parenting/the-hidden-back-to-school-supply-parents-cant-buy-more-bandwidth-the-rise-of-administrative-parenting) · [EdWeek (2015)](https://www.edweek.org/leadership/probing-the-impact-of-parent-teacher-digital-communication/2015/09)

---

## 4. Diseño para todas las personas (UX)

### Leyes de UX (Jon Yablonski, *Laws of UX*)
- **Ley de Hick:** más opciones = más tiempo para decidir. → Pocas opciones por pantalla.
- **Ley de Jakob:** la gente espera que tu app funcione como las que ya usa. → Usar patrones conocidos de Android y WhatsApp, sin inventar.
- **Ley de Fitts:** los botones grandes y cercanos se tocan más rápido. → Botones grandes al alcance del pulgar.
- **Ley de Miller:** agrupar la información en bloques.
- **Ley de Tesler:** la complejidad no desaparece, solo se mueve. → Que la cargue la app (el código), no la familia.

Fuentes: [Laws of UX](https://lawsofux.com/cognitive-load/index.md) · [Adobe: Laws of UX](https://blog.adobe.com/en/publish/2018/04/17/ux-designers-need-check-laws-ux) · [Laws of UX, 2.ª ed. (O'Reilly)](https://oreilly.com/library/view/laws-of-ux/9781098146955)

### "No me hagas pensar" y carga cognitiva
- **Steve Krug, *Don't Make Me Think*:** cada pantalla debe entenderse sin pensar.
- **Nielsen Norman Group:** quitar el desorden visual, aprovechar lo que el usuario ya conoce y que el sistema haga las tareas que pueda hacer por él.

Fuentes: [NN/g: What is cognitive load?](https://www.nngroup.com/videos/cognitive-load/) · [Smashing Magazine](https://www.smashingmagazine.com/2016/09/reducing-cognitive-overload-for-a-better-user-experience/)

### Escribir para todo nivel de lectura
- **NN/g:** al simplificar un sitio, el éxito de los usuarios con baja lectura subió de 46 % a 82 %. **Los usuarios con buena lectura también mejoraron.** Lo simple beneficia a todos.
- Lo importante va primero, porque muchas personas dejan de leer tras unas líneas. Frases cortas y palabras comunes. Una meta común es un nivel de lectura de 6.º a 8.º grado (dato de fuentes secundarias).

**Para Balam:** los textos de `t('clave')` deben ser cortos, directos y en lenguaje cotidiano.

Fuentes: [NN/g: Writing for lower-literacy users](https://www.nngroup.com/articles/writing-for-lower-literacy-users/) · [health.gov: usuarios con lectura limitada](https://health.gov/healthliteracyonline/what-we-know/full) · [UserTesting](https://usertesting.com/blog/low-literacy)

### Accesibilidad
- **WCAG 2.2, criterio 2.5.8:** objetivos táctiles de al menos 24×24 px como mínimo (AA). El nivel AAA pide 44×44. Material Design recomienda 48 dp. **Balam usa 48 px**, por encima de ambos.
- **WCAG 1.4.3:** contraste de 4.5:1 para texto normal y 3:1 para texto grande.
- **Atkinson Hyperlegible** (Braille Institute): la tipografía de Balam, diseñada para personas con baja visión. Distingue bien los caracteres que se confunden (B/8, O/0, 1/I/l), algo útil en matemáticas. Su respaldo es de diseño; no encontré estudios publicados con resultados de lectura.

Fuentes: [W3C: Target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Smashing: tamaño mínimo](https://smashingmagazine.com/2024/07/getting-bottom-minimum-wcag-conformant-interactive-element-size/) · [Wikipedia: Atkinson Hyperlegible](https://en.wikipedia.org/wiki/Atkinson_Hyperlegible) · [Google Fonts](https://fonts.google.com/specimen/Atkinson%2BHyperlegible/about) · [Material Design blog](https://material.io/blog/atkinson-hyperlegible-design)

---

## 5. Celulares sencillos y poco internet

- **Alex Russell, *The Performance Inequality Gap*:** la brecha entre celulares caros y baratos **crece cada año**. Con un Android económico y una red lenta, para cargar en 3 s el presupuesto es de unos **730 KiB en total, con un máximo de unos 365 KiB de JavaScript comprimido** (edición 2024). El JavaScript cuesta al menos 3 veces más que el HTML, el CSS o las imágenes del mismo peso, porque el celular tiene que procesarlo.
- Esto respalda la decisión de no usar frameworks (ADR 0001).
- **Sin conexión (Jake Archibald, *Offline Cookbook*; MDN):** el *service worker* decide qué guardar en el celular. Se usa una estrategia distinta según el recurso: "caché primero" para lo que casi no cambia y "red primero" para los datos frescos. Las peticiones POST nunca se guardan en caché.
- **Cargar el código por partes (web.dev):** lo que cuesta procesar es el código descomprimido, no lo que viaja: unos 250 KB comprimidos son cerca de 1 MB de código. Con `import()` (importación dinámica, un módulo que se pide solo cuando hace falta), el celular descarga y procesa únicamente lo que esa pantalla usa. Las lecciones de 7.º ya pesan 96 KB comprimidos; con 8.º y 9.º completos serían unos 300 KB, más de lo que conviene cargar siempre (ADR 0173).

**Para Balam:** cada kilobyte de JavaScript cuenta. Antes de agregar código, preguntarse si se puede hacer con HTML y CSS. La app debe ser útil sin internet.

Fuentes: [Russell: Performance Inequality Gap 2023](https://infrequently.org/2022/12/performance-baseline-2023) · [The New Stack](https://thenewstack.io/too-much-javascript-why-the-frontend-needs-to-build-better/) · [RedMonk: Russell sobre PWA](https://redmonk.com/blog/2025/11/24/alex-russell/) · [web.dev: Offline Cookbook](https://web.dev/articles/offline-cookbook) · [MDN: Caching](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Caching)

---

## 6. Código simple (carga cognitiva para quien programa)

- **Felienne Hermans, *The Programmer's Brain* (2021):** leer código desconocido satura la memoria de trabajo. Se ayuda con nombres claros, agrupando (*chunking*) y refactorizando.
- **John Ousterhout, *A Philosophy of Software Design*:** **módulos profundos**: mucha funcionalidad detrás de una interfaz simple.
- **Artem Zakirullin, *Cognitive load is what matters*:** lo que importa es cuánta confusión siente quien lee el código. Evitar trucos "ingeniosos" y capas de más. **"Lo familiar no es lo mismo que lo simple."** También cuestiona reglas rígidas como "funciones de menos de 15 líneas".
- **Rich Hickey, *Simple Made Easy*:** *simple* (una sola cosa, sin enredos) no es lo mismo que *fácil* (conocido, a la mano). Hay que elegir lo simple aunque cueste más al principio.
- **Kent Beck, cuatro reglas del diseño simple** (en orden): pasa las pruebas, expresa su intención, no tiene duplicación y tiene el menor número de elementos. **YAGNI:** no construir lo que todavía no se necesita.
- **The Grug Brained Developer:** "la complejidad es el enemigo".

**Para Balam:** el código lo debe entender un profesor que está aprendiendo a programar. Pocas capas, nombres claros y nada "por si acaso".

Fuentes: [The Programmer's Brain (O'Reilly)](https://www.oreilly.com/library/view/the-programmers-brain/9781617298677/Text/ch11.htm) · [Hermans: Reading code (InfoQ)](https://www.infoq.com/presentations/reading-code) · [zakirullin/cognitive-load](https://github.com/zakirullin/cognitive-load/) · [Simon Willison](https://simonwillison.net/2024/Dec/26/cognitive-load-is-what-matters/) · [Hickey: Simple Made Easy (InfoQ)](https://www.infoq.com/presentations/Simple-Made-Easy/) · [Transcripción](https://github.com/matthiasn/talk-transcripts/blob/master/Hickey_Rich/SimpleMadeEasy.md) · [Fowler: Beck Design Rules](https://www.martinfowler.com/bliki/BeckDesignRules.html) · [James Shore: Simple Design](https://www.jamesshore.com/v2/books/aoad1/simple_design) · [grugbrain.dev](https://grugbrain.dev/)

### Carga cognitiva en equipos
- **Skelton y Pais, *Team Topologies*:** un equipo no debe cargar con más sistema del que puede entender. Hoy aplica poco a Balam porque lo desarrolla una sola persona, pero conviene recordarlo si llegan colaboradores.

Fuentes: [Martin Fowler: Team Topologies](https://martinfowler.com/bliki/TeamTopologies.html) · [InfoQ](https://www.infoq.com/articles/reduce-cognitive-load-devops-teams/)

---

## 7. Gastar menos

### 7.1 Claude Code (tu plan)

Lo que más gasta es el **contexto**: todo lo que hay en la conversación se vuelve a enviar con cada mensaje. Mientras más larga la conversación, más cuesta cada mensaje y peor trabaja Claude.

Hábitos tuyos:
- **`/clear` al cambiar de tarea.** La conversación anterior ya no sirve y se paga en cada mensaje. Lo importante debe quedar antes en CLAUDE.md o en un archivo.
- **`/compact`** cuando una tarea larga sigue, pero la conversación ya creció: resume lo viejo y conserva lo importante.
- **`/context`** muestra qué ocupa el contexto; **`/usage`** muestra cuánto te queda del plan.
- **CLAUDE.md corto** (Anthropic sugiere menos de 200 líneas): se carga en **cada** mensaje. Por eso esta investigación vive aparte y no dentro de CLAUDE.md.
- **Modelo y esfuerzo según la tarea (`/model`):** el modelo más potente para planear o para lo difícil; uno más ligero para tareas rutinarias. Elige al inicio y no cambies a media sesión, porque se pierde el caché.
- **Pedidos concretos:** "en `notices-adapter.js`, agrega `limit(20)`" gasta mucho menos que "revisa todo el proyecto".
- **Modo plan** en tareas grandes: detecta malentendidos antes de gastar en código equivocado.
- **Investigaciones como esta** (muchas búsquedas web) son caras: hazlas una vez y guarda el resultado, como aquí.

Reglas para Claude: están en tu `~/.claude/CLAUDE.md` (leer solo lo necesario, sin subagentes ni búsquedas innecesarias, respuestas cortas).

Fuentes: [Anthropic: Maximizing the value of your Claude Code sessions](https://claude.com/blog/maximizing-the-value-of-your-claude-code-sessions) · [Claude Code: Best practices](https://code.claude.com/docs/en/best-practices%20) · [Claude Help Center: modelos, uso y límites](https://support.claude.com/en/articles/14552983-models-usage-limits-in-claude-code) · [KDnuggets](https://kdnuggets.com/7-practical-ways-to-reduce-claude-code-token-usage) · [Composio](https://composio.dev/blog/ways-to-cut-token-consumption-in-claude-code) · [DataCamp: usage limits](https://www.datacamp.com/tutorial/claude-code-usage-limits) (fuentes de terceros: los porcentajes de ahorro que prometen no están verificados)

### 7.2 Firebase

**Cómo cobra:** Firestore cobra por **documento leído, escrito o borrado**, no por consulta. El plan gratuito (Spark) da una cuota diaria (unas 50 000 lecturas al día; verifícalo en la página de precios). Hosting da 10 GB de almacenamiento gratis y cobra la transferencia que pase del límite.

**Estado actual de Balam (revisado el 2026-11-26):**
- ✅ No usa `onSnapshot`. Las escuchas en tiempo real son el gasto oculto más grande.
- ⚠️ `notices-adapter.js` hace **una consulta por grupo** y sin `limit()`. Una familia con dos hijos hace dos consultas, y un aviso para ambos grupos se lee (y se cobra) dos veces. **Arreglo:** una sola consulta con `where('groupIds', 'array-contains-any', groupIds)` (hasta 30 grupos) más `limit()`.
- ⚠️ `getFirestore()` usa solo caché en memoria: cada vez que se abre la app, vuelve a leer todo del servidor. **Arreglo:** guardar los avisos en el celular y pedir solo los que tengan `createdAt` posterior al último que ya tienes. Esto también ayuda a que funcione sin internet.

**Estrategias generales:**
- `limit()` en toda consulta. Paginar con cursores (`startAfter`), nunca con *offset*, porque Firestore cobra los documentos que se salta.
- Contar con `getCountFromServer` (cuesta una fracción de lo que costaría leer todo).
- Si alguna vez hace falta tiempo real, escuchar un documento específico, nunca una colección entera.
- Hosting: el *service worker* sirve fuentes, íconos, CSS y JS desde el caché del celular, así no se gasta transferencia. Borrar versiones viejas del sitio (o limitar cuántas se guardan) para no pasar de los 10 GB.
- **Si pasas al plan Blaze:** crea una **alerta de presupuesto** en Google Cloud Console. Ojo: la alerta solo avisa, **no detiene el gasto**.
- Revisa el panel **Uso y facturación** de la consola de Firebase cada cierto tiempo.

Fuentes: [Firebase: buenas prácticas de Firestore](https://firebase.google.com/docs/firestore/best-practices?authuser=26) · [Firebase: consultas en tiempo real a escala](https://firebase.google.com/docs/firestore/real-time_queries_at_scale?authuser=377174373) · [Firebase blog: ¿por qué es lenta mi consulta?](https://firebase.googleblog.com/2019/08/why-is-my-cloud-firestore-query-slow.html) · [Firebase Hosting: cuotas y precios](https://firebase.google.com/docs/hosting/usage-quotas-pricing?authuser=7) · [Firebase: planes de precios](https://firebase.google.com/docs/projects/billing/firebase-pricing-plans.md.txt) · [Firebase pricing](https://firebase.google.com/pricing?authuser=2) · [nOps: optimización de costos en Firestore](https://www.nops.io/blog/firestore-cost-optimization-reduce-google-cloud-database-spending/) · [Rapid Developers](https://rapidevelopers.com/firebase-tutorial/how-to-reduce-firestore-read-costs)
