const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    const filePath = path.join(__dirname, "views", "home.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const data = {
        title: "Servidor con Handlebars 🚀",
        welcomeMessage: "Bienvenido al laboratorio de Node.js",
        day: new Date().toLocaleDateString("es-PE"),
        students: ["Ana", "Luis", "Pedro", "Maria"],
      };

      const html = template(data);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });

  } else if (req.url === "/about") {

    const filePath = path.join(__dirname, "views", "about.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const data = {
        title: "Acerca del Curso",
        courseName: "Desarrollo de Aplicaciones Web Avanzado",
        teacher: "Docente del curso",
        date: new Date().toLocaleDateString("es-PE"),
        section: "5 - C24 - Sección A-B",
      };

      const html = template(data);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });

  } else if (req.url === "/students") {

    const filePath = path.join(__dirname, "views", "students.hbs");

    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      const template = handlebars.compile(templateData);

      const studentsData = [
        { nombre: "Ana García",    nota: 18 },
        { nombre: "Luis Torres",   nota: 12 },
        { nombre: "Pedro Ramírez", nota: 16 },
        { nombre: "Maria López",   nota: 10 },
        { nombre: "Carlos Díaz",   nota: 19 },
        { nombre: "Sofía Mendoza", nota: 14 },
      ].map((s, i) => ({
        index: i + 1,
        nombre: s.nombre,
        nota: s.nota,
        destacado: s.nota > 15,   
      }));

      const data = {
        title: "Lista de Estudiantes",
        students: studentsData,
      };

      const html = template(data);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });

  } else {
    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});