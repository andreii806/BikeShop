import { useState } from "react";
import { TIPURI, ETICHETE_CATEGORIE } from "../constants.js";
import styles from "./PiesaForm.module.css";

const TITLU_MAX = 100;
const MARCA_MAX = 50;
const PRET_MAX = 100000;

const GOL = {
    titlu: "",
    eticheta: "transmisie",
    marca: "",
    pret: "",
    categorie_id: null,
    gata: false,
};

// Formular controlat, folosit și la adăugare (pagina cu lista),
// și la editare (pagina de detaliu). Nu știe dacă adaugă sau modifică:
// validează, apoi trimite datele funcției onSubmit primite prin props.
export default function PiesaForm({
    categorii = [],
    initial = GOL,
    onSubmit,
    submitLabel = "Adaugă piesa",
    resetDupaSalvare = true,
    arataStatus = false,
}) {
    const [titlu, setTitlu] = useState(initial.titlu);
    const [eticheta, setEticheta] = useState(initial.eticheta);
    const [marca, setMarca] = useState(initial.marca ?? "");
    // câmpul de preț lucrează cu text; la trimitere se transformă în număr
    const [pret, setPret] = useState(initial.pret === "" ? "" : String(initial.pret));
    const [categorieId, setCategorieId] = useState(initial.categorie_id ?? null);
    const [gata, setGata] = useState(initial.gata);
    const [eroare, setEroare] = useState("");
    const [campGresit, setCampGresit] = useState("");
    const [trimite, setTrimite] = useState(false);

    // Întoarce câmpul greșit și mesajul, sau null dacă totul este valid
    function valideaza() {
        const t = titlu.trim();
        if (t === "") return { camp: "titlu", mesaj: "Denumirea piesei este obligatorie." };
        if (t.length > TITLU_MAX) {
            return { camp: "titlu", mesaj: `Denumirea are maximum ${TITLU_MAX} de caractere.` };
        }
        if (marca.trim().length > MARCA_MAX) {
            return { camp: "marca", mesaj: `Marca are maximum ${MARCA_MAX} de caractere.` };
        }
        const p = Number(pret);
        if (pret.trim() === "" || !Number.isFinite(p) || p <= 0) {
            return { camp: "pret", mesaj: "Prețul trebuie să fie un număr mai mare decât 0." };
        }
        if (p > PRET_MAX) {
            return { camp: "pret", mesaj: `Prețul poate fi cel mult ${PRET_MAX.toLocaleString("ro-RO")} lei.` };
        }
        return null;
    }

    async function handleSubmit(e) {
        e.preventDefault(); // oprește reîncărcarea paginii
        const problema = valideaza();
        if (problema) {
            setEroare(problema.mesaj);
            setCampGresit(problema.camp);
            return;
        }
        setEroare("");
        setCampGresit("");
        setTrimite(true);
        try {
            await onSubmit({
                titlu: titlu.trim(),
                eticheta,
                marca: marca.trim(),
                pret: Number(pret),
                categorie_id: categorieId,
                gata,
            });
            // Câmpurile se golesc doar dacă salvarea a reușit (și doar la adăugare)
            if (resetDupaSalvare) {
                setTitlu(GOL.titlu);
                setEticheta(GOL.eticheta);
                setMarca(GOL.marca);
                setPret(GOL.pret);
                setCategorieId(GOL.categorie_id);
                setGata(GOL.gata);
            }
        } catch (err) {
            setEroare(`Nu am putut salva piesa: ${err.message}`);
        } finally {
            setTrimite(false);
        }
    }

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate data-testid="form">
            <label>
                Denumire piesă
                <input
                    type="text"
                    value={titlu}
                    onChange={(e) => setTitlu(e.target.value)}
                    placeholder="Ex: Anvelopă downhill 27.5"
                    maxLength={TITLU_MAX}
                    aria-invalid={campGresit === "titlu"}
                    data-testid="form-title"
                />
            </label>
            <label>
                Tip piesă
                <select
                    value={eticheta}
                    onChange={(e) => setEticheta(e.target.value)}
                    data-testid="form-eticheta"
                >
                    {TIPURI.map((tip) => (
                        <option key={tip} value={tip}>
                            {ETICHETE_CATEGORIE[tip]}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Categorie
                {/* valorile din select sunt text; se convertesc înapoi în număr sau null */}
                <select
                    value={categorieId ?? ""}
                    onChange={(e) =>
                        setCategorieId(e.target.value === "" ? null : Number(e.target.value))
                    }
                    data-testid="form-categorie_id"
                >
                    <option value="">Fără categorie</option>
                    {categorii.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.nume}
                        </option>
                    ))}
                </select>
            </label>
            <label>
                Marcă (opțional)
                <input
                    type="text"
                    value={marca}
                    onChange={(e) => setMarca(e.target.value)}
                    placeholder="Ex: Shimano"
                    maxLength={MARCA_MAX}
                    aria-invalid={campGresit === "marca"}
                    data-testid="form-marca"
                />
            </label>
            <label>
                Preț (lei)
                <input
                    type="number"
                    inputMode="decimal"
                    min="1"
                    step="any"
                    value={pret}
                    onChange={(e) => setPret(e.target.value)}
                    placeholder="Ex: 249"
                    aria-invalid={campGresit === "pret"}
                    data-testid="form-pret"
                />
            </label>
            {arataStatus && (
                <label className={styles.checkbox}>
                    <input
                        type="checkbox"
                        checked={gata}
                        onChange={(e) => setGata(e.target.checked)}
                        data-testid="form-gata"
                    />
                    Indisponibilă (nu mai e în stoc)
                </label>
            )}
            {eroare && (
                <p className="error" data-testid="form-error">
                    {eroare}
                </p>
            )}
            <button type="submit" className="btn" disabled={trimite} data-testid="form-submit">
                {trimite ? "Se salvează..." : submitLabel}
            </button>
        </form>
    );
}
