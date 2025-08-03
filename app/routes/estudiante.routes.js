module.exports = app => {
    const estudiantes = require("../controllers/estudiante.controller.js");
    var router = require("express").Router();
    // Create a new Estudiante
    router.post("/create/", estudiantes.create);
    // Retrieve all Estudiantes
    router.get("/", estudiantes.findAll);
    // Retrieve a single Estudiante with id
    router.get("/:id", estudiantes.findOne);
    // Update a Estudiante with id
    router.put("/update/:id", estudiantes.update);
    // Delete a Estudiante with id
    router.delete("/delete/:id", estudiantes.delete);
    // Delete all Estudiantes
    router.delete("/delete/", estudiantes.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/estudiantes", router);
};


