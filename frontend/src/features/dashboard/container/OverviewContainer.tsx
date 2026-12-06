"use client";
import { useEffect, useState } from "react";
import type { Role } from "@/features/auth/types/login.types";
import { getPatients, getMyPatients, getDoctors, getAssignments, getObservations } from "../services/clinical.service";
import type { Observation } from "../types/clinical.types";
import OverviewSection from "../sections/OverviewSection";
export type Activity = { id: string; label: string; date?: string };
export default function OverviewContainer({ role, activityOnly = false }: { role: Role; activityOnly?: boolean }) {
  const [stats,setStats] = useState<[string,number][]>([]);
  const [observations,setObservations] = useState<Observation[]>([]);
  const [activity,setActivity] = useState<Activity[]>([]);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(true);
  useEffect(() => { let active=true;
    async function load() {
      try {
        const [patients,obs] = await Promise.all([role === "admin" ? getPatients() : getMyPatients(),getObservations()]);
        if (!active) return;
        setObservations(obs);
        if (role === "admin") {
          const [doctors,assignments] = await Promise.all([getDoctors(),getAssignments()]);
          if (!active) return;
          const assigned = new Set(assignments.map(a => a.patientId));
          setStats([["Total patients",patients.length],["Unassigned patients",patients.filter(p => !assigned.has(p.id)).length],["All doctors",doctors.length],["Active doctors",doctors.filter(d => d.isActive).length],["Observations",obs.length]]);
          setActivity([...patients.map(p => ({id:"p"+p.id,label:`Patient registered: ${p.name}`,date:p.createdAt})),...doctors.map(d => ({id:"d"+d.id,label:`Doctor registered: ${d.name}`,date:d.createdAt})),...assignments.map(a => ({id:"a"+a.id,label:`Patient assigned: ${a.patient?.name ?? a.patientId} → ${a.doctor?.name ?? a.doctorId}`,date:a.createdAt})),...obs.map(o => ({id:"o"+o.id,label:`Observation recorded: ${o.patient.name}`,date:o.createdAt ?? o.recordedAt}))].sort((a,b) => (b.date ?? "").localeCompare(a.date ?? "")));
        } else setStats([["Assigned patients",patients.length],["Recorded observations",obs.length],["Patients with observations",new Set(obs.map(o => o.patientId)).size]]);
      } catch(e) { if(active) setError(e instanceof Error ? e.message : "Unable to load dashboard."); }
      finally { if(active) setLoading(false); }
    }
    void load(); return () => {active=false;};
  },[role]);
  return <OverviewSection {...{role,activityOnly,stats,observations,activity,error,loading}}/>;
}
