"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Role, Session } from "@/features/auth/types/login.types";
import type { Patient, Case, Intake } from "@/features/dashboard/types/portal.types";
import { getSession, setSession as clearOrSetSession } from "@/features/auth/services/session";
import { load, save } from "@/lib/storage";
import { getPatients, getMyPatients } from "../services/clinical.service";
import { api } from "@/features/auth/services/api";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  FileText
} from "lucide-react";
import type { PortalProps } from "../types/portal.types";
import SidebarSection from "../sections/SidebarSection";
import DashboardHeaderSection from "../sections/DashboardHeaderSection";
import DashboardHeadingSection from "../sections/DashboardHeadingSection";
import DashboardContentSection from "../sections/DashboardContentSection";
import { requestAnalysis } from '../services/analysis.service';
const emptyIntake: Intake = {
  patientId: '',
  name: '',
  age: '',
  gender: '',
  contact: '',
  symptoms: '',
  duration: '',
  severity: '',
  temperature: '',
  systolic: '',
  diastolic: '',
  heartRate: '',
  oxygen: '',
  weight: '',
  history: '',
  allergies: '',
  medications: '',
  labs: ''
};
const initialCases: Case[] = [];

export default function PortalContainer({ role }: {
  role: Role;
}) {
  const router = useRouter();

  const [session, setSession] = useState<Session | null>(null);

  const [people, setPeople] = useState<Patient[]>([]);

  const [cases, setCases] = useState<Case[]>([]);

  const [tab, setTab] = useState('Overview');

  const [selected, setSelected] = useState('');

  const [query, setQuery] = useState('');

  const [data, setData] = useState<Intake>(emptyIntake);

  useEffect(() => {
    const refresh = () => {
      const a = getSession();
      if (!a || a.role !== role) {
        router.replace(a ? '/dashboard/' + a.role : '/auth/login');

        return;
      }
      setSession(a);
      void refreshPatients();
      setCases(load('cases', initialCases));
    };
    refresh();
    window.addEventListener('storage', refresh);
    window.addEventListener('carepulse-session', refresh);
    return () => { window.removeEventListener('storage', refresh); window.removeEventListener('carepulse-session', refresh); };
  }, [role, router]);

  async function refreshPatients() {
    try {
      const records = await (role === 'admin' ? getPatients() : getMyPatients());
      setPeople(records.map(p => ({ ...p, age: String(p.age), contact: '', active: true })));
    } catch { setPeople([]); }
  }

  function updateCases(next: Case[]) {
    setCases(next);
    save('cases', next);
  }

  function updatePeople(next: Patient[]) {
    setPeople(next);
    save('patients', next);
  }

  function start(p?: Patient) {
    const person = p;
    setData({
      ...emptyIntake,
      ...(person ? {
        patientId: person.id,
        name: person.name,
        age: person.age,
        gender: person.gender,
        contact: person.contact
      } : {})
    });
    setTab('Observations');
  }

  function submit() {
    const person = people.find(p => p.id === data.patientId);
    if (!person) return;
    const id = person.id;
    const item: Case = {
      id: crypto.randomUUID(),
      data: {
        ...data,
        patientId: id,
        name: person.name, age: person.age, gender: person.gender
      },
      created: new Date().toISOString(),
      status: 'Submitted'
    };
    updateCases([item, ...cases]);
    setSelected(item.id);
    setTab('Case details');
  }

  const visible = cases;

  const item = visible.find(c => c.id === selected);

  if (!session)
    return <main className="p-8">Loading portal…
    </main>;

  const p: PortalProps = {
    role: role,
    session: session,
    people: people,
    cases: visible,
    tab: tab,
    setTab: setTab,
    query: query,
    setQuery: setQuery,
    data: data,
    setData: setData,
    start: start,
    submit: submit,
    item: item,
    open: id => {
      setSelected(id);
      setTab('Case details');
    },
    toggle: id => updatePeople(people.map(p => p.id === id ? {
      ...p,
      active: !p.active
    } : p)),
    logout: () => {
      void api('/auth/logout', { method: 'POST' }).then(() => { clearOrSetSession(null); router.replace('/auth/login'); }).catch(() => { window.alert('Unable to sign out. Please retry.'); });
    },
    analyse: async () => {
      if (!item)
        return;
      const result = await requestAnalysis(item.data);
      updateCases(cases.map(c => c.id === item.id ? {
        ...c,
        result,
        status: 'Awaiting review'
      } : c));
    },
    publish: (notes, decision, followUp) => {
      if (item)
        updateCases(cases.map(c => c.id === item.id ? {
          ...c,
          notes,
          decision,
          followUp,
          status: 'Reviewed'
        } : c));
    }
  };

  const admin = role === 'admin';

  const nav = admin ? [
    'Overview',
    'Patients',
    'Doctors',
    'Monitoring Plans', 'Alerts', 'Human Review',
    'Activity'
  ] : [
    'Overview',
    'Patients',
    'Observations', 'Monitoring Plans', 'Alerts', 'AI Workflow', 'Human Review', 'Reports'
  ];

  const icons = [
    LayoutDashboard,
    Users,
    ClipboardList,
    FileText,
    ClipboardList, ClipboardList, ClipboardList, FileText, FileText
  ];

  const filtered = visible.filter(c => (c.data.name + ' ' + c.data.symptoms + ' ' + c.id).toLowerCase().includes(p.query.toLowerCase()) && (tab !== 'Reports' || c.status === 'Reviewed'));
  const statistics: [string, number][] = [
    [admin ? 'Patients' : 'Registered patients', people.length],
    ['Pending review', visible.filter(c => c.status !== 'Reviewed').length],
    ['Reviewed reports', visible.filter(c => c.status === 'Reviewed').length]
  ];
  return (<div className="min-h-screen lg:grid lg:grid-cols-[245px_1fr]">
    <SidebarSection
      role={role}
      tab={tab}
      setQuery={setQuery}
      setTab={setTab}
      nav={nav}
      icons={icons}
    />
    <main className="min-w-0">
      <DashboardHeaderSection tab={tab} session={session} logout={p.logout} />
      <div className="p-5 lg:p-8 max-w-7xl mx-auto">
        <DashboardHeadingSection tab={tab} role={role} session={session} start={start} />
        <DashboardContentSection
          {...p}
          filtered={filtered}
          statistics={statistics}
          refreshPatients={refreshPatients}
        />
        <p className="muted text-xs mt-6">Demo workspace · Fictional data only · Not for clinical use
        </p>
      </div>
    </main>
  </div>);
}
