class LoanController {
    async createLoan(req, res) {
        try {
            const { bookId, studentId, loanDate } = req.body;
            const loan = await Loan.create({ bookId, studentId, loanDate });
            res.status(201).json(loan);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async getLoansByStudentId(req, res) {
        try {
            const { studentId } = req.params;
            const loans = await Loan.findAll({ where: { studentId } });
            res.status(200).json(loans);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    async markBookAsReturned(req, res) {
        try {
            const { loanId } = req.params;
            const loan = await Loan.findByPk(loanId);
            if (!loan) {
                return res.status(404).json({ message: "Loan not found" });
            }
            loan.returnDate = new Date();
            await loan.save();
            res.status(200).json(loan);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = new LoanController();