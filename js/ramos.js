// Ramos por nivel, según el currículum chileno, listas de útiles 2026 y horarios
// de colegios bilingües. «base» queda marcado; «mas» se ofrece a un toque.
const Ramos = (() => {
  const l = t => t.split('|');
  const IDIOMAS = { es: 'En español', bi: 'Bilingüe', pyp: 'Bilingüe con Unit of Inquiry' };
  const NIVELES = {
    kinder: { nombre: 'Prekínder y kínder',
      es: { base: l('Lenguaje|Matemática|Inglés|Comunicaciones'), mas: l('Lenguaje Verbal|Pensamiento Matemático|Grafomotricidad|Ciencias|Entorno Natural|Arte|Música|Ed. Física|Psicomotricidad|Valores|Tareas') },
      bi: { base: l('Lenguaje|English|Math|Communications'), mas: l('Phonics|Science|Art|Music|P.E.|Homework|Homeroom|Handwriting|Religión') },
      pyp: { base: l('Lenguaje|English|Mathematics|Unit of Inquiry|Homeroom'), mas: l('Phonics|Visual Arts|Música|Music|Physical Education|Activities|Homework|Communications') } },
    basica: { nombre: '1° a 6° básico',
      es: { base: l('Lenguaje|Matemática|Ciencias Naturales|Historia|Inglés|Religión|Artes Visuales|Música|Tecnología|Ed. Física|Orientación'), mas: l('Lenguaje y Comunicación|Ciencias Sociales|Ciencias|Artes|Caligrafía|Comprensión Lectora|Resolución de Problemas|Consejo de Curso|Formación Valórica|Lengua Indígena|Taller|Comunicaciones|Tareas') },
      bi: { base: l('Lenguaje|English|Math|Science|Social Studies|Religión|Art|Music|Technology|P.E.|Guidance'), mas: l('Lenguaje y Comunicación|Rel. / F. Laica|Reading|Spelling|Phonics|Handwriting|Sport|Drama|Homeroom|Class Council|History|Historia|Homework|Communications') },
      pyp: { base: l('Lenguaje y Comunicación|English|Mathematics|Unit of Inquiry|Technology|Música|Visual Arts|Physical Education|Homeroom|Class Council|Activities'), mas: l('Lenguaje|Math|Science|Social Studies|Music|Art|P.E.|Religión|Reading|Spelling|Drama|Historia|Homework') } },
    septimo: { nombre: '7° y 8° básico',
      es: { base: l('Lengua y Literatura|Matemática|Ciencias Naturales|Historia|Inglés|Artes Visuales|Música|Tecnología|Ed. Física|Religión|Orientación'), mas: l('Lenguaje|Biología|Física|Química|Artes|Comprensión Lectora|Resolución de Problemas|Consejo de Curso|Lengua Indígena|Taller') },
      bi: { base: l('Lengua y Literatura|English|Math|Science|Historia|Art|Music|Technology|P.E.|Religión|Guidance'), mas: l('Lenguaje|History|Social Studies|Geography|Biology|Physics|Chemistry|Drama|Sport|Homeroom|Class Council|Rel. / F. Laica|Design') } },
    media: { nombre: '1° y 2° medio',
      es: { base: l('Lengua y Literatura|Matemática|Biología|Física|Química|Historia|Inglés|Artes Visuales|Música|Tecnología|Ed. Física'), mas: l('Lenguaje|Ciencias Naturales|Artes|Religión|Orientación|Consejo de Curso|Taller') },
      bi: { base: l('Lengua y Literatura|English|Math|Biology|Physics|Chemistry|Historia|Art|Music|Technology|P.E.'), mas: l('Lenguaje|English Literature|Mathematics|Science|History|Geography|Drama|Religión|Guidance|Homeroom') } },
    superior: { nombre: '3° y 4° medio',
      es: { base: l('Lengua y Literatura|Matemática|Ciencias para la Ciudadanía|Educación Ciudadana|Filosofía|Inglés'), mas: l('Historia|Artes|Ed. Física|Religión|Biología|Física|Química|Orientación|Taller de Literatura|Economía y Sociedad|Ciencias de la Salud|Biología Celular|Límites y Derivadas|Probabilidades|Pensamiento Computacional|Geometría 3D|PAES') },
      bi: { base: l('Lengua y Literatura|English|Mathematics|Educación Ciudadana|Philosophy|Historia|Science|P.E.'), mas: l('Biology|Physics|Chemistry|History|Economics|Psychology|Theory of Knowledge|Environmental Systems|Art|Music|Drama|Filosofía|PAES') } }
  };
  const DIBUJO = {};
  Object.entries({
    libro: 'Lenguaje|Lenguaje Verbal|Lenguaje y Comunicación|Lengua y Literatura|Reading|English Literature|Comprensión Lectora|Taller de Literatura',
    calculadora: 'Matemática|Pensamiento Matemático|Resolución de Problemas|Math|Mathematics|Límites y Derivadas|Probabilidades',
    matraz: 'Ciencias|Ciencias Naturales|Science|Ciencias para la Ciudadanía|Química|Chemistry',
    mundo: 'Historia|Ciencias Sociales|Social Studies|History|Geography|Unit of Inquiry|Economía y Sociedad',
    estrella: 'Inglés|English|Phonics', paleta: 'Artes|Arte|Artes Visuales|Art|Visual Arts|Design', nota: 'Música|Music',
    futbol: 'Ed. Física|P.E.|Physical Education|Sport', robot: 'Tecnología|Technology|Pensamiento Computacional', nube: 'Religión|Rel. / F. Laica|Formación Valórica|Valores',
    sol: 'Orientación|Guidance|Homeroom', mochila: 'Comunicaciones|Communications|Homework|Tareas', cactus: 'Biología|Biology|Biología Celular|Entorno Natural|Environmental Systems',
    cohete: 'Física|Physics', luna: 'Filosofía|Philosophy|Theory of Knowledge|Psychology', medalla: 'Educación Ciudadana|Consejo de Curso|Class Council|PAES',
    lapiz: 'Caligrafía|Handwriting|Spelling|Grafomotricidad', flor: 'Lengua Indígena', unicornio: 'Drama', arcoiris: 'Taller|Activities', basquet: 'Psicomotricidad', gota: 'Ciencias de la Salud', dona: 'Geometría 3D|Economics'
  }).forEach(([d, r]) => l(r).forEach(x => { DIBUJO[x] = d; }));
  return { NIVELES, IDIOMAS, DIBUJO };
})();
