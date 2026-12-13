import React, { useState, useEffect } from "react";
function FormTache({ onAjouter, tacheAModifier, onMettreAJour }) {
    const [nomTache, setNomTache] = useState("");
    useEffect(() => {
        if (tacheAModifier !== null) {
            setNomTache(tacheAModifier.nom);
        }
    }, [tacheAModifier]);
    const ajouter = () => {
        if (nomTache.trim() === "") {
            alert("Veuillez saisir une tâche");
            return;
        }
        if (tacheAModifier !== null) {
            onMettreAJour(nomTache);
        } else {
            onAjouter(nomTache);
        }
        setNomTache("");
    };
    return (
        <div>
    <h2>Ajouter une tâche</h2>

    <div className="form">
        <input
            type="text"
            placeholder="Saisir une tâche"
            value={nomTache}
            onChange={(e) => setNomTache(e.target.value)}
        />

        <button onClick={ajouter}>
            {tacheAModifier !== null ? "Mettre à jour" : "Ajouter"}
        </button>
    </div>
</div>
    );
}
export default FormTache;