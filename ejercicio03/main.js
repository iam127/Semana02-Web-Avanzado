const http = require("http");
const repo = require("./repository/studentsRepository");

const PORT = 4000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  const { method, url } = req;

  function readBody(callback) {
    let body = "";
    req.on("data", chunk => (body += chunk));
    req.on("end", () => callback(JSON.parse(body)));
  }

  if (url === "/students" && method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(repo.getAll()));
  }

  else if (url.startsWith("/students/") && method === "GET") {
    const id = parseInt(url.split("/")[2]);
    const student = repo.getById(id);

    if (student) {
      res.statusCode = 200;
      res.end(JSON.stringify(student));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  else if (url === "/students" && method === "POST") {
    readBody((newStudent) => {
      const { name, email, course, phone } = newStudent;
      if (!name || !email || !course || !phone) {
        res.statusCode = 400;
        res.end(JSON.stringify({
          error: "Los campos name, email, course y phone son obligatorios"
        }));
        return;
      }

      const created = repo.create(newStudent);
      res.statusCode = 201;
      res.end(JSON.stringify(created));
    });
  }

  else if (url.startsWith("/students/") && method === "PUT") {
    const id = parseInt(url.split("/")[2]);
    readBody((updateData) => {
      const updated = repo.update(id, updateData);
      if (updated) {
        res.statusCode = 200;
        res.end(JSON.stringify(updated));
      } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
      }
    });
  }

  else if (url.startsWith("/students/") && method === "DELETE") {
    const id = parseInt(url.split("/")[2]);
    const deleted = repo.remove(id);

    if (deleted) {
      res.statusCode = 200;
      res.end(JSON.stringify(deleted));
    } else {
      res.statusCode = 404;
      res.end(JSON.stringify({ error: "Estudiante no encontrado" }));
    }
  }

  else if (url === "/ListByStatus" && method === "POST") {
    readBody((body) => {
      const { status } = body;
      if (!status) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "El campo status es obligatorio" }));
        return;
      }
      const result = repo.listByStatus(status);
      res.statusCode = 200;
      res.end(JSON.stringify(result));
    });
  }

  else if (url === "/ListByGrade" && method === "POST") {
    readBody((body) => {
      const { gpa } = body;
      if (gpa === undefined || gpa === null) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error: "El campo gpa es obligatorio" }));
        return;
      }
      const result = repo.listByGrade(parseFloat(gpa));
      res.statusCode = 200;
      res.end(JSON.stringify(result));
    });
  }

  else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Ruta no encontrada" }));
  }
});

server.listen(PORT, () => {
  console.log(`API corriendo en http://localhost:${PORT}`);
});