// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Prestamo = db.prestamos;
const Op = db.Sequelize.Op;


exports.create = async (req, res) => {
  if (!req.body.id_libro || !req.body.id_estudiante || !req.body.fecha_prestamo || !req.body.fecha_devolucion) {
    return res.status(400).send({ message: "Faltan datos obligatorios!" });
  }

  try {
    const libro = await db.libros.findByPk(req.body.id_libro);
    if (!libro || !libro.disponible) {
      return res.status(400).send({ message: "El libro no está disponible para préstamo." });
    }

    const prestamo = {
      id_estudiante: req.body.id_estudiante,
      id_libro: req.body.id_libro,
      fecha_prestamo: req.body.fecha_prestamo,
      fecha_devolucion: req.body.fecha_devolucion
    };

    const nuevoPrestamo = await Prestamo.create(prestamo);

    libro.disponible = false;
    await libro.save();

    res.send(nuevoPrestamo);
  } catch (err) {
    res.status(500).send({ message: err.message || "Ocurrió un error al crear el préstamo." });
  }

    // Save a new prestamo into the database
    Prestamo.create(prestamo)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while creating the prestamo."
            });
        });
};

// Retrieve all fecha prestamos  from the database.
exports.findAll = (req, res) => {
    const fecha_prestamo = req.query.fecha_prestamo;
    var condition = fecha_prestamo ? { fecha_prestamo: { [Op.iLike]: `%${fecha_prestamo}%` } } : null;

    Prestamo.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving fecha prestamos."
            });
        });
};
// Retrieve all fecha devoluciones from the database.
exports.findAll = (req, res) => {
    const fecha_devolucion = req.query.fecha_devolucion;
    var condition = fecha_devolucion ? { fecha_devolucion: { [Op.iLike]: `%${fecha_devolucion}%` } } : null;

    Prestamo.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving fecha devoluciones."
            });
        });
};

// Buscar un préstamo por su ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({ message: `No se encontró el préstamo con id=${id}` });
            }
        })
        .catch(err => {
            res.status(500).send({ message: "Error al recuperar el préstamo con id=" + id });
        });
};


// Buscar préstamos por fecha de devolución
exports.findByFechaDevolucion = (req, res) => {
    const fecha = req.query.fecha;

    const condition = fecha ? { fecha_devolucion: fecha } : null;

    Prestamo.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => {
            res.status(500).send({
                message: err.message || "Error buscando préstamos por fecha de devolución."
            });
        });
};
// Update a Prestamo by the id in the request

exports.update = async (req, res) => {
    const id = req.params.id;

    try {
        const prestamo = await Prestamo.findByPk(id);
        if (!prestamo) {
            return res.status(404).send({ message: `No se encontró el préstamo con id=${id}` });
        }

        // Si se está devolviendo el libro, lo marcamos como disponible
        if (req.body.fecha_devolucion) {
            const libro = await db.libros.findByPk(prestamo.id_libro);
            if (libro) {
                libro.disponible = true;
                await libro.save();
            }
        }

        const [updated] = await Prestamo.update(req.body, {
            where: { id }
        });

        if (updated === 1) {
            res.send({ message: "Préstamo actualizado correctamente." });
        } else {
            res.send({ message: `No se pudo actualizar el préstamo con id=${id}` });
        }
    } catch (err) {
        res.status(500).send({ message: "Error actualizando el préstamo: " + err.message });
    }
};


// Delete a Prestamo with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Prestamo.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Prestamo was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Prestamo with id=${id}. El prestamo no fue encontado!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Prestamo with id=" + id
            });
        });
};

// Delete all Prestamos from the database.
exports.deleteAll = (req, res) => {
    Prestamo.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Prestamos were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Some error occurred while removing all prestamos."
            });
        });
};

// Buscar préstamos por estudiante
exports.findByEstudiante = (req, res) => {
  const id_estudiante = req.params.id;

  Prestamo.findAll({
    where: { id_estudiante },
    include: [db.libros] // Incluye info del libro en cada préstamo
  })
    .then(data => res.send(data))
    .catch(err => {
      res.status(500).send({
        message: err.message || `Error buscando préstamos del estudiante con id=${id_estudiante}`
      });
    });
};
