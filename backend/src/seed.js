import { db } from "./db.js";

const GENRES = [
  ["Fantasía Épica", "crimson"],
  ["Ciencia Ficción", "sky"],
  ["Distopía", "ink"],
  ["Clásico", "butter"],
  ["Fantasía Juvenil", "lilac"],
  ["Ciberpunk", "sage"],
];

const AUTHORS = [
  ["Brandon Sanderson", "Estados Unidos"],
  ["George Orwell", "Reino Unido"],
  ["Aldous Huxley", "Reino Unido"],
  ["Ray Bradbury", "Estados Unidos"],
  ["Suzanne Collins", "Estados Unidos"],
  ["Gabriel García Márquez", "Colombia"],
  ["Antoine de Saint-Exupéry", "Francia"],
  ["Mary Shelley", "Reino Unido"],
  ["Miguel de Cervantes", "España"],
  ["J.K. Rowling", "Reino Unido"],
  ["Patrick Rothfuss", "Estados Unidos"],
  ["J.R.R. Tolkien", "Reino Unido"],
  ["Rick Riordan", "Estados Unidos"],
  ["Christopher Paolini", "Estados Unidos"],
  ["Sarah J. Maas", "Estados Unidos"],
  ["Leigh Bardugo", "Estados Unidos"],
  ["William Gibson", "Estados Unidos"],
  ["Philip K. Dick", "Estados Unidos"],
  ["Neal Stephenson", "Estados Unidos"],
  ["Isaac Asimov", "Estados Unidos"],
  ["Frank Herbert", "Estados Unidos"],
  ["Ernest Cline", "Estados Unidos"],
];

// title, author, genre, year, pages, rating, status, synopsis, featured
const BOOKS = [
  // --- Cosmere (Brandon Sanderson) ---
  ["El Imperio Final", "Brandon Sanderson", "Fantasía Épica", 2006, 541, 4.5, "Disponible",
    "Una joven Calle descubre que tiene el poder de los Nacidos de la Bruma para derrocar a un imperio milenario.", 1],
  ["El Pozo de la Ascensión", "Brandon Sanderson", "Fantasía Épica", 2007, 766, 4.5, "Prestado",
    "Tras la caída del Lord Legislador, los héroes deben proteger lo que queda del imperio de una amenaza aún mayor.", 1],
  ["El Héroe de las Eras", "Brandon Sanderson", "Fantasía Épica", 2008, 750, 4.7, "Disponible",
    "El desenlace de la trilogía original de Mistborn: una profecía, un metal perdido y el destino del mundo.", 1],
  ["Aleación de Ley", "Brandon Sanderson", "Fantasía Épica", 2011, 332, 4.3, "Disponible",
    "Trescientos años después, el Alomancia convive con revólveres y vías de tren en esta nueva era de Scadrial.", 0],
  ["Sombras de Identidad", "Brandon Sanderson", "Fantasía Épica", 2015, 379, 4.4, "Disponible",
    "Waxillium Ladrian regresa a la ciudad para enfrentar una conspiración que amenaza Elendel.", 0],
  ["Brazales de Bronce", "Brandon Sanderson", "Fantasía Épica", 2016, 444, 4.4, "Prestado",
    "Una serie de asesinatos imposibles obliga a Wax y Wayne a investigar un misterio alomántico.", 0],
  ["El Camino de los Reyes", "Brandon Sanderson", "Fantasía Épica", 2010, 1007, 4.8, "Disponible",
    "En el mundo devastado de Roshar, un esclavo, un erudito y un noble caminan hacia un destino radiante.", 1],
  ["Palabras Radiantes", "Brandon Sanderson", "Fantasía Épica", 2014, 1087, 4.8, "Prestado",
    "Kaladin y Shallan enfrentan sus propios juramentos mientras la Tormenta Eterna se acerca.", 1],
  ["Juramentada", "Brandon Sanderson", "Fantasía Épica", 2017, 1248, 4.7, "Disponible",
    "Una guerra en dos frentes pone a prueba a los Caballeros Radiantes recién renacidos.", 1],
  ["Ritmo de Guerra", "Brandon Sanderson", "Fantasía Épica", 2020, 1232, 4.6, "Disponible",
    "Con la guerra estancada, Roshar se prepara para una invasión que cambiará todo.", 1],
  ["El Aliento de los Dioses", "Brandon Sanderson", "Fantasía Épica", 2009, 592, 4.4, "Disponible",
    "Dos hermanas, un dios viviente y una ciudad donde el color literalmente da poder.", 0],
  ["Elantris", "Brandon Sanderson", "Fantasía Épica", 2005, 638, 4.2, "Disponible",
    "Una maldición convierte a la gente en seres sin vida, mientras una princesa llega a un reino al borde de la guerra.", 0],

  // --- Ciencia ficción / Ciberpunk ---
  ["Neuromante", "William Gibson", "Ciberpunk", 1984, 320, 4.3, "Disponible",
    "Un hacker arruinado es contratado para el robo perfecto en el ciberespacio.", 1],
  ["¿Sueñan los androides con ovejas eléctricas?", "Philip K. Dick", "Ciencia Ficción", 1968, 256, 4.2, "Disponible",
    "Un cazarrecompensas persigue androides casi indistinguibles de los humanos en una Tierra postapocalíptica.", 0],
  ["Snow Crash", "Neal Stephenson", "Ciberpunk", 1992, 480, 4.1, "Prestado",
    "Un repartidor de pizza/hacker se enfrenta a un virus que ataca tanto programas como mentes humanas.", 0],
  ["Fundación", "Isaac Asimov", "Ciencia Ficción", 1951, 255, 4.5, "Disponible",
    "Un matemático predice la caída de un imperio galáctico y crea un plan para preservar el conocimiento.", 1],
  ["Dune", "Frank Herbert", "Ciencia Ficción", 1965, 688, 4.7, "Disponible",
    "En el desértico planeta Arrakis, un joven heredero se convierte en el centro de una profecía y una guerra por la especia.", 1],
  ["Ready Player One", "Ernest Cline", "Ciencia Ficción", 2011, 374, 4.2, "Disponible",
    "Una búsqueda del tesoro dentro de un universo virtual otorga el control de la empresa más poderosa del mundo.", 0],

  // --- Distopía ---
  ["1984", "George Orwell", "Distopía", 1949, 328, 4.6, "Prestado",
    "Bajo la vigilancia constante del Gran Hermano, un hombre se atreve a pensar por sí mismo.", 1],
  ["Un Mundo Feliz", "Aldous Huxley", "Distopía", 1932, 311, 4.4, "Disponible",
    "Una sociedad futura controla a sus ciudadanos mediante el placer, no el miedo.", 0],
  ["Fahrenheit 451", "Ray Bradbury", "Distopía", 1953, 256, 4.3, "Disponible",
    "En un futuro donde los libros están prohibidos, un bombero dedicado a quemarlos empieza a cuestionarse su trabajo.", 0],
  ["Los Juegos del Hambre", "Suzanne Collins", "Distopía", 2008, 374, 4.3, "Disponible",
    "Cada año, dos jóvenes de cada distrito son elegidos para luchar a muerte en un espectáculo televisado.", 1],

  // --- Clásicos ---
  ["Cien Años de Soledad", "Gabriel García Márquez", "Clásico", 1967, 471, 4.6, "Disponible",
    "La historia de la familia Buendía a lo largo de generaciones en el pueblo de Macondo.", 0],
  ["El Principito", "Antoine de Saint-Exupéry", "Clásico", 1943, 96, 4.7, "Disponible",
    "Un piloto perdido en el desierto conoce a un pequeño príncipe que viene de otro planeta.", 0],
  ["Frankenstein", "Mary Shelley", "Clásico", 1818, 280, 4.1, "Prestado",
    "Un científico crea vida a partir de la muerte, y debe enfrentar las consecuencias de su creación.", 0],
  ["Don Quijote de la Mancha", "Miguel de Cervantes", "Clásico", 1605, 1023, 4.3, "Disponible",
    "Un hidalgo enloquecido por las novelas de caballería sale a vivir sus propias aventuras.", 0],

  // --- Fantasía juvenil / popular ---
  ["Harry Potter y la Piedra Filosofal", "J.K. Rowling", "Fantasía Juvenil", 1997, 309, 4.8, "Prestado",
    "Un niño descubre en su undécimo cumpleaños que es un mago y debe asistir a Hogwarts.", 1],
  ["El Nombre del Viento", "Patrick Rothfuss", "Fantasía Épica", 2007, 662, 4.6, "Disponible",
    "Un legendario mago y músico cuenta la verdadera historia de su vida a un cronista.", 1],
  ["El Señor de los Anillos: La Comunidad del Anillo", "J.R.R. Tolkien", "Fantasía Épica", 1954, 423, 4.7, "Disponible",
    "Un hobbit emprende un viaje para destruir un anillo capaz de esclavizar al mundo.", 1],
  ["Percy Jackson y el Ladrón del Rayo", "Rick Riordan", "Fantasía Juvenil", 2005, 377, 4.4, "Disponible",
    "Un adolescente descubre que es hijo de un dios griego y debe recuperar el rayo robado de Zeus.", 0],
  ["Eragon", "Christopher Paolini", "Fantasía Juvenil", 2002, 503, 4.1, "Disponible",
    "Un joven granjero encuentra un huevo de dragón que cambiará el destino de su mundo.", 0],
  ["Seis de Cuervos", "Leigh Bardugo", "Fantasía Juvenil", 2015, 462, 4.5, "Prestado",
    "Seis criminales se unen para un golpe imposible que podría hacerlos ricos... o matarlos a todos.", 0],
];

function run(sql, params = []) {
  const stmt = db.prepare(sql);
  return stmt.run(...params);
}

function seedNow() {
  db.exec("DELETE FROM books; DELETE FROM authors; DELETE FROM genres;");

  const genreId = {};
  for (const [name, color] of GENRES) {
    const r = run("INSERT INTO genres (name, color) VALUES (?, ?)", [name, color]);
    genreId[name] = Number(r.lastInsertRowid);
  }

  const authorId = {};
  for (const [name, nationality] of AUTHORS) {
    const r = run("INSERT INTO authors (name, nationality, bio) VALUES (?, ?, ?)",
      [name, nationality, ""]);
    authorId[name] = Number(r.lastInsertRowid);
  }

  for (const [title, author, genre, year, pages, rating, status, synopsis, featured] of BOOKS) {
    run(
      `INSERT INTO books (title, author_id, genre_id, year, pages, rating, status, synopsis, featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, authorId[author], genreId[genre], year, pages, rating, status, synopsis, featured]
    );
  }

  console.log(`Sembrado: ${GENRES.length} géneros, ${AUTHORS.length} autores, ${BOOKS.length} libros.`);
}

// Para usar en server.js: solo siembra si la tabla de libros está vacía
// (no destruye datos en deploys posteriores con volumen persistente).
export function seedIfEmpty() {
  const { count } = db.prepare("SELECT COUNT(*) AS count FROM books").get();
  if (count === 0) seedNow();
}

// Para `npm run seed`: siempre resiembra desde cero (uso manual en dev).
function main() {
  seedNow();
}

// Solo ejecutar main() si este archivo se corre directamente (no al importarlo).
if (process.argv[1] && process.argv[1].endsWith("seed.js")) {
  main();
}
