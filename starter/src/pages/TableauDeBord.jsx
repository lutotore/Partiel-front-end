import {useEffect} from "react";
import ChallengeCard from "../components/ChallengeCard";
import ProgressGauge from "../components/ProgressGauge";
import ActivityFeed from "../components/ActivityFeed";

/*Salutation (« Bonjour Karim »), défi du jour avec son statut et ses actions,
jauge de progression de l'objectif suivi, score total et série de jours, impact
cumulé estimé, fil d'activité (5 dernières actions)*/

export default function TableauDeBord({user, challenges, goals, defiDuJour, userGoal, score, serie, impact, actions, changerStatut}) {

    useEffect(() => {
        document.title = "Tableau de bord - Ecoda";
    }, []);

    if (!user)
        return (
            <>
                <h1>Tableau de bord</h1>
                <p>Choisissez un profil dans l'en-tête pour commencer.</p>
            </>
        );

    const defi = challenges.find(c => c.id === defiDuJour?.challengeId);
    const objectif = goals.find(g => g.id === userGoal?.goalId);

    return (
        <>
            <h1>Bonjour {user.firstName}</h1>

            <section>
                <h2>Défi du jour</h2>
                {defi ? (
                    <ChallengeCard
                        challenge={defi}
                        categorie={goals.find(g => g.id === defi.goalId)?.label}
                        status={defiDuJour.status}
                        onValidate={() => changerStatut("validated")}
                        onRetry={() => changerStatut("to_retry")}
                    />
                ) : <p>Pas de défi aujourd'hui, profitez-en pour souffler !</p>}
            </section>

            <div className="stats">
                <section>
                    <h2>Mon objectif</h2>
                    <ProgressGauge percent={userGoal?.progressPercent ?? 0} label={objectif?.label}/>
                </section>

                <section aria-live="polite">
                    <h2>Mes résultats</h2>
                    <p>Score : {score} points</p>
                    <p>Série : {serie} jours</p>
                    <p>Impact : environ {impact} kg de CO₂ évités (estimation)</p>
                </section>
            </div>

            <section>
                <h2>Activité récente</h2>
                <ActivityFeed actions={actions.slice(0, 5)} challenges={challenges}/>
            </section>
        </>
    );
}
