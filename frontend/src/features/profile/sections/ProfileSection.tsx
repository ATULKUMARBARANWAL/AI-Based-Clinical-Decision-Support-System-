import Link from 'next/link';
import {
  ArrowLeft,
  Pencil,
  UserRound,
  MapPin,
  Phone,
  ShieldCheck
} from 'lucide-react';
import BrandLogo from '@/common/BrandLogo';
import SectionLayout from '@/shared/SectionLayout';
import ProfileMenu from '@/features/profile/components/ProfileMenu';
import { roleNames } from "@/features/auth/types/role.constants";
import type { Session } from "@/features/auth/types/login.types";
import type { ProfileDetails } from '../types/profile.types';
import ProfileField from '../components/ProfileField';
interface Props {
  user: Session;
  details: ProfileDetails;
  editing: boolean;
  message: string;
  onEdit: () => void;
  onCancel: () => void;
  onSave: () => void;
  onSignOut: () => void;
  onChange: (field: keyof ProfileDetails, value: string) => void;
}
export default function ProfileSection(p: Props) {
  const { user, details, editing } = p;

  const initials = user.name.trim().split(/\s+/).slice(0, 2).map(n => n[0]).join('').toUpperCase();

  const field = (label: string, key: keyof ProfileDetails, type?: string) => <ProfileField
    key={key}
    label={label}
    value={details[key]}
    editing={editing}
    type={type}
    onChange={value => p.onChange(key, value)}
  />;

  return <main className="min-h-screen bg-slate-50">

    <header className="border-b border-slate-200 bg-white">
      <SectionLayout className="flex h-20 items-center justify-between">
        <BrandLogo />

        <ProfileMenu
          session={user}
          onSignOut={p.onSignOut}
        />
      </SectionLayout>
    </header>

    <SectionLayout className="py-8 lg:py-12">

      <Link
        href={'/dashboard/' + user.role}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700"
      >
        <ArrowLeft size={18} />
        Dashboard
      </Link>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">My profile
          </h1>

          <p className="muted mt-2">Manage your personal information and contact details.
          </p>
        </div>

        {!editing && <button
          className="btn"
          onClick={p.onEdit}
        >
          <Pencil size={17} />
          Edit profile
        </button>}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">

        <aside className="panel self-start text-center">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-800">
            {initials}
          </div>

          <h2 className="mt-5 text-xl font-bold">
            {user.name}
          </h2>

          <p className="mt-2 break-all text-sm text-slate-500">
            {user.email}
          </p>

          <span className="tag mt-4">
            {roleNames[user.role]}
          </span>

          {user.patientId && <p className="mt-4 text-sm text-slate-500">Patient ID:
            {user.patientId}
          </p>}

          <div className="mt-6 border-t border-slate-100 pt-5 text-left text-sm text-slate-500">
            <ShieldCheck
              className="mb-2 text-emerald-600"
              size={22}
            />
            Demo account. Use fictional information only.
          </div>
        </aside>

        <form
          className="grid gap-6"
          onSubmit={event => {
            event.preventDefault();
            p.onSave();
          }}
        >

          <section className="panel">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <UserRound
                size={22}
                className="text-blue-700"
              />
              Personal information
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <ProfileField
                label="Full name"
                value={user.name}
                editing={false}
                onChange={() => { }}
              />

              <ProfileField
                label="Email address"
                value={user.email || ''}
                editing={false}
                onChange={() => { }}
              />

              {field('Phone number', 'phone', 'tel')}

              {field('Date of birth', 'birthDate', 'date')}

              {field('Gender', 'gender')}
            </div>

            <p className="mt-5 text-xs text-slate-500">Account name and email are read-only in this demo.
            </p>
          </section>

          <section className="panel">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <MapPin
                size={22}
                className="text-blue-700"
              />
              Address details
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {field('Street address', 'address')}

              {field('City', 'city')}

              {field('Postcode', 'postcode')}

              {field('Country', 'country')}
            </div>
          </section>

          {user.role === 'patient' ? <section className="panel">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Phone
                size={22}
                className="text-blue-700"
              />
              Emergency contact
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {field('Contact name', 'emergencyName')}

              {field('Contact phone', 'emergencyPhone', 'tel')}
            </div>
          </section> : <section className="panel">
            <h2 className="text-xl font-bold">Professional information
            </h2>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {field('Department', 'department')}

              {user.role === 'doctor' && <>
                {field('Specialty', 'specialty')}

                {field('Registration number', 'registration')}
              </>}
            </div>
          </section>}

          {editing && <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              className="btn secondary"
              onClick={p.onCancel}
            >Cancel
            </button>

            <button
              type="submit"
              className="btn"
            >Save changes
            </button>
          </div>}

          {p.message && <p
            role="status"
            className="text-sm text-slate-700"
          >
            {p.message}
          </p>}
        </form>
      </div>
    </SectionLayout>
  </main>;
}
