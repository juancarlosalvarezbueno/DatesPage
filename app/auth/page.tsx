"use client";

import { useState } from "react";

export default function AuthPage() {
    const [isSignUp,setIsSignUp] = useState<boolean>(false);


    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
            <div className="max-w-md w-full space-y8 -8">
                <div className="text-center"> 
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                        StreamCouple
                    </h1>
                    <p className="text-lg text-gray-600 dark:text-gray-300">
                        {isSignUp? "Create your account" :"Sign in to your account to continue"}
                    </p>
                </div>
            </div>
        </div>
    );
}