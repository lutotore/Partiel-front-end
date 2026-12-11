/*Catalogue des 12 défis en cartes, filtrable par objectif et par difficulté,
avec le défi du jour mis en avant*/

import {useEffect, useState} from "react";
import ChallengeCard from "../components/ChallengeCard";

export default function MesDefis({challenges, goals, defiDuJour, changerStatut}) {

    const [search, setSearch] = useState('');
    const [difficulte, setDifficulte] = useState('');
    const [objectif, setObjectif] = useState('');

    useEffect(() => {
        document.title = "Mes défis - Ecoda";
    }, []);

    const defiDuJourDetail = challenges.find(d => d.id === defiDuJour?.challengeId);

    const defisFiltres = challenges
        .filter(d => d.title.toLowerCase().includes(search.toLowerCase()))
        .filter(d => difficulte === '' || d.difficulty === difficulte)
        .filter(d => objectif === '' || d.goalId === Number(objectif));

    return (
        <>
            <h1>Mes défis</h1>

            {defiDuJourDetail && (
                <section className="defi-du-jour">
                    <h2>Défi du jour</h2>
                    <ChallengeCard
                        challenge={defiDuJourDetail}
                        categorie={goals.find(g => g.id === defiDuJourDetail.goalId)?.label}
                        status={defiDuJour.status}
                        onValidate={() => changerStatut("validated")}
                        onRetry={() => changerStatut("to_retry")}
                    />
                </section>
            )}

            <section>
                <h2>Tous les défis</h2>
                <div className="search">
                    <label htmlFor="search-input">Rechercher un défi</label>
                    <input
                        type="search"
                        name="search"
                        id="search-input"
                        placeholder="Rechercher un défi"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <label htmlFor="select-objectif">Objectif</label>
                    <select id="select-objectif" value={objectif} onChange={(e) => setObjectif(e.target.value)}>
                        <option value="">Tous les objectifs</option>
                        {goals.map(g => (
                            <option key={g.id} value={g.id}>{g.label}</option>
                        ))}
                    </select>

                    <label htmlFor="select-difficulte">Difficulté</label>
                    <select id="select-difficulte" value={difficulte} onChange={(e) => setDifficulte(e.target.value)}>
                        <option value="">Toutes les difficultés</option>
                        <option value="facile">Facile</option>
                        <option value="moyen">Moyen</option>
                        <option value="ambitieux">Ambitieux</option>
                    </select>

                    <button onClick={() => { setSearch(''); setDifficulte(''); setObjectif(''); }}>Réinitialiser</button>
                </div>

                {defisFiltres.length === 0 && <p>Aucun défi ne correspond à votre recherche.</p>}

                <div className="liste-defis">
                    {defisFiltres.map((defi) => (
                        <ChallengeCard key={defi.id} challenge={defi} categorie={goals.find(g => g.id === defi.goalId)?.label}/>
                    ))}
                </div>
            </section>
        </>
    )
}
