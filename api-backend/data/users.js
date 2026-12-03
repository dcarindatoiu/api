// usuarios.js
const data = [
  { nombre: "Rodrigo Vladimir", apellidos: "Alcantara Gutierrez", genero: "men",   foto: 23, fechaNacimiento: "2001-03-14" },
  { nombre: "Evis",             apellidos: "Amponsah Omane",      genero: "men",   foto: 67, fechaNacimiento: "1999-11-02" },
  { nombre: "Daniel Ionut",     apellidos: "Carindatoiu",         genero: "men",   foto: 8,  fechaNacimiento: "2003-07-21" },
  { nombre: "Cristian",         apellidos: "Ceamanos",            genero: "men",   foto: 41, fechaNacimiento: "2000-01-09" },
  { nombre: "Andres",           apellidos: "Dimidov Argente",     genero: "men",   foto: 15, fechaNacimiento: "2004-05-30" },
  { nombre: "Abderrahman",      apellidos: "Labiod Toumi",        genero: "men",   foto: 52, fechaNacimiento: "2002-09-17" },
  { nombre: "Gonzalo",          apellidos: "Lazaro Rodrigo",      genero: "men",   foto: 76, fechaNacimiento: "1998-12-05" },
  { nombre: "Noelia",           apellidos: "Orleans Lopez",       genero: "women", foto: 44, fechaNacimiento: "2003-02-26" },
  { nombre: "Sergio",           apellidos: "Ruiz-Peinado Romanos", genero: "men",  foto: 33, fechaNacimiento: "2001-08-11" },
  { nombre: "Jorge",            apellidos: "Ucendo Thomas",       genero: "men",   foto: 89, fechaNacimiento: "2000-04-03" },
  { nombre: "Maximo",           apellidos: "Yuste Palacian",      genero: "men",   foto: 5,  fechaNacimiento: "2004-10-19" },
];

// Quita tildes, pasa a minúsculas y cambia espacios y guiones por puntos
const slug = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, ".");

let siguienteId = 1; // id autoincremental

export const users = data.map(({ nombre, apellidos, genero, foto, fechaNacimiento }) => ({
  id: siguienteId++,
  nombre,
  apellidos,
  urlImagen: `https://randomuser.me/api/portraits/${genero}/${foto}.jpg`,
  fechaNacimiento,
  mail: `${slug(nombre.split(" ")[0])}.${slug(apellidos)}@dominio.com`,
}));