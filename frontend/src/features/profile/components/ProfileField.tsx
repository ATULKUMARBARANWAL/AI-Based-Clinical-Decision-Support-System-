import { useId } from 'react';
interface Props {
  label: string;
  value: string;
  editing: boolean;
  onChange: (value: string) => void;
  type?: string;
}
export default function ProfileField({ label, value, editing, onChange, type = 'text' }: Props) {
  const id = useId();

  return <div className="min-w-0">
    <label
      htmlFor={editing ? id : undefined}
      className="text-sm text-slate-500"
    >
      {label}
    </label>

    {editing ? <input
      id={id}
      className="field"
      type={type}
      value={value}
      onChange={event => onChange(event.target.value)}
      maxLength={200}
    /> : <p className="mt-2 break-words font-medium text-slate-900">
      {value || 'Not provided'}
    </p>}
  </div>;
}
