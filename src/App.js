import React, { useState } from "react";
import FormTache from "./components/FormTache";
import ListeTaches from "./components/ListeTaches";
import "./App.css";
function App() {
    const [taches, setTaches] = useState([]);
    const [tacheEnModification, setTacheEnModification] = useState(null);
    const handleAjouter = (nomTache) => {
        setTaches([...taches, nomTache]);
    };
    const handleSupprimer = (index) => {
        setTaches(taches.filter((tache, i) => i !== index));
        if (tacheEnModification?.index === index) {
            setTacheEnModification(null);
        }
    };
    const handleModifier = (index) => {
        setTacheEnModification({
            index: index,
            nom: taches[index]
        });
    };
    const handleMettreAJour = (nouveauNom) => {
        const nouvellesTaches = [...taches];
        nouvellesTaches[tacheEnModification.index] = nouveauNom;
        setTaches(nouvellesTaches);
        setTacheEnModification(null);
    };
    return (
    <div className="container">
        <h1>Application To-Do List</h1>

        <FormTache
            onAjouter={handleAjouter}
            tacheAModifier={tacheEnModification}
            onMettreAJour={handleMettreAJour}
        />

        <ListeTaches
            taches={taches}
            onSupprimer={handleSupprimer}
            onModifier={handleModifier}
        />
    </div>
);
}
export default App;