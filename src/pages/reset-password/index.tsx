import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import axios from "axios";
import toast from "react-hot-toast";
import { API_BASE_URL } from "@/constants/api";

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: z
      .string()
      .min(8, "Password must be at least 8 characters"),
  })
  .refine(
    (data) => data.password === data.confirmPassword,
    {
      message: "Passwords do not match",
      path: ["confirmPassword"],
    }
  );

type ResetPasswordFormData = z.infer<
  typeof resetPasswordSchema
>;

function ResetPasswordPage() {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (
    values: ResetPasswordFormData
  ) => {

    try {

      await axios.post(
        `${API_BASE_URL}/users/resetPassword`,
        {
          token,
          password: values.password,
        }
      );

      toast.success(
        "Password reset successful"
      );

      navigate("/login");

    } catch (error: any) {

      toast.error(
        error?.response?.data?.message ||
        "Password reset failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="p-8">

          <h1 className="text-center text-2xl font-bold">
            Reset Your Password
          </h1>

          <div className="my-5 border-b" />

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >

            <div>
              <Input
                type="password"
                placeholder="Enter new password"
                {...register("password")}
              />

              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <Input
                type="password"
                placeholder="Confirm new password"
                {...register("confirmPassword")}
              />

              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full border-2 border-yellow-500 bg-transparent text-yellow-600 hover:bg-yellow-500 hover:text-white"
            >
              {isSubmitting
                ? "Resetting..."
                : "Reset Password"}
            </Button>

          </form>

          <div className="mt-6 border-t pt-4 text-center text-sm text-muted-foreground">
            Back to{" "}
            <Link
              className="underline"
              to="/login"
            >
              Login
            </Link>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}

export default ResetPasswordPage;