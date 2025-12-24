import EmployeeModel from "../models/emplpoyeeModel.js";
import connectDB from "../config/db.js";


// Create employee
const createEmployee = async (req, res) => {
    try {
        

        const { name, email, phone, department, salary } = req.body;

        // Validate required fields
        if (!name || !email || !phone || !department || !salary) {
            return res.status(400).json({
                message: "All fields are required (name, email, phone, department, salary)",
                success: false
            });
        }

        // Check if employee with same email already exists
        const existingEmployee = await EmployeeModel.findOne({ email });
        if (existingEmployee) {
            return res.status(400).json({
                message: "Employee with this email already exists",
                success: false
            });
        }

        // Get image URL from Cloudinary upload (if image was uploaded)
        const image = req.file ? (req.file.path || req.file.secure_url || req.file.url || null) : null;

        // Create new employee
        const newEmployee = new EmployeeModel({
            name,
            email,
            phone,
            department,
            salary,
            image
        });

        await newEmployee.save();

        res.status(201).json({
            message: "Employee created successfully",
            success: true,
            data: newEmployee
        });

    } catch (err) {
        console.error("Error creating employee:", err);
        res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: err.message
        });
    }
};

// Get all employees
const getAllEmployees = async (req, res) => {
    try {
        

        // Pagination and search parameters
        const { page: pageQuery, limit: limitQuery, search } = req.query;
        const page = parseInt(pageQuery) || 1;
        const limit = parseInt(limitQuery) || 5;
        const skip = (page - 1) * limit;

        const query = {};

        if(search){
            query.name = { $regex: search, $options: "i" };
        }

        const totalEmployees = await EmployeeModel.countDocuments(query);
        const employees = await EmployeeModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit);
        const totalPages = Math.ceil(totalEmployees / limit);

        res.status(200).json({
            message: "Employees fetched successfully",
            success: true,
            data: {
                employees,
                totalEmployees,
                currentPage: page,
                totalPages
            }
        });
    } catch (err) {
        console.error("Error fetching employees:", err);
        res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: err.message
        });
    }
};

// Get employee by ID
const getEmployeeById = async (req, res) => {
    try {
        

        const { id } = req.params;
        const employee = await EmployeeModel.findById(id);
        
        if (!employee) {
            return res.status(404).json({
                message: "Employee not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Employee fetched successfully",
            success: true,
            data: employee
        });
    } catch (err) {
        console.error("Error fetching employee:", err);
        res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: err.message
        });
    }
};

// Update employee
const updateEmployee = async (req, res) => {
    try {
        
        const { id } = req.params;
        const { name, email, phone, department, salary } = req.body;

        // Get image URL if new image was uploaded
        const updateData = { name, email, phone, department, salary };
        if (req.file) {
            updateData.image = req.file.path || req.file.secure_url || req.file.url || null;
        }

        const updatedEmployee = await EmployeeModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true, runValidators: true }
        );

        if (!updatedEmployee) {
            return res.status(404).json({
                message: "Employee not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Employee updated successfully",
            success: true,
            data: updatedEmployee
        });
    } catch (err) {
        console.error("Error updating employee:", err);
        res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: err.message
        });
    }
};

// Delete employee
const deleteEmployee = async (req, res) => {
    try {
        

        const { id } = req.params;
        const deletedEmployee = await EmployeeModel.findByIdAndDelete(id);

        if (!deletedEmployee) {
            return res.status(404).json({
                message: "Employee not found",
                success: false
            });
        }

        res.status(200).json({
            message: "Employee deleted successfully",
            success: true,
            data: deletedEmployee
        });
    } catch (err) {
        console.error("Error deleting employee:", err);
        res.status(500).json({
            message: "Internal Server Error",
            success: false,
            error: err.message
        });
    }
};

export { createEmployee, getAllEmployees, getEmployeeById, updateEmployee, deleteEmployee };