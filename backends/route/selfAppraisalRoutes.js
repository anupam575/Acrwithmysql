// routes/selfAppraisalRoutes.js

import express from "express";

import {
  createSelfAppraisal,
  getAllSelfAppraisals,
  getSingleSelfAppraisal,
  viewEmployeeDetails,
  updateSelfAppraisal,
  deleteSelfAppraisal,
  getReportingOfficers,
  viewEmployeeDetail,
  viewapprisalDetails,
} from "../controller/selfAppraisalController.js";

import { isAuthenticatedUser } from "../middleware/auth.js";
import upload from "../middleware/upload.js";

const router = express.Router();

const uploadSignature = upload.fields([
  { name: "officerSignature", maxCount: 1 },
]);

// CREATE SELF APPRAISAL
router.post(
  "/create",
  isAuthenticatedUser,
  uploadSignature,
  createSelfAppraisal
);

// VIEW APPRAISAL
router.get("/view/:appraisalId", viewapprisalDetails);

// VIEW EMPLOYEE DETAILS
router.get(
  "/viewer/:employeeId",
  isAuthenticatedUser,
  viewEmployeeDetails
);

router.get(
  "/views/:employeeId",
  viewEmployeeDetail
);

// REPORTING OFFICERS
router.get(
  "/reporting-officers",
  isAuthenticatedUser,
  getReportingOfficers
);

// GET ALL SELF APPRAISALS
router.get(
  "/all",
  isAuthenticatedUser,
  getAllSelfAppraisals
);

// UPDATE SELF APPRAISAL
router.put(
  "/update/:id",
  isAuthenticatedUser,
  uploadSignature,
  updateSelfAppraisal
);

// DELETE SELF APPRAISAL
router.delete(
  "/delete/:id",
  isAuthenticatedUser,
  deleteSelfAppraisal
);

// GET SINGLE SELF APPRAISAL
router.get(
  "/:id",
  isAuthenticatedUser,
  getSingleSelfAppraisal
);

export default router;