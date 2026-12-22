import express from "express";

import {
  createSupervisor,
  getAllSupervisors,
  getSupervisorById,
  updateSupervisor,
  deleteSupervisor,
  viewEmployeeDetails,
  viewEmployeeDetail,
  viewapprisalDetails
} from "../controller/supervisorcontroller.js";
import { isAuthenticatedUser } from "../middleware/auth.js";
import upload from "../middleware/upload.js"; // Multer middleware

const router = express.Router();

// Same multer config for create + update
const uploadSignature = upload.fields([
  { name: "officerSignature", maxCount: 1 },
]);

// CREATE
router.post("/create", isAuthenticatedUser, uploadSignature, createSupervisor);

router.get("/all", isAuthenticatedUser, getAllSupervisors);

router.get("/view/:employeeId", isAuthenticatedUser, viewEmployeeDetails);

router.get("/details/:employeeId", viewEmployeeDetail);

router.get("/viewer/:appraisalId", viewapprisalDetails);

router.get("/:id", isAuthenticatedUser, getSupervisorById);

// UPDATE (multer added, warna multipart body/file parse nahi hoti)
router.put("/:id", isAuthenticatedUser, uploadSignature, updateSupervisor);

router.delete("/delete/:id", isAuthenticatedUser, deleteSupervisor);

export default router;
