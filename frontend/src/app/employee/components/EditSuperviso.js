"use client";

import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";

import API from "../../../utils/axiosInstance";
import Supervisor from "./supervisor";

export default function EditSupervisor() {
  const router = useRouter();
  const params = useParams();

  const supervisorId = params?.id;

  const [loading, setLoading] = useState(false);

  const methods = useForm({
    defaultValues: {
      tasks: "",
      achievements: "",
      shortfalls: "",
      higherAchievements: "",
      place: "",
      date: "",
      name: "",
      designation: "",
      financialYear: "",
      officerSignature: null,
    },
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    if (!supervisorId) return;

    fetchSupervisor();
  }, [supervisorId]);

  const fetchSupervisor = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/supervisors/${supervisorId}`);

      if (res?.data?.success) {
        const supervisorData = res.data.data;

        reset({
          tasks: supervisorData?.tasks || "",
          achievements: supervisorData?.achievements || "",
          shortfalls: supervisorData?.shortfalls || "",
          higherAchievements: supervisorData?.higherAchievements || "",
          name: supervisorData?.name || "",
          designation: supervisorData?.designation || "",
          place: supervisorData?.place || "",
          date: supervisorData?.date?.split("T")[0] || "",
          financialYear: supervisorData?.financialYear || "",

          // Purani saved signature ka object ({ url, public_id, ... }) preview ke liye
          officerSignature: supervisorData?.officerSignature || null,
        });
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to fetch supervisor appraisal"
      );

      router.push("/employee/allapprisal");
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (formData) => {
    try {
      const fields = {
        tasks: formData.tasks,
        name: formData.name,
        designation: formData.designation,
        achievements: formData.achievements,
        shortfalls: formData.shortfalls,
        higherAchievements: formData.higherAchievements,
        place: formData.place,
        date: formData.date,
        financialYear: formData.financialYear,
      };

      // ================= MULTIPART FORM DATA =================
      const submitData = new FormData();

      Object.entries(fields).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          submitData.append(key, value);
        }
      });

      // ================= OFFICER SIGNATURE =================
      // Sirf naya select kiya hua File bhejo.
      // Purani saved image object hoti hai, use bhejne ki zaroorat nahi.
      const signature = formData.officerSignature;

      if (signature instanceof File) {
        submitData.append("officerSignature", signature);
      } else if (signature?.[0] instanceof File) {
        submitData.append("officerSignature", signature[0]);
      }

      const res = await API.put(`/supervisors/${supervisorId}`, submitData);

      if (res?.data?.success) {
        toast.success("Supervisor Appraisal Updated Successfully");

        setTimeout(() => {
          router.push("/employee/allapprisal");
        }, 1000);
      }
    } catch (error) {
      console.error(error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to update supervisor appraisal"
      );
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-lg font-medium">
        Loading Supervisor Appraisal...
      </div>
    );
  }

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="p-6 space-y-4"
      >
        {/* Submit button Supervisor component ke andar already hai */}
        <Supervisor
          isEdit={true}
          isSubmitting={isSubmitting}
        />
      </form>
    </FormProvider>
  );
}
