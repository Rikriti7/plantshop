
import { Button } from "@base-ui/react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center px-6">

      {/* Lottie Animation */}
      <div className="w-80 h-80">
        <DotLottieReact src="https://lottie.host/f8132dcc-7322-4a12-b0d0-f764c0bbba0b/KMUGsUEfF8.lottie"loop autoplay />
      </div>

      {/* 404 Text */}
      <h1 className="text-6xl font-bold text-green-600 mt-4">
        404
      </h1>

      <h2 className="text-3xl font-bold mt-3">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-3 mb-6">
        Sorry, the page you are looking for doesn't exist.
      </p>

      {/* Go Home Button */}
      <Button
        className="cursor-pointer bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        onClick={() => {
          navigate("/");
          toast.success("Redirected to Home");
        }}
      >
        Go Home
      </Button>

    </div>
  );
};

export default NotFound;