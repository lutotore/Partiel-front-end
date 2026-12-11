/*Les 8 badges : débloqués (avec date) et non débloqués (grisés et libellés «
Non débloqué »)*/

import {useEffect} from "react";
import BadgeItem from "../components/BadgeItem";

export default function MesBadges({user, badges, userBadges}) {

    useEffect(() => {
        document.title = "Mes badges - Ecoda";
    }, []);

    const badgesUser = user ? userBadges : [];

    return (
        <>
            <h1>Mes badges</h1>
            {badgesUser.length === 0 && <p>Relevez votre premier défi pour débloquer votre premier badge !</p>}
            <div className="liste-badges">
                {badges.map(badge => (
                    <BadgeItem
                        key={badge.id}
                        badge={badge}
                        unlockedAt={badgesUser.find(ub => ub.badgeId === badge.id)?.unlockedAt}
                    />
                ))}
            </div>
        </>
    );
}
