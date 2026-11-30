
import Link from "next/link";

export default function NotFound() {
    return (
        <main className="notFound">
            <div className="notFoundContent">
                <h1>404</h1>

                <h2>Oups ! Restaurant introuvable</h2>

                <p>
                    Désolé, le restaurant que vous recherchez
                    n'existe pas ou n'est plus disponible.
                </p>

                <Link href="/" className="backHome">
                    Retour à l'accueil
                </Link>
            </div>
        </main>
    );
}
