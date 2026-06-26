import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

function HomePage() {

  const token = localStorage.getItem("token");

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <Card className="w-full max-w-4xl shadow-xl">
        <CardContent className="py-16 px-8 text-center">

          <h1 className="text-5xl font-bold mb-4">
            🔐 Welcome to Auth System
          </h1>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A secure authentication application built with
            <strong> Spring Boot</strong>,
            <strong> React</strong>,
            <strong> JWT Authentication</strong>,
            <strong> Spring Security</strong>, and
            <strong> PostgreSQL</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">

            <div className="rounded-lg border p-4 bg-white">
              ✅ Secure JWT Authentication
            </div>

            <div className="rounded-lg border p-4 bg-white">
              ✅ Spring Security
            </div>

            <div className="rounded-lg border p-4 bg-white">
              ✅ Email Verification
            </div>

            <div className="rounded-lg border p-4 bg-white">
              ✅ Forgot & Reset Password
            </div>

          </div>

          <div className="mt-10 flex justify-center gap-4">

            {token ? (
              <>
                <Link to="/dashboard">
                  <Button size="lg">
                    Go to Dashboard
                  </Button>
                </Link>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    localStorage.clear();
                    window.location.reload();
                  }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button size="lg">
                    Login
                  </Button>
                </Link>

                <Link to="/register">
                  <Button
                    size="lg"
                    variant="outline"
                  >
                    Register
                  </Button>
                </Link>
              </>
            )}

          </div>

        </CardContent>
      </Card>
    </div>
  );
}

export default HomePage;