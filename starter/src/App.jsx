import TableauDeBord from "./pages/TableauDeBord";
import MesDefis from "./pages/MesDefis";
import MesBadges from "./pages/MesBadges";
import NotFoundPage from "./pages/404";
import Header from "./components/Header";
import { BrowserRouter, Route, Routes } from "react-router";
import {useEffect, useState} from "react";

// Date du jour fixe : les données s'arrêtent au 30/07/2026
const TODAY = "2026-07-30";
const API = "http://localhost:3001";

export default function App(){

    const [profile, setProfile] = useState([]);
    const [profileActif, setProfileActif] = useState("");

    // Données communes à toutes les vues (chargées une seule fois)
    const [challenges, setChallenges] = useState([]);
    const [goals, setGoals] = useState([]);
    const [badges, setBadges] = useState([]);

    // Données de l'utilisateur sélectionné
    const [actions, setActions] = useState([]);
    const [userGoal, setUserGoal] = useState(null);
    const [userBadges, setUserBadges] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const user = profile.find(p => p.firstName === profileActif);

    useEffect(() => {
        Promise.all([
            fetch(`${API}/users`).then(res => res.json()),
            fetch(`${API}/challenges`).then(res => res.json()),
            fetch(`${API}/ecologicalGoals`).then(res => res.json()),
            fetch(`${API}/badges`).then(res => res.json()),
        ])
            .then(([users, challenges, goals, badges]) => {
                setProfile(users);
                setChallenges(challenges);
                setGoals(goals);
                setBadges(badges);
            })
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        if (!user)
            return;

        setLoading(true);
        Promise.all([
            fetch(`${API}/challengeActions?userId=${user.id}`).then(res => res.json()),
            fetch(`${API}/userGoals?userId=${user.id}`).then(res => res.json()),
            fetch(`${API}/userBadges?userId=${user.id}`).then(res => res.json()),
        ])
            .then(([actions, userGoals, userBadges]) => {
                setActions(actions);
                setUserGoal(userGoals[0]);
                setUserBadges(userBadges);
            })
            .catch(() => setError(true))
            .finally(() => setLoading(false));
    }, [profileActif]);

    // ----- Calculs (règles de la section 6) -----

    const defiDuJour = actions.find(a => a.actionDate === TODAY);
    const valides = actions.filter(a => a.status === "validated");
    const score = valides.reduce((total, a) => total + (challenges.find(c => c.id === a.challengeId)?.points ?? 0), 0);

    // Série : jours consécutifs avec une action validée, en remontant depuis TODAY (ou la veille)
    const jour = new Date(TODAY);
    if (!valides.some(a => a.actionDate === TODAY))
        jour.setUTCDate(jour.getUTCDate() - 1);
    let serie = 0;
    while (valides.some(a => a.actionDate === jour.toISOString().slice(0, 10))) {
        serie++;
        jour.setUTCDate(jour.getUTCDate() - 1);
    }

    // Impact : score × 0,1 kg, arrondi à 0,1
    const impact = (Math.round(score) / 10).toLocaleString("fr-FR");

    // Fil d'activité : de la plus récente à la plus ancienne
    const actionsTriees = [...actions].sort((a, b) => b.actionDate.localeCompare(a.actionDate));

    // Validation simulée côté front (pas de POST)
    function changerStatut(status) {
        setActions(actions.map(a => a.id === defiDuJour.id ? {...a, status: status} : a));

        const defi = challenges.find(c => c.id === defiDuJour.challengeId);
        if (status === "validated" && userGoal && defi.goalId === userGoal.goalId) {
            setUserGoal({...userGoal, progressPercent: Math.min(100, userGoal.progressPercent + 10)});
        }
    }

    function contenu(page) {
        if (error)
            return <p role="alert">Impossible de charger vos données. Vérifiez que l'API est lancée.</p>;
        if (loading)
            return <p aria-busy="true">Chargement…</p>;
        return page;
    }

    return (
        <>
            <BrowserRouter>
                <Header profile={profile} profileActif={profileActif} setProfileActif={setProfileActif}/>
                <main>
                    <Routes>
                        <Route path="/" element={contenu(
                            <TableauDeBord
                                user={user}
                                challenges={challenges}
                                goals={goals}
                                defiDuJour={defiDuJour}
                                userGoal={userGoal}
                                score={score}
                                serie={serie}
                                impact={impact}
                                actions={actionsTriees}
                                changerStatut={changerStatut}
                            />
                        )} />
                        <Route path="/defis" element={contenu(
                            <MesDefis
                                challenges={challenges}
                                goals={goals}
                                defiDuJour={defiDuJour}
                                changerStatut={changerStatut}
                            />
                        )} />
                        <Route path="/badges" element={contenu(
                            <MesBadges user={user} badges={badges} userBadges={userBadges}/>
                        )} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </main>
            </BrowserRouter>
        </>
    )
}
