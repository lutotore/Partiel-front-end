import {Link, NavLink} from "react-router";

export default function Header({profile, profileActif, setProfileActif}) {
    return (
        <header className="header">
            <div className="brand">
                <Link to="/">
                    <span className="logo" aria-hidden="true"></span>
                    <p>ecoda</p>
                </Link>
            </div>

            <nav className="navigation" aria-label="Navigation principale">
                <NavLink to="/" end>Tableau de bord</NavLink>
                <NavLink to="/defis">Mes Défis</NavLink>
                <NavLink to="/badges">Mes Badges</NavLink>
            </nav>

            <div className="slect">
                <label htmlFor="select-profil">Selectionner votre profile : </label>
                <select id="select-profil" onChange={e => setProfileActif(e.target.value)} value={profileActif}>
                    <option value="">--Choisir--</option>
                    {profile.map((profile) => (
                        <option key={profile.id} value={profile.firstName}>{profile.firstName}</option>
                    ))}
                </select>
            </div>
        </header>
    )
}
