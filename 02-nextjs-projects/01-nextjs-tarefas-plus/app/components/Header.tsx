"use client";

import { Session } from "next-auth";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import { useEffect } from "react";
import { FaGoogle, FaSignOutAlt } from "react-icons/fa";
import { CgSpinner } from "react-icons/cg";

import {
  getAuth,
  onAuthStateChanged,
  signInWithCredential,
  GoogleAuthProvider,
  signOut as firebaseSignOut
} from "firebase/auth";

import { app } from "../services/firebase";

type ExtendedSession = Session & { id_token: string };

export default function Header() {
  const { data: session, status } = useSession();
  const auth = getAuth(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      try {
        if (status !== "loading") {
          if (session?.user) {
            if (!firebaseUser || firebaseUser.email !== session.user.email) {
              const idToken = (session as ExtendedSession).id_token;

              if (idToken) {
                const credential = GoogleAuthProvider.credential(idToken);
                await signInWithCredential(auth, credential);
              }
            }
          } else {
            if (firebaseUser) {
              await firebaseSignOut(auth);
            }
          }
        }
      } catch (err) {
        console.error("Erro ao sincronizar a autenticação com Firebase: ", err);
        signOut();
      }
    });

    return () => unsubscribe();
  }, [session, status, auth]);

  return (
    <div
      className="h-full flex justify-center items-center bg-[var(--background)]"
    >
      <div className="max-w-[1024px] w-full px-4">
        <section className="flex justify-between items-center">
          <nav className="flex items-center">
            <Link href="/" className="text-3xl">
              <h1>
                <span>Tarefas</span>
                <span className="text-red-600 pl-0.5">+</span>
              </h1>
            </Link>

            {session?.user && (
              <Link
                href="/dashboard"
                className="bg-gray-50 py-1 px-3.5 mx-3.5 rounded hover:scale-110
                  transition-transform duration-500 text-[var(--background)]"
              >
                Meu Painel
              </Link>
            )}
          </nav>

          {status === "loading" ? (
            <CgSpinner size={24} className="animate-spin" />
          ) : (
            <button
              onClick={() => session ? signOut() : signIn("google")}
              title={session ? "Sair" : "Fazer login com o Google"}
              className="bg-transparent px-8 py-2 rounded-3xl text-white border
                border-white cursor-pointer transition-transform duration-500
                hover:scale-110 hover:bg-white hover:text-[var(--background)]"
            >
              {session ? (
                <span className="flex justify-center items-center">
                  <FaSignOutAlt className="mr-1" />
                  <span>Olá, {session.user?.name?.split(" ")[0]}</span>
                </span>
              ) : (
                <span className="flex justify-center items-center">
                  <FaGoogle className="mr-1" />
                  <span>Fazer login</span>
                </span>
              )}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}