import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import { API_BASE_URL } from "@/constants/api";
import { Card, CardContent } from "@/components/ui/card";

function VerifyEmailPage() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const verifyEmail = async () => {

            try {

                const token = searchParams.get("token");

                if (!token) {
                    toast.error("Verification token not found");
                    return;
                }

                const response = await axios.get(
                    `${API_BASE_URL}/users/verifyEmail?token=${token}`
                );

                toast.success(response.data.message);

                setTimeout(() => {
                    navigate("/login");
                }, 2000);

            } catch (error: any) {

                toast.error(
                    error?.response?.data?.message ||
                    "Email verification failed"
                );

            } finally {
                setLoading(false);
            }
        };

        verifyEmail();

    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <Card className="w-full max-w-md">
                <CardContent className="p-8 text-center">

                    {loading ? (
                        <>
                            <h1 className="text-2xl font-bold">
                                Verifying Email...
                            </h1>

                            <p className="mt-3 text-muted-foreground">
                                Please wait while we verify your account.
                            </p>
                        </>
                    ) : (
                        <>
                            <h1 className="text-2xl font-bold">
                                Verification Complete
                            </h1>

                            <p className="mt-3 text-muted-foreground">
                                Redirecting to Login...
                            </p>
                        </>
                    )}

                </CardContent>
            </Card>
        </div>
    );
}

export default VerifyEmailPage;