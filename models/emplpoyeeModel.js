import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    department: { type: String, required: true },
    salary: { type: Number, required: true },
    image: { type: String, default: null },
}, { timestamps: true });

const EmployeeModel = mongoose.model("Employees", EmployeeSchema);

export default EmployeeModel;