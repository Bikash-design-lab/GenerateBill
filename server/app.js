import express from "express";
const PORT = process.env.PORT || 8000;
const app = express();
import cors from "cors";
import { ConnectDB } from "./Config/db.js"
import InvoiceRoute from "./Routes/Invoice.route.js"
import dotenv from "dotenv"
dotenv.config();

app.use(cors());
app.use(express.json());


app.get("/healthy", (req, res) => {
    res.send("Server is healthy");
});

// InvoiceRoute common for route Invoice CRUD operation
app.use("/", InvoiceRoute)

app.listen(PORT, async () => {
    try {
        await ConnectDB();
        console.log(`listening on port ${PORT}`);
    } catch (err) {
        console.log(err);
    }
}); 