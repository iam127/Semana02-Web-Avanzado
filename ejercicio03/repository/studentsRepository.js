let students = [
  {
    id: 1,
    name: "Ana Garcia",
    grade: 18,
    age: 21,
    email: "ana.garcia@ejemplo.com",
    phone: "+51 987000001",
    enrollmentNumber: "2025001",
    course: "Diseno y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos", "Redes"],
    gpa: 3.8,
    status: "Activo",
    admissionDate: "2022-03-01"
  },
  {
    id: 2,
    name: "Luis Torres",
    grade: 14,
    age: 22,
    email: "luis.torres@ejemplo.com",
    phone: "+51 987000002",
    enrollmentNumber: "2025002",
    course: "Diseno y Desarrollo de Software C24",
    year: 3,
    subjects: ["Algoritmos", "Bases de Datos"],
    gpa: 2.9,
    status: "Activo",
    admissionDate: "2022-03-01"
  },
  {
    id: 3,
    name: "Pedro Ramirez",
    grade: 16,
    age: 23,
    email: "pedro.ramirez@ejemplo.com",
    phone: "+51 987000003",
    enrollmentNumber: "2025003",
    course: "Diseno y Desarrollo de Software C24",
    year: 4,
    subjects: ["Redes", "Seguridad Informatica"],
    gpa: 3.2,
    status: "Inactivo",
    admissionDate: "2021-03-01"
  }
];

function getAll() {
  return students;
}

function getById(id) {
  return students.find(s => s.id === id);
}

function create(student) {
  student.id = students.length + 1;
  students.push(student);
  return student;
}

function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null;
}

function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    return students.splice(index, 1)[0];
  }
  return null;
}

function listByStatus(status) {
  return students.filter(s => s.status === status);
}

function listByGrade(gpa) {
  return students.filter(s => s.gpa >= gpa);
}

module.exports = { getAll, getById, create, update, remove, listByStatus, listByGrade };