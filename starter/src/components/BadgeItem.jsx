export default function BadgeItem({badge, unlockedAt}) {

    return (
        <article className={unlockedAt ? "badge" : "badge badge-bloque"}>
            <h2>{badge.label}</h2>
            <p>{badge.conditionDescription}</p>
            <p>{unlockedAt ? `Débloqué le ${new Date(unlockedAt).toLocaleDateString("fr-FR")}` : "🔒 Non débloqué"}</p>
        </article>
    );
}
