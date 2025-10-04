import express from "express";
import InvoiceModel from "../Models/Invoice.model.js";

const InvoiceRoute = express.Router();

// GET /api/invoices - Fetch all invoices
InvoiceRoute.get("/AllInvoices", async (req, res) => {
    try {
        const invoices = await InvoiceModel.find();
        return res.status(200).json({
            message: "Invoices fetched successfully",
            count: invoices.length,
            data: invoices,
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error fetching invoices",
            error: err.message,
        });
    }
});

// GET /api/invoices/:id - Fetch a single invoice by ID
InvoiceRoute.get("/SpecificInvoice/:id", async (req, res) => {
    try {
        const invoice = await InvoiceModel.findById(req.params.id);
        if (!invoice) {
            return res.status(404).json({ message: "Invoice not found" });
        }
        return res.status(200).json({
            message: "Invoice fetched successfully",
            data: invoice,
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error fetching invoice",
            error: err.message,
        });
    }
});

// POST /api/invoices - Create a new invoice
InvoiceRoute.post("/GenerateInvoice", async (req, res) => {
    try {
        let createdInvoices;
        if (Array.isArray(req.body)) {
            // Handle array of invoices (bulk creation)
            createdInvoices = await InvoiceModel.create(req.body);
            return res.status(201).json({
                message: "Invoices created successfully",
                count: createdInvoices.length,
                data: createdInvoices,
            });
        } else {
            // Handle single invoice
            createdInvoices = await InvoiceModel.create({ ...req.body });
            return res.status(201).json({
                message: "Invoice created successfully",
                data: createdInvoices,
            });
        }
    } catch (err) {
        return res.status(400).json({
            message: "Error creating invoice(s)",
            error: err.message,
        });
    }
});

// PUT /api/invoices/:id - Update an existing invoice
InvoiceRoute.patch("/UpdateInvoice/:id", async (req, res) => {
    try {
        const invoice = await InvoiceModel.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );
        if (!invoice) {
            return res.status(404).json({ message: "Invoice not found" });
        }
        return res.status(200).json({
            message: "Invoice updated successfully",
            data: invoice,
        });
    } catch (err) {
        return res.status(400).json({
            message: "Error updating invoice",
            error: err.message,
        });
    }
});

// DELETE /api/invoices/:id - Delete an invoice
InvoiceRoute.delete("/DeleteInvoice/:id", async (req, res) => {
    try {
        const invoice = await InvoiceModel.findByIdAndDelete(req.params.id);
        if (!invoice) {
            return res.status(404).json({ message: "Invoice not found" });
        }
        return res.status(200).json({
            message: "Invoice deleted successfully",
            data: invoice,
        });
    } catch (err) {
        return res.status(500).json({
            message: "Error deleting invoice",
            error: err.message,
        });
    }
});

export default InvoiceRoute;