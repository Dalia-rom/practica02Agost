const express = require("express");
const LoanController = require("../controllers/loan.controller");

const router = express.Router();
const loanController = new LoanController();

router.post("/", loanController.createLoan);
router.get("/student/:studentId", loanController.getLoansByStudentId);
router.put("/return/:loanId", loanController.markBookAsReturned);

module.exports = (app) => {
  app.use("/api/loans", router);
};