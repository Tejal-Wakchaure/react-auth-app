import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import React from 'react'
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { API_BASE_URL } from "@/constants/api";
import axios from "axios";

const registerSchema = z.object({
name: z.string().min(2, "Name must be at least 2 characters"),
email: z.string().email("Please enter a valid email"),
password: z
.string()
.min(8, "Password must be at least 8 characters"),
});

type RegisterFormData = z.infer<typeof registerSchema>;

function RegisterPage() {
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();
const {
register,
handleSubmit,
formState: { errors, },
} = useForm<RegisterFormData>({
resolver: zodResolver(registerSchema),
defaultValues: {
name: "",
email: "",
password: "",
},
});

const onSubmit = async (values: RegisterFormData) => {
  try {
    setLoading(true);
    let url = API_BASE_URL + "/users/register";
    const response = await axios.post(url,values);
    toast.success(response.data.message);
    setTimeout(() => {
      navigate("/login");
    }, 1500);  
  } catch (error: any) {
    toast.error(
      error.response?.data?.message ||
      error.message ||
      "Something went wrong"
    );  
  }finally{
    setLoading(false);
  }
// TODO: Call Spring Boot Register API
// await axios.post("/api/auth/register", data);


};

return ( <div className="min-h-screen flex items-center justify-center bg-background px-4"> <Card className="w-full max-w-md shadow-lg"> <CardContent className="p-8"> <h1 className="text-center text-2xl font-bold">
Register Your Account </h1>

      <div className="my-5 border-b" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
        <div>
          <Input
            placeholder="Enter your name"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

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
          {loading ? "Registering..." : "Register"}
        </Button>
      </form>

      <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <span className="cursor-pointer font-medium text-primary hover:underline">
          <Link className="underline" to={"/login"}>Login</Link>
        </span>
      </div>
    </CardContent>
  </Card>
</div>


);
}

export default RegisterPage;
