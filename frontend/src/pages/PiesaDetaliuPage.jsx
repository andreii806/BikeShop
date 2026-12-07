import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import IconTip from "../components/IconTip.jsx";
import PiesaForm from "../components/PiesaForm.jsx";
import { deletePiesa, fetchCategorii, fetchPiesa, updatePiesa } from "../api.js";
import { ETICHETE_CATEGORIE, formatPret } from "../constants.js";
import styles from "./PiesaDetaliuPage.module.css";

// Pagina unei singure piese: id-ul vine din adresă (/piese/3).
// Are două moduri, alese de state-ul editare: afișare sau formular.
export default function PiesaDetaliuPage() {
    const { id } = useParams(); // text din URL, de exemplu "3"
    const navigate = useNavigate();
    const [piesa, setPiesa] = useState(null);
    const [categorii, setCategorii] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editare, setEditare] = useState(false);

    // Se reîncarcă dacă se schimbă id-ul din adresă; cele două cereri pleacă în paralel
    useEffect(() => {
        let ignore = false;
        Promise.all([fetchPiesa(id), fetchCategorii()])
            .then(([datePiesa, dateCategorii]) => {
                if (!ignore) {
                    setPiesa(datePiesa);
                    setCategorii(dateCategorii);
                    setError(null); // o eroare de la un id anterior nu mai este valabilă
                }
            })
            .catch((err) => {
                if (!ignore) setError(err.message);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [id]);

    // „Modifică” din CRUD: PATCH, apoi se afișează piesa întoarsă de server
    async function handleSave(modificari) {
        const actualizata = await updatePiesa(piesa.id, modificari);
        setPiesa(actualizata);
        setEditare(false);
    }

    async function handleDelete() {
        if (!window.confirm(`Ștergi „${piesa.titlu}”?`)) return;
        try {
            await deletePiesa(piesa.id);
            navigate("/"); // înapoi la listă: pagina piesei tocmai a dispărut
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading) {
        return (
            <p className="info" data-testid="loading">
                Se încarcă...
            </p>
        );
    }

    if (error && !piesa) {
        return (
            <section className={`panel ${styles.detail}`}>
                <p className="error" data-testid="error">
                    Piesa nu a putut fi încărcată: {error}
                </p>
                <Link to="/" className={styles.back}>
                    ← Înapoi la listă
                </Link>
            </section>
        );
    }

    return (
        <section className={`panel ${styles.detail}`} data-testid="detail">
            <Link to="/" className={styles.back}>
                ← Înapoi la listă
            </Link>
            {editare ? (
                <>
                    <h2>Editează piesa</h2>
                    <PiesaForm
                        categorii={categorii}
                        initial={piesa}
                        onSubmit={handleSave}
                        submitLabel="Salvează"
                        resetDupaSalvare={false}
                        arataStatus
                    />
                    <button className={styles.cancel} onClick={() => setEditare(false)}>
                        Renunță
                    </button>
                </>
            ) : (
                <>
                    <div className={styles.head}>
                        <IconTip tip={piesa.eticheta} mare estompat={piesa.gata} />
                        <div>
                            <h2
                                className={piesa.gata ? `${styles.title} ${styles.done}` : styles.title}
                                data-testid="detail-title"
                            >
                                {piesa.titlu}
                            </h2>
                            <span className={piesa.gata ? "status status-off" : "status"}>
                                {piesa.gata ? "Indisponibil" : "În stoc"}
                            </span>
                        </div>
                    </div>
                    <dl className={styles.fields}>
                        <dt>Tip piesă</dt>
                        <dd>
                            <span className={`badge badge-${piesa.eticheta}`}>
                                {ETICHETE_CATEGORIE[piesa.eticheta] || piesa.eticheta}
                            </span>
                        </dd>
                        <dt>Categorie</dt>
                        <dd>{piesa.categorie_nume ?? "Fără categorie"}</dd>
                        <dt>Marcă</dt>
                        <dd>{piesa.marca || "—"}</dd>
                        <dt>Preț</dt>
                        <dd className={styles.pret}>{piesa.pret > 0 ? formatPret(piesa.pret) : "—"}</dd>
                        <dt>Adăugată la</dt>
                        <dd>{new Date(piesa.created_at).toLocaleString("ro-RO")}</dd>
                        <dt>Cod produs</dt>
                        <dd>#{piesa.id}</dd>
                    </dl>
                    {error && (
                        <p className={`error ${styles.actionError}`} data-testid="error">
                            {error}
                        </p>
                    )}
                    <div className={styles.actions}>
                        <button className="btn" onClick={() => setEditare(true)} data-testid="detail-edit">
                            Editează
                        </button>
                        <button className="btn-danger" onClick={handleDelete} data-testid="detail-delete">
                            Șterge
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}
