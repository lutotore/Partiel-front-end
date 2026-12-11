import StatusBadge from "./StatusBadge";

export default function ChallengeCard({challenge, categorie, status, onValidate, onRetry}) {
    return (
        <article className="carte-defis">
            <h3 className="defis-title">{challenge.title}</h3>
            <p className="defis-desc">{challenge.description}</p>
            <p className="defis-cat">Catégorie : {categorie}</p>
            <p className="defis-dif">Difficulté : {challenge.difficulty}</p>
            <p className="defis-point">{challenge.points} points</p>
            {status && <StatusBadge status={status}/>}
            {status && status !== "validated" && (
                <div className="defis-actions">
                    <button onClick={onValidate}>J'ai relevé le défi</button>
                    {status === "proposed" && <button onClick={onRetry}>À retenter demain</button>}
                </div>
            )}
        </article>
    );
}
