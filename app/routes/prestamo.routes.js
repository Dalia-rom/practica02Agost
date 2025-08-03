module.exports = app => {
    const prestamos = require("../controllers/prestamo.controller.js");
    var router = require("express").Router();
    // Create a new Prestamo
    router.post("/create/", prestamos.create);
    // Retrieve all Prestamos
    router.get("/", prestamos.findAll);
    // Retrieve a single Prestamo with id
    router.get("/:id", prestamos.findOne);
    // Update a Prestamo with id
    router.put("/update/:id", prestamos.update);
    // Delete a Prestamo with id
    router.delete("/delete/:id", prestamos.delete);
    // Delete all Prestamos
    router.delete("/delete/", prestamos.deleteAll);
    // Retrieve prestamos by fecha_prestamo
    router.get("/devoluciones", prestamos.findByFechaDevolucion);
    // Retrieve prestamos by estudiante ID
    router.get("/estudiante/:id/prestamos", prestamos.findByEstudiante);
    // Podemos utilizar como una opción app.use("EndPoint",router" para simplificar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/prestamos", router);
};
