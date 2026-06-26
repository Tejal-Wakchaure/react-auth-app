import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "@/constants/api";

const forgetPasswordSchema = z.object({
email: z.string().email("Please enter a valid email")
});

type ForgetPasswordFormData = z.infer<typeof forgetPasswordSchema>;

function ForgetPasswordPage() {
const {
register : forgetPassword,
handleSubmit,
formState: { errors, isSubmitting },
} = useForm<ForgetPasswordFormData>({
resolver: zodResolver(forgetPasswordSchema),
defaultValues: {
email: "",
},
});

const onSubmit = async (data: {email:string}) => {

  await axios.post(
    `${API_BASE_URL}/users/forgotPassword`,
    data
  );

  toast.success(
    "Password reset link sent"
  );

// TODO: Call Spring Boot forgetPassword API
// await axios.post("/api/auth/forgetPassword", data);


};

return ( <div className="min-h-screen flex items-center justify-center bg-background px-4"> <Card className="w-full max-w-md shadow-lg"> <CardContent className="p-8"> <h1 className="text-center text-2xl font-bold">
Forgot Password ? </h1>

      <div className="my-5 border-b" />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4"
      >
          <h1 className="text-sm text-gray-600">
            Enter Your Email to Reset Your Password
          </h1>
        <div>
          <Input
            type="email"
            placeholder="Enter your email"
            {...forgetPassword("email")}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full border-2 border-yellow-500 bg-transparent text-yellow-600 hover:bg-yellow-500 hover:text-white"
        >
          {isSubmitting ? "Sending..." : "Send Resent Link"}
        </Button>
      </form>

      <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
        Click Here To {" "}
        <span className="cursor-pointer font-medium text-primary hover:underline">
          <Link className="underline" to={"/login"}>Login</Link>
        </span>
      </div>
    </CardContent>
  </Card>
</div>


);
}

export default ForgetPasswordPage;
