import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

import React from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "@/constants/api";
import { useNavigate } from "react-router-dom";


const loginSchema = z.object({
//name: z.string().min(2, "Name must be at least 2 characters"),
email: z.string().email("Please enter a valid email"),
password: z
.string()
.min(8, "Password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

function LoginPage() {
const {
register,
handleSubmit,
formState: { errors, },
} = useForm<LoginFormData>({
resolver: zodResolver(loginSchema),
defaultValues: {
  email: "",
//name: "",
password: "",
},
});

const navigate = useNavigate();
const [loading, setLoading] = React.useState(false);

const onSubmit = async (values: LoginFormData) => {
  try {
    setLoading(true);

    const response = await axios.post(
      `${API_BASE_URL}/users/login`,
      values
    );

    localStorage.setItem(
      "token",
      response.data.token
    );

    localStorage.setItem(
      "user",
      JSON.stringify(response.data.user)
    );

    toast.success(response.data.message);
    //console.log("LOGIN RESPONSE", response.data);
    //console.log("TOKEN FROM RESPONSE", response.data.token);
    navigate("/dashboard");
  } catch (error: any) {
    toast.error(
      error?.response?.data?.message ||
      "Login failed"
    );
  } finally {
    setLoading(false);
  }

// TODO: Call Spring Boot Register API
// await axios.post("/api/auth/register", data);


};

return ( <div className="min-h-screen flex items-center justify-center bg-background px-4"> <Card className="w-full max-w-md shadow-lg"> <CardContent className="p-8"> <h1 className="text-center text-2xl font-bold">
Log in to Your Account </h1>

      <div className="my-5 border-b" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <div>
          <Input
            type="email"
            placeholder="Enter your email"
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <Input
            type="password"
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading}
          className="w-full border-2 border-yellow-500 bg-transparent text-yellow-600 hover:bg-yellow-500 hover:text-white"
        >
          {loading ? "Processing..." : "Login"}
        </Button>
      </form>

      <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
        Don't have an account?{" "}
        <span className="cursor-pointer font-medium text-primary hover:underline">
          <Link className="underline" to={"/register"}>Register</Link>
        </span>
      </div>
          <Link className="underline" to={"/forgetPassword"}>Forget Password</Link>
    </CardContent>
  </Card>
</div>


);
}

export default LoginPage;
