import {
    BsFileEarmarkText,
    BsMagic,
    BsJournalCode
} from "react-icons/bs";



export default function Functionnalities(){

    return (
        <div className="grid justify-items-center gap-25 bg-[#F8F7FF] w-full min-h-screen">
            <div className="p-10">
                <p className="text-center text-2xl font-bold">Tout ce dont vous avez besoin pour créer vos documents</p>
            </div>

            <div className="p-10 flex flex-row gap-5">

                <div className="bg-white flex flex-col gap-2 border border-gray-300 rounded-xl p-3">
                    <img src="/Notion-logo.svg.webp" alt="logo" className="w-[32] h-[32]"/>
                    <p>Connexion à Notion</p>
                    <p>Connectez votre espace Notion en toute sécurité(OAuth 2.0).</p>
                </div>

                <div className="bg-white flex flex-col gap-2 border border-gray-300 rounded-xl p-3">
                    <BsFileEarmarkText size={32} className="text-[#6528D9]"/>
                    <p>Importation de contenu</p>
                    <p>Récupérez vos pages, base de données et blocs Notion en quelques clics.</p>
                </div>

                <div className="bg-white flex flex-col gap-2 border border-gray-300 rounded-xl p-3">
                    <BsJournalCode size={32} className="text-[#6528D9]"/>
                    <p>Editeur de documents</p>
                    <p>Visualisez et modifiez vos documents Récupérés sur Notion.</p>
                </div>

                <div className="bg-white flex flex-col gap-2 border border-gray-300 rounded-xl p-3">
                    <BsMagic size={32} className="text-[#6528D9]"/>
                    <p>Amélioration par l'IA</p>
                    <p>Obtenez un contenu plus clair, structuré et professionnel.</p>
                </div>

                <div className="bg-white flex flex-col gap-2 border border-gray-300 rounded-xl p-3">
                    <BsFileEarmarkText size={32} className="text-red-500"/>
                    <p>Exportation</p>
                    <p>Générer et télécharger un document PDF prêt à l'emploi.</p>
                </div>

            </div>
        </div>
    );

}
