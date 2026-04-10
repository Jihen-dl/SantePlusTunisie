import FullCalendar from "@fullcalendar/react";
import interactionPlugin from "@fullcalendar/interaction";
import dayGridPlugin from "@fullcalendar/daygrid";
import "./calendar-styles.css"; // Nous allons créer ce fichier pour un style personnalisé

function Calendar() {
  const options = {
    plugins: [interactionPlugin, dayGridPlugin],
    initialView: "dayGridMonth", // Vue du mois uniquement
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "" // Autres options de vue supprimées
    },
    initialDate: new Date(), // Date actuelle
    navLinks: false, // Désactiver les liens de navigation car seule la vue du mois est disponible
    editable: false, // Non modifiable pour les patients
    dayMaxEvents: true,
    eventColor: "#4f46e5", // Couleur par défaut de l'événement
    eventTextColor: "#ffffff",
    height: "auto",
    events: [
      // Jours fériés et jours fermés
      {
        title: "Jour férié - FERMÉ",
        start: "2025-01-01",
        end: "2025-01-02",
        color: "#ef4444", // Rouge
      },
      {
        title: "Formation du personnel - FERMÉ",
        start: "2025-01-15",
        end: "2025-01-17",
        color: "#ef4444", // Rouge
      },
      {
        title: "Vacances de Pâques - FERMÉ",
        start: "2025-04-18",
        end: "2025-04-22",
        color: "#ef4444", // Rouge
      },
      // Événements spéciaux
      {
        title: "Semaine de la sensibilisation au SIDA",
        start: "2025-05-10",
        end: "2025-05-17",
        color: "#3b82f6", // Bleu
      },
      {
        title: "Campagne de vaccination contre la grippe",
        start: "2025-10-01",
        end: "2025-10-31",
        color: "#10b981", // Vert
      },
      {
        title: "Mois de la sensibilisation au diabète",
        start: "2025-11-01",
        end: "2025-11-30",
        color: "#8b5cf6", // Violet
      },
      {
        title: "Période des fêtes - Horaires modifiés",
        start: "2025-12-24",
        end: "2025-12-31",
        color: "#f59e0b", // Orange
      },
    ],
    // Rappels de style supplémentaires
    eventDidMount: function(info) {
      // Ajouter un effet de survol
      info.el.addEventListener('mouseenter', function() {
        info.el.style.transform = 'scale(1.02)';
        info.el.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        info.el.style.zIndex = '10';
      });
      info.el.addEventListener('mouseleave', function() {
        info.el.style.transform = 'scale(1)';
        info.el.style.boxShadow = '0 2px 6px rgba(0,0,0,0.08)';
        info.el.style.zIndex = '1';
      });
    },
    dayCellDidMount: function(info) {
      // Marquer les samedis comme fermés
      const dayOfWeek = info.date.getDay();
      if (dayOfWeek === 6) { // 6 correspond au samedi
        info.el.style.backgroundColor = '#fee2e2'; // Fond rouge clair
        info.el.style.color = '#991b1b'; // Texte rouge foncé
        
        // Ajouter une étiquette "FERMÉ"
        const closedLabel = document.createElement('div');
        closedLabel.innerHTML = "FERMÉ";
        closedLabel.style.fontWeight = "bold";
        closedLabel.style.fontSize = "0.8rem";
        closedLabel.style.color = "#991b1b";
        closedLabel.style.textAlign = "center";
        info.el.appendChild(closedLabel);
      }
      
      // Ajouter un effet de survol subtil pour les cellules de jour
      info.el.addEventListener('mouseenter', function() {
        if (dayOfWeek !== 6) { // Ne pas changer l'effet de survol pour les samedis
          info.el.style.backgroundColor = '#f9fafb';
        }
      });
      info.el.addEventListener('mouseleave', function() {
        if (dayOfWeek !== 6) { // Réinitialiser le fond pour les jours autres que le samedi
          info.el.style.backgroundColor = '';
        } else { // Réinitialiser à la couleur fermée pour les samedis
          info.el.style.backgroundColor = '#fee2e2';
        }
      });
    },
    // Gérer le clic sur une date pour afficher les informations
    dateClick: function(info) {
      const clickedDate = new Date(info.dateStr);
      const dayOfWeek = clickedDate.getDay();
      
      // Vérifier si c'est un samedi
      if (dayOfWeek === 6) {
        alert("Le centre médical est FERMÉ le samedi.");
        return;
      }
      
      // Afficher les heures du centre pour la date cliquée
      alert(`Heures d'ouverture du centre médical :\nLundi-Vendredi : 9h00 - 17h00\nSamedi : FERMÉ\nDimanche : 10h00 - 14h00`);
    }
  };

  return (
    <div className="calendar-container bg-white p-5 rounded-md shadow-md">
      <div className="calendar-header">
        <h2>Calendrier du Centre Médical</h2>
        <p className="calendar-subtitle">Heures d'ouverture : Lundi-Vendredi 9h00 - 17h00, Dimanche 10h00 - 14h00, Fermé le Samedi</p>
      </div>
      
      <div className="legend" style={{ marginBottom: '15px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', marginRight: '10px' }}>
          <div style={{ width: '12px', height: '12px', backgroundColor: '#ef4444', borderRadius: '50%', marginRight: '5px' }}></div>
          <span>Jour férié/Fermé</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginRight: '10px' }}>
          <div style={{ width: '12px', height: '12px', backgroundColor: '#3b82f6', borderRadius: '50%', marginRight: '5px' }}></div>
          <span>Sensibilisation au SIDA</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginRight: '10px' }}>
          <div style={{ width: '12px', height: '12px', backgroundColor: '#10b981', borderRadius: '50%', marginRight: '5px' }}></div>
          <span>Vaccination contre la grippe</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{ width: '12px', height: '12px', backgroundColor: '#fee2e2', borderRadius: '50%', marginRight: '5px' }}></div>
          <span>Samedi (Fermé)</span>
        </div>
      </div>
      
      <div className="full-calendar">
        <FullCalendar {...options} />
      </div>
      
      <div className="calendar-footer" style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f3f4f6', borderRadius: '4px' }}>
        <p><strong>Note :</strong> Cliquez sur n'importe quelle date pour voir les horaires du centre. Le centre médical est fermé tous les samedis et jours fériés désignés.</p>
      </div>
    </div>
  );
}

export default Calendar;
