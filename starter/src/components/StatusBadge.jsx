const libelles = {
    proposed: {texte: "À faire"},
    validated: {texte: "Validé"},
    to_retry: {texte: "À retenter"},
};

export default function StatusBadge({status}) {
    const libelle = libelles[status];
    if (!libelle)
        return null;

    return (
        <span className={`statut statut-${status}`}>
            <span aria-hidden="true"></span> {libelle.texte}
        </span>
    );
}
