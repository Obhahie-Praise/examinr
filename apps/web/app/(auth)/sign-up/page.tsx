"use client";
import { FloatingLabelInput } from "@/components/ui/floating-label-input";
import { authClient } from "@/lib/auth-client";
import { SiGoogle } from "@icons-pack/react-simple-icons";
import { Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import React, { useState } from "react";

interface SignUpData {
  name: string;
  email: string;
  password: string;
}

const AuthSignUpPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const loader = useTopLoader()
  const router = useRouter()

  const createAccount = async ({ name, email, password }: SignUpData) => {
    setLoading(true);
    setError(null);

    try {
      const { data, error } = await authClient.signUp.email({
        name,
        email,
        password,
        callbackURL: "/personal-information",
      });

      if (error) {
        setError(error.message || "something went wrong")
        return
      }

      if (!data) {
        setError("something went wrong")
        return
      }

      router.push("/personal-information")
    } catch {
      setError("seems like you need to get connected")
    } finally {
      setLoading(false)
    }
  };

  const socialauth = async () => {
    setLoading(true);
    setError(null);

    try {
      const {error} = await authClient.signIn.social({
      provider: 'google',
      callbackURL: "/home"
    })

    if (error) {
      setError(error.message || "unable to sign in with google")
      setLoading(false)
      return
    }
    } catch {
      setError("something went wrong")
      setLoading(false)
    }
    
  }

  return (
    <div className="flex items-center justify-center min-h-full pt-20">
      <div className="">
        <h1 className="text-center font-semibold text-3xl">
          create an account
        </h1>
        <p className="py-6 text-sm text-red-500 font-medium text-center">{error}</p>
        <button onClick={socialauth} type="button" disabled={loading} className={`${loading ? `opacity-70 cursor-not-allowed` : 'cursor-pointer'} flex w-full items-center gap-3 text-lg transition-all font-medium justify-center py-3 rounded-full border border-neutral-300 hover:border-neutral-400 dark:border-neutral-900  dark:hover:border-neutral-800`}>
          <SiGoogle size={18} />
          <p className="">continue with google</p>
        </button>
        <div className="flex items-center gap-3 py-8">
          <div className="w-full flex-1 h-0.5 bg-neutral-300 dark:bg-neutral-800 rounded-full" />
          <p className="text-sm font-medium text-neutral-400 dark:text-neutral-500">
            or create with email
          </p>
          <div className="w-full flex-1 h-0.5 bg-neutral-300 dark:bg-neutral-800 rounded-full" />
        </div>
        <form
          className="flex flex-col gap-5 w-md"
          onSubmit={(e) => {
            e.preventDefault()
            createAccount({ name, email, password });
          }}
        >
          <FloatingLabelInput
            label="full name"
            defaultValue=""
            type="text"
            clearable={false}
            value={name}
            onChange={(e) => {setName(e)}}
            className=""
            helperText=""
          />
          <FloatingLabelInput
            label="your email"
            defaultValue=""
            type="email"
            value={email}
            onChange={(e) => {setEmail(e)}}
            clearable={false}
            className=""
            helperText=""
          />
          <FloatingLabelInput
            label="password"
            defaultValue=""
            type="password"
            value={password}
            clearable={false}
            onChange={(e) => {setPassword(e)}}
            className=""
            helperText=""
          />
          <button disabled={loading} 
            className={`${loading ? `opacity-70 cursor-not-allowed` : 'cursor-pointer'} text-lg font-medium py-3 rounded-full bg-blue-500 hover:bg-blue-600 cursor-pointer shadow-xl transition-all text-white w-full`}
            type="submit"
          >
            <p className="">{loading ? 'creating account...' : 'continue with email'}</p>
          </button>
        </form>
        <p className="py-3 text-neutral-500 font-medium text-center">
          already have an account?{" "}
          <Link className="underline" href={"/sign-in"}>
            sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthSignUpPage;