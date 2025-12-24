import express from "express";
import { 
    createEmployee, 
    getAllEmployees, 
    getEmployeeById, 
    updateEmployee, 
    deleteEmployee 
} from "../controllers/employeeController.js";
import { cloudinaryfileuploader } from "../middleware/fileUploader.js";

const router = express.Router();

// Get all employees
router.get("/", getAllEmployees);

// Get single employee by ID
router.get("/:id", getEmployeeById);

// Create new employee (with image upload)
router.post("/create", cloudinaryfileuploader.single('image'), createEmployee);

// Update employee (with optional image upload)
router.put("/update/:id", cloudinaryfileuploader.single('image'), updateEmployee);

// Delete employee
router.delete("/delete/:id", deleteEmployee);

export default router;