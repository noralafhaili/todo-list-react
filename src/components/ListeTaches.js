import React, { Component } from "react";
class ListeTaches extends Component {
    constructor(props) {
        super(props);

        this.state = {
            afficherListe: true
        };
    }
    render() {
        return (
            <div>
                <h2>Liste des tâches</h2>
                <button className="toggle"
                    onClick={() => this.setState({
                        afficherListe: !this.state.afficherListe})}>
                    Afficher / Masquer</button>
                {this.state.afficherListe && (
                    <ul>
                        {this.props.taches.length === 0 ? (
                            <p className="empty">Aucune tâche</p>
                        ) : (
                            this.props.taches.map((tache, index) => (
                                <li key={index}>
                                    <span>{tache}</span>
                                    <div className="actions"></div>
                                    <button className="edit"
                                        onClick={() =>
                                            this.props.onModifier(index)
                                        }>
                                        Modifier
                                    </button>
                                    <button className="delete"
                                        onClick={() =>
                                            this.props.onSupprimer(index)
                                        }>
                                        Supprimer
                                    </button>
                                </li>
                            )) )}
                    </ul>)}
            </div>
        );}}
export default ListeTaches;