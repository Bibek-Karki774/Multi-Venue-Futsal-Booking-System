import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../../store/auth";
import { logoutUser } from "../../api/auth";

function Owner() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logoutUser();
    logout();
    toast.success("Signed out.");
    navigate("/login");
  };

  return (
    <div className="mx-auto max-w-container px-5 py-16 md:px-8">
      <h1 className="font-display text-4xl font-extrabold md:text-5xl">
        This is owner page
      </h1>
      {user && (
        <p className="mt-4 text-white/70">
          Logged in as {user.fullName} ({user.role})
        </p>
      )}
     
      <button
        onClick={handleLogout}
        className="mt-8 min-h-11 cursor-pointer rounded-3xl bg-green px-6 py-3 text-base font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
      >
        Log out
      </button>
    </div>
  );
}

export default Owner;