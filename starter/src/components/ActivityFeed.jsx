import StatusBadge from "./StatusBadge";

export default function ActivityFeed({actions, challenges}) {
    if (actions.length === 0)
        return <p>Votre premier défi vous attend !</p>;

    return (
        <ul className="fil">
            {actions.map(actions => (
                <li key={actions.id}>
                    {new Date(actions.actionDate).toLocaleDateString("fr-FR")} : {challenges.find(c => c.id === actions.challengeId)?.title} <StatusBadge status={actions.status}/>
                </li>
            ))}
        </ul>
    );
}

