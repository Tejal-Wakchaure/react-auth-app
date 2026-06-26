import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "@/constants/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface User {
  id: number;
  name: string;
  email: string;
  verified: boolean;
}

function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        `${API_BASE_URL}/users/profile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Change this if your API returns response.data.user
      setUser(response.data);
    } catch (error) {
      toast.error("Unable to load profile");
      navigate("/login");
    }
  };

  const logout = () => {
    localStorage.clear();
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            Authentication App
          </h1>

          <div className="flex gap-3">

            <Link to="/">
              <Button variant="outline">
                Home
              </Button>
            </Link>

            <Button
              variant="outline"
              onClick={logout}
            >
              Logout
            </Button>

          </div>

        </div>
      </nav>

      <div className="max-w-5xl mx-auto py-10 px-5">

        {/* Welcome */}

        <div className="mb-8">

          <h2 className="text-4xl font-bold">
            Welcome back, {user?.name}
          </h2>

          <p className="text-gray-500 mt-2">
            Manage your account information and security settings.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-6">

          {/* Profile */}

          <Card>

            <CardHeader>
              <CardTitle>
                Account Information
              </CardTitle>
            </CardHeader>

            <CardContent>

              <div className="space-y-5">

                <div>
                  <p className="text-sm text-gray-500">
                    Full Name
                  </p>

                  <p className="text-lg font-semibold">
                    {user?.name}
                  </p>
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-gray-500">
                    Email Address
                  </p>

                  <p className="text-lg font-semibold">
                    {user?.email}
                  </p>
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-gray-500">
                    User ID
                  </p>

                  <p className="text-lg font-semibold">
                    #{user?.id}
                  </p>
                </div>

              </div>

            </CardContent>

          </Card>

          {/* Security */}

          <Card>

            <CardHeader>
              <CardTitle>
                Security
              </CardTitle>
            </CardHeader>

            <CardContent>

              <div className="space-y-5">

                <div className="flex justify-between">
                  <span>Email Verification</span>

                  <span
                    className={
                      user?.verified
                        ? "text-green-600 font-semibold"
                        : "text-red-600 font-semibold"
                    }
                  >
                    {user?.verified ? "Verified" : "Not Verified"}
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span>Password</span>

                  <span className="text-green-600 font-semibold">
                    Protected
                  </span>
                </div>

                <Separator />

                <div className="flex justify-between">
                  <span>Authentication</span>

                  <span className="text-green-600 font-semibold">
                    JWT Enabled
                  </span>
                </div>

              </div>

            </CardContent>

          </Card>

          {/* Quick Actions */}

          <Card className="lg:col-span-2">

            <CardHeader>
              <CardTitle>
                Quick Actions
              </CardTitle>
            </CardHeader>

            <CardContent>

              <div className="flex flex-wrap gap-4">

                <Button
                  onClick={() =>
                    navigate("/forgetPassword")
                  }
                >
                  Forgot Password
                </Button>

                <Button
                  onClick={() => navigate("/")}
                >
                  Go to Home
                </Button>

                <Button
                  onClick={logout}
                >
                  Logout
                </Button>

              </div>

            </CardContent>

          </Card>

        </div>

      </div>

    </div>
  );
}

export default DashboardPage;