import { clerkClient } from "@clerk/nextjs/server";
import { removeRole, setRole } from "./_actions";

export default async function AdminDashboard() {
  const client = await clerkClient();
  const users = (await client.users.getUserList()).data;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <p className="mb-8 text-gray-600">
        This is the protected admin dashboard restricted to users with the
        <span className="font-semibold text-blue-600"> admin </span>
        role.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {users.map((user) => {
          const primaryEmail = user.emailAddresses.find(
            (email) => email.id === user.primaryEmailAddressId
          )?.emailAddress;

          const role = user.publicMetadata.role as string;

          return (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow p-5 flex flex-col gap-3 border"
            >
              {/* User Info */}
              <div>
                <h2 className="text-lg font-semibold">
                  {user.firstName} {user.lastName}
                </h2>
                <p className="text-sm text-gray-500">{primaryEmail}</p>
              </div>

              {/* Role */}
              <div>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    role === "admin"
                      ? "bg-green-100 text-green-700"
                      : role === "moderator"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {role || "No Role"}
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-2">
                <form action={setRole} className="flex-1">
                  <input type="hidden" value={user.id} name="id" />
                  <input type="hidden" value="admin" name="role" />
                  <button
                    type="submit"
                    className="w-full bg-green-500 text-white py-1.5 rounded-lg hover:bg-green-600 transition"
                  >
                    Make Admin
                  </button>
                </form>

                <form action={setRole} className="flex-1">
                  <input type="hidden" value={user.id} name="id" />
                  <input type="hidden" value="moderator" name="role" />
                  <button
                    type="submit"
                    className="w-full bg-yellow-500 text-white py-1.5 rounded-lg hover:bg-yellow-600 transition"
                  >
                    Make Moderator
                  </button>
                </form>
              </div>

              <form action={removeRole}>
                <input type="hidden" value={user.id} name="id" />
                <button
                  type="submit"
                  className="w-full mt-2 bg-red-500 text-white py-1.5 rounded-lg hover:bg-red-600 transition"
                >
                  Remove Role
                </button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
