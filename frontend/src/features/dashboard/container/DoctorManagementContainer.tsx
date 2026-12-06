"use client";

import { useEffect, useState } from "react";

import { api } from "@/features/auth/services/api";
import { getSession } from "@/features/auth/services/session";

import DoctorManagementSection from "../sections/DoctorManagementSection";

export type Doctor = {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
};

export default function DoctorManagementContainer() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function fetchDoctors() {
    setLoading(true);
    setError("");

    try {
      const response = await api("/users/doctors");

      const list =
        response?.doctors ??
        response?.data?.doctors ??
        response?.data ??
        response;

      if (!Array.isArray(list)) {
        throw new Error("Invalid doctor list response.");
      }

      setDoctors(list);
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Unable to fetch doctors.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (getSession()?.role === "admin") {
      void fetchDoctors();
    } else {
      setLoading(false);
      setError("Access denied.");
    }
  }, []);

  async function createDoctor(data: {
    name: string;
    email: string;
    password: string;
  }) {
    if (getSession()?.role !== "admin") {
      setError("Only administrators can create doctors.");
      return false;
    }

    setBusy(true);
    setError("");
    setMessage("");

    try {
      await api(
        process.env.NEXT_PUBLIC_CREATE_DOCTOR_PATH ||
          "/users/doctors",
        {
          method: "POST",
          body: JSON.stringify(data),
        },
      );

      setMessage(
        `Doctor account created for ${data.email}.`,
      );

      await fetchDoctors();

      return true;
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Unable to create doctor.",
      );

      return false;
    } finally {
      setBusy(false);
    }
  }

  return (
    <DoctorManagementSection
      doctors={doctors}
      loading={loading}
      busy={busy}
      error={error}
      message={message}
      onCreate={createDoctor}
    />
  );
}