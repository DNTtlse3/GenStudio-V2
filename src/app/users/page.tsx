"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function AuthForm() {

    const [isLogin, setIsLogin] = useState(true);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {

        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const email = formData.get("email");
        const password = formData.get("password");

        // Ici, envoyer les données à ton API.
        // Ne pas afficher ou enregistrer le mot de passe dans les logs.
    }

    return (
        <div className="flex flex-col items-center justify-center p-5 gap-5">
            <h2>{isLogin ? "Connexion" : "Inscription"}</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {!isLogin && (
                <div className="flex flex-row gap-20">
                    <label htmlFor="name">Nom</label>
                    <input
                        className="p-2 border border-gray-300 rounded-xl"
                        id="name"
                        type="text"
                        name="name"
                        autoComplete="name"
                        required
                    />
                </div>
            )}

            <div className="flex flex-row gap-19">
                <label htmlFor="email">Email</label>
                <input
                    className="p-2 border border-gray-300 rounded-xl"
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                />
            </div>

            <div className="flex flex-row gap-5">
                <label htmlFor="password">Mot de passe</label>
                <input
                    className="p-2 border border-gray-300 rounded-xl"
                    id="password"
                    type="password"
                    name="password"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    minLength={8}
                    required
                />
            </div>

            </form>

            <button type="submit" className="p-1 border border-gray-300 rounded-xl cursor-pointer">
                {isLogin ? "Se connecter" : "S'inscrire"}
            </button>

            <p>
            {isLogin
            ? "Vous n'avez pas de compte ?"
            : "Vous avez déjà un compte ?"
            }
            </p>

            <button
                className="p-2 border border-gray-300 rounded-xl cursor-pointer"
                type="button"
                onClick={() => setIsLogin(!isLogin)}
            >
                {isLogin ? "Créer un compte" : "Se connecter"}
            </button>
        </div>
    );
}
