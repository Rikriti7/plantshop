import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";



function Profile() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!user) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">
            Please Login
          </h1>

          <p className="text-gray-600 mb-6">
            You need to login to view your profile.
          </p>

          <Link
            to="/login"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Login
          </Link>
        </div>
      </section>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <section className="min-h-[80vh] py-16 px-6">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">

        <h1 className="text-3xl font-bold mb-8 text-center">
          My Profile 👤
        </h1>

        <div className="space-y-5">

          <div>
            <p className="text-gray-500">
              Name
            </p>

            <p className="text-xl font-semibold">
              {user.name || "User"}
            </p>
          </div>

          <div>
            <p className="text-gray-500">
              Email
            </p>

            <p className="text-xl font-semibold">
              {user.email}
            </p>
          </div>

        </div>

        <div className="flex gap-4 mt-8">

          <Link
            to="/orders"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            My Orders
          </Link>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-6 py-3 rounded-lg"
          >
            Logout
          </button>

        </div>

      </div>
    </section>
  );
}

export default Profile;