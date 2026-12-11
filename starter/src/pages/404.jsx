import {useEffect} from "react";
import {Link} from "react-router";

export default function NotFoundPage() {

    return (
        <>
            <h1>Page introuvable</h1>
            <p>Cette page n'existe pas.</p>
            <Link to="/">Retour au tableau de bord</Link>
        </>
    )
}
