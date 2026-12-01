'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession, setSession } from '@/features/auth/services/session';
import { load, save } from "@/lib/storage";
import type { Session } from "@/features/auth/types/login.types";
import { emptyProfile, type ProfileDetails } from '../types/profile.types';
import ProfileSection from '../sections/ProfileSection';
export default function ProfileContainer() {
  const router = useRouter();

  const [user, setUser] = useState<Session | null>(null);

  const [details, setDetails] = useState(emptyProfile);

  const [draft, setDraft] = useState(emptyProfile);

  const [editing, setEditing] = useState(false);

  const [message, setMessage] = useState('');

  const key = (session: Session) => `profile:${session.role}:${session.patientId || session.email || session.name}`;

  useEffect(() => {
    const session = getSession();

    if (!session) {
      router.replace('/auth/login');

      return;
    }

    setUser(session);

    const stored = {
      ...emptyProfile,
      ...load<Partial<ProfileDetails>>(key(session), {})
    };

    setDetails(stored);

    setDraft(stored);
  }, [router]);

  if (!user)
    return <p className="p-8">Loading profile…
    </p>;

  const session = user;

  return <ProfileSection
    user={session}
    details={editing ? draft : details}
    editing={editing}
    message={message}
    onEdit={() => {
      setDraft(details);
      setEditing(true);
      setMessage('');
    }}
    onCancel={() => {
      setEditing(false);
      setDraft(details);
    }}
    onChange={(field, value) => setDraft(previous => ({
      ...previous,
      [field]: value
    }))}
    onSave={() => {
      try {
        save(key(session), draft);

        setDetails(draft);

        setEditing(false);

        setMessage('Profile updated successfully.');
      }
      catch {
        setMessage('Unable to save profile.');
      }
    }}
    onSignOut={() => {
      setSession(null);
      router.replace('/');
    }}
  />;
}
