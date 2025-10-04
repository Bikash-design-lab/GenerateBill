import mongoose from "mongoose";

const InvoiceSchema = new mongoose.Schema({
    gstin: {
        type: String,
        required: [true, "GSTIN is required"],
        match: [
            /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]?$/,
            "Invalid GSTIN format",
        ],
        maxlength: [15, "GSTIN cannot exceed 15 characters"],
    },
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        maxlength: [100, "Name cannot exceed 100 characters"],
    },
    address: {
        area: { type: String, trim: true, maxlength: [50, "Area cannot exceed 50 characters"] },
        colliery: { type: String, trim: true, maxlength: [50, "Colliery cannot exceed 50 characters"] },
        state: { type: String, trim: true, maxlength: [50, "State cannot exceed 50 characters"] },
    },
    invoice: {
        invoiceNo: {
            type: String,
            required: [true, "Invoice number is required"],
            trim: true,
            maxlength: [20, "Invoice number cannot exceed 20 characters"],
        },
        date: { type: Date, required: [true, "Invoice date is required"] },
        irn: { type: String, trim: true, maxlength: [64, "IRN cannot exceed 64 characters"] },
        ackNo: { type: String, trim: true, maxlength: [15, "Ack number cannot exceed 15 characters"] },
    },
    consignee: {
        name: {
            type: String,
            required: [true, "Consignee name is required"],
            trim: true,
            maxlength: [100, "Consignee name cannot exceed 100 characters"],
        },
        address: {
            type: String,
            required: [true, "Consignee address is required"],
            trim: true,
            maxlength: [200, "Consignee address cannot exceed 200 characters"],
        },
        state: { type: String, trim: true, maxlength: [50, "State cannot exceed 50 characters"] },
        gstin: {
            type: String,
            match: [
                /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]?$/,
                "Invalid Consignee GSTIN format",
            ],
            maxlength: [15, "Consignee GSTIN cannot exceed 15 characters"],
        },
        stateCode: { type: Number, min: [1, "State code must be at least 1"], max: [37, "State code cannot exceed 37"] },
    },
    placeOfSupply: { type: String, trim: true, maxlength: [50, "Place of supply cannot exceed 50 characters"] },
    placeOfDelivery: { type: String, trim: true, maxlength: [50, "Place of delivery cannot exceed 50 characters"] },
    goods: {
        hsnCode: {
            type: String,
            required: [true, "HSN code is required"],
            trim: true,
            maxlength: [8, "HSN code cannot exceed 8 characters"],
        },
        particulars: {
            type: String,
            required: [true, "Particulars are required"],
            trim: true,
            maxlength: [50, "Particulars cannot exceed 50 characters"],
        },
        quantity: { type: Number, required: [true, "Quantity is required"], min: [0, "Quantity cannot be negative"] },
        unit: { type: String, trim: true, maxlength: [10, "Unit cannot exceed 10 characters"] },
        grade: { type: String, trim: true, maxlength: [20, "Grade cannot exceed 20 characters"] },
        size: { type: String, trim: true, maxlength: [20, "Size cannot exceed 20 characters"] },
        loadDate: { type: Date },
        despatchDate: { type: Date },
        dNoteNo: { type: String, trim: true, maxlength: [10, "D Note number cannot exceed 10 characters"] },
        rrNo: { type: String, trim: true, maxlength: [10, "RR number cannot exceed 10 characters"] },
        rrDate: { type: Date },
        weighment: { type: Number, min: [0, "Weighment cannot be negative"] },
        liftedQty: { type: Number, min: [0, "Lifted quantity cannot be negative"] },
        underLoadingQty: { type: Number, min: [0, "Underloading quantity cannot be negative"] },
        noOfBox: { type: Number, min: [0, "Number of boxes cannot be negative"] },
        mode: { type: String, trim: true, maxlength: [20, "Mode cannot exceed 20 characters"] },
        distance: { type: Number, min: [0, "Distance cannot be negative"] },
    },
    charges: {
        basicRate: { type: Number, required: [true, "Basic rate is required"], min: [0, "Basic rate cannot be negative"] },
        evacuationCharge: { type: Number, min: [0, "Evacuation charge cannot be negative"] },
        wagonLoadingCharge: { type: Number, min: [0, "Wagon loading charge cannot be negative"] },
        weighmentSeizingCharge: { type: Number, min: [0, "Weighment seizing charge cannot be negative"] },
        surfaceTransportationCharges: { type: Number, min: [0, "Surface transportation charge cannot be negative"] },
        royalty: { type: Number, min: [0, "Royalty cannot be negative"] },
        nmet: { type: Number, min: [0, "NMET cannot be negative"] },
        dmft: { type: Number, min: [0, "DMFT cannot be negative"] },
        siloLoadingCharge: { type: Number, min: [0, "Silo loading charge cannot be negative"] },
        pwdRoad: { type: Number, min: [0, "PWD road charge cannot be negative"] },
        reCess: { type: Number, min: [0, "RE Cess cannot be negative"] },
        peCess: { type: Number, min: [0, "PE Cess cannot be negative"] },
        bazarFees: { type: Number, min: [0, "Bazar fees cannot be negative"] },
    },
    taxDetails: {
        sgst: { type: Number, min: [0, "SGST cannot be negative"] },
        cgst: { type: Number, min: [0, "CGST cannot be negative"] },
        igst: { type: Number, min: [0, "IGST cannot be negative"] },
        compensationCess: { type: Number, min: [0, "Compensation cess cannot be negative"] },
        totalValueOfGoods: { type: Number, min: [0, "Total value of goods cannot be negative"] },
        totalValueWithTax: { type: Number, min: [0, "Total value with tax cannot be negative"] },
        lessUnderLoading: { type: Number, min: [0, "Less underloading cannot be negative"] },
        totalPayableAmt: { type: Number, min: [0, "Total payable amount cannot be negative"] },
        tcs: { type: Number, min: [0, "TCS cannot be negative"] },
        netPayableAmt: { type: Number, min: [0, "Net payable amount cannot be negative"] },
        netPayableAmtWords: { type: String, trim: true, maxlength: [200, "Net payable amount in words cannot exceed 200 characters"] },
    },
    reverseCharge: { type: String, enum: { values: ["Yes", "No"], message: "Reverse charge must be 'Yes' or 'No'" }, default: "No" },
    uniqueId: { type: String, trim: true, maxlength: [10, "Unique ID cannot exceed 10 characters"] },
});

const InvoiceModel = mongoose.model("Invoice", InvoiceSchema);

export default InvoiceModel;
