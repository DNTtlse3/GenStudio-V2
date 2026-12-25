"use client";

import { useState} from "react";
import Image from "next/image";
import {
  BsFileEarmarkText,
  BsArrowRight,
  BsCheckLg,
  BsMagic
} from "react-icons/bs";


import Link from 'next/link';
import { useRouter } from "next/navigation";


export default function Home() {

  const router = useRouter();

  return (
    <div className="p-5 flex flex-col gap-5">

    <header className="sticky top-0 z-50 bg-white">

      <nav className="px-10 py-3 flex gap-85 items-center">

        <div className="flex flex-row gap-2 items-center">
          <BsFileEarmarkText className="text-purple-500" size={35}/>
          <p><strong>GenStudio</strong> Notion</p>
        </div>

        <div className="flex flex-row gap-3">
          <Link href="/functionnalities" className="cursor-pointer border border-white rounded-xl hover:bg-gray-200">
            Fonctionnalités
          </Link>
          <button className="cursor-pointer w-45 border border-white rounded-xl hover:bg-gray-200">
            Comment ça marche
          </button>
        </div>

        <div className="flex flex-row gap-5">

          <button
            className="p-1 flex-shrink h-9 w-32 border border-gray-300 rounded-xl cursor-pointer"
            onClick={() => router.push("/users")}
          >
            Se connecter
          </button>

          <button className="p-1 flex-shrink h-9 w-32 border rounded-xl bg-indigo-400 cursor-pointer text-white">
            Commencer
          </button>

        </div>
      </nav>

    </header>
    <main>
      <div className="flex flex-row">

        <div className="px-10 flex flex-col gap-7">

          <div className="w-87 h-10 p-5 border rounded-xl border-gray-300 flex items-center gap-3">
            <img src="/new-lockup-v3.svg" alt="logo" className="w-[70px] h-[70px]"/>
            <BsArrowRight />
            <BsFileEarmarkText />
            <p>Document professionel</p>
          </div>

          <p className="text-5xl font-bold">Transformez vos pages Notion en <span className="text-blue-500">documents professionels</span></p>

          <p>Générer, améliorez et exportez vos contenus Notion en documents élégants(PDF), avec l'aide de l'IA.</p>

          <div className="flex gap-10">
            <div className="flex items-center gap-5"><BsCheckLg size={32}/><p>Connexion sécurisée(OAuth)</p></div>
            <div className="flex items-center gap-5"><BsCheckLg size={32}/><p>Amélioration du contenu par IA</p></div>
            <div className="flex items-center gap-5"><BsCheckLg size={32}/><p>Export PDF professionnel</p></div>
          </div>

        </div>

        <img src="/SubConv.jpeg" className="w-[810px] h-[550px]"/>
      </div>

      <div className="px-10 flex gap-10">

        <div className="p-5 flex flex-col border border-gray-300 rounded-xl gap-2">
          <img src="/Notion-logo.svg.webp" className="w-[32px] h-[32px]" alt="logo"/>
          <p className="font-bold">Depuis Notion</p>
          <p>Utilisez vos pages et base de données existantes.</p>
        </div>

        <div className="p-5 flex flex-col border border-gray-300 rounded-xl gap-2">
          <BsMagic size={32}/>
          <p className="font-bold">Amélioré par l'IA</p>
          <p>Obtenez une version plus claire, structurée et professionnelle.</p>
        </div>

        <div className="p-5 flex flex-col border border-gray-300 rounded-xl gap-2">
          <BsFileEarmarkText size={32}/>
          <p className="font-bold">Prêt à partager</p>
          <p>Exportez en PDF, prêt pour rapport, une présentation ou un livrable.</p>
        </div>

      </div>
    </main>
    </div>
  );
}
