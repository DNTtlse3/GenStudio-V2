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
        <div>
            <h2>{isLogin ? "Connexion" : "Inscription"}</h2>

            <form onSubmit={handleSubmit}>
                {!isLogin && (
                    <div>
                        <label htmlFor="name">Nom</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            autoComplete="name"
                            required
                        />
                    </div>
                )}

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Mot de passe</label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        autoComplete={isLogin ? "current-password" : "new-password"}
                        minLength={8}
                        required
                    />
                </div>

                <button type="submit">
                    {isLogin ? "Se connecter" : "S'inscrire"}
                </button>
            </form>

            <p>
                {isLogin
                    ? "Vous n'avez pas de compte ?"
                    : "Vous avez déjà un compte ?"
                }
            </p>

            <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
            >
                {isLogin ? "Créer un compte" : "Se connecter"}
            </button>
        </div>
    );
}
