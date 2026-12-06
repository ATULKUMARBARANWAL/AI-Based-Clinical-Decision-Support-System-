import type { Doctor } from "../container/DoctorManagementContainer";

interface DoctorListProps {
  doctors: Doctor[];
  loading: boolean;
}

export default function DoctorList({
  doctors,
  loading,
}: DoctorListProps) {
  if (loading) {
    return (
      <p className="p-6 text-sm text-gray-500">
        Loading doctors...
      </p>
    );
  }

  if (!doctors.length) {
    return (
      <p className="p-6 text-sm text-gray-500">
        No doctors found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="px-5 py-4">S.No.</th>
            <th className="px-5 py-4">Name</th>
            <th className="px-5 py-4">Email</th>
            <th className="px-5 py-4">Role</th>
            <th className="px-5 py-4">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {doctors.map((doctor, index) => (
            <tr
              key={doctor.id}
              className="hover:bg-gray-50"
            >
              <td className="px-5 py-4">
                {index + 1}
              </td>

              <td className="px-5 py-4 font-medium">
                {doctor.name}
              </td>

              <td className="px-5 py-4">
                {doctor.email}
              </td>

              <td className="px-5 py-4">
                {doctor.role}
              </td>

              <td className="px-5 py-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    doctor.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {doctor.isActive
                    ? "Active"
                    : "Inactive"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}