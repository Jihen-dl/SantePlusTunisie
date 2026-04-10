import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import interactionPlugin from "@fullcalendar/interaction";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import { motion, AnimatePresence } from "framer-motion";
import "./calendar-styles.css";
import { useFetchData } from "../../hooks/useFetchData";
import { convertAppointmentsToEvents } from "../../utils/functions";
import {
  alertVariants,
  modalVariants,
  overlayVariants,
} from "../../utils/variantsData";
import apiService from "../../api/ApiService";

function CalendrierRendezVousMedecin({ doctor, center }) {
  const [showModal, setShowModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertType, setAlertType] = useState("info");
  const [selectedInfo, setSelectedInfo] = useState(null);
  const [appointmentForm, setAppointmentForm] = useState({
    reason: "",
  });
  const { data, loading, error } = useFetchData(
    `/appointment/calendar?doctor=${doctor._id}&center=${center._id}`,
    [showModal],
    true
  );






  const currentDate = new Date();

  const businessHours = {
    daysOfWeek: [0, 1, 2, 3, 4, 5],
    startTime: center.openTime,
    endTime: center.closingTime,
  };

  console.log("Business Hours:", businessHours);

  const showAlertModal = (message, type = "info") => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const handleDateClick = (info) => {
    if (info.view.type === "dayGridMonth") {
      return;
    }



    const clickedDate = new Date(info.date);
    const day = clickedDate.getDay();
    const hour = clickedDate.getHours();

    const now = new Date();
    if (clickedDate < now) {
      showAlertModal("Cannot schedule appointments in the past", "error");

      info.view.calendar.unselect();
      return;
    }

    const minutes = clickedDate.getMinutes();
    clickedDate.setMinutes(minutes < 30 ? 0 : 30);

    const endTime = new Date(clickedDate);
    endTime.setMinutes(endTime.getMinutes() + 30);

    setSelectedInfo({
      start: clickedDate,
      end: endTime,
      isNew: true,
    });

    setAppointmentForm({
      reason: "",
    });

    setShowModal(true);
  };

  const handleEventClick = (info) => {
    const event = info.event;

    setSelectedInfo({
      id: event.id,
      start: event.start,
      end: event.end,
      isNew: false,
      patientName: event.title,
      reason: event.extendedProps.reason,
      status: event.extendedProps.status,
      isOwnAppointment: event.extendedProps.isOwnAppointment,
    });

    setAppointmentForm({
      reason: event.extendedProps.reason,
    });

    setShowModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAppointmentForm({
      ...appointmentForm,
      [name]: value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

    const appointmentData = {
      doctor: doctor._id,
      center: center._id,
      reason: appointmentForm.reason,
      appointmentDate: selectedInfo.start.toISOString(),
    };

    await apiService.post("appointment", appointmentData);

    showAlertModal("Votre demande de rendez-vous a été soumise !", "success");
    setShowModal(false);
  };

  const handleCancelAppointment = async(id) => {
    try {
      await apiService.put("appointment/cancel", id, { status: "annulé" }, true);
      showAlertModal("Votre rendez-vous a été annulé.", "succès");
      setShowModal(false);
      
    } catch (error) {
      console.log(error);
    }

  };

  // Helper function to check if business hours span midnight
  function isOvernightHours(startTime, endTime) {
    const start = parseInt(startTime.split(':')[0]);
    const end = parseInt(endTime.split(':')[0]);
    return start >= end; // e.g., 20:00 >= 05:00 means overnight
  }

  // Helper function to get appropriate slot times
  function getSlotTimes(businessHours) {
    const { startTime, endTime } = businessHours;
    
    if (isOvernightHours(startTime, endTime)) {
      // For overnight hours, show full 24-hour view
      return {
        slotMinTime: "00:00",
        slotMaxTime: "24:00"
      };
    } else {
      // For regular hours, use business hours with some padding
      const startHour = parseInt(startTime.split(':')[0]);
      const endHour = parseInt(endTime.split(':')[0]);
      
      // Add 1 hour padding before and after
      const minTime = Math.max(0, startHour - 1);
      const maxTime = Math.min(24, endHour + 1);
      
      return {
        slotMinTime: String(minTime).padStart(2, '0') + ":00",
        slotMaxTime: String(maxTime).padStart(2, '0') + ":00"
      };
    }
  }

  // Enhanced selectAllow function to handle overnight hours
  function createSelectAllowFunction(businessHours) {
    return function(selectInfo) {
      const start = new Date(selectInfo.start);
      const day = start.getDay();
      const hour = start.getHours();
      const minute = start.getMinutes();
      const now = new Date();
      
      // Don't allow selection in the past
      if (start < now) {
        return false;
      }
      
      // Check if day is in business days
      if (!businessHours.daysOfWeek.includes(day)) {
        return false;
      }
      
      // Parse business hours
      const [startHour, startMin] = businessHours.startTime.split(':').map(Number);
      const [endHour, endMin] = businessHours.endTime.split(':').map(Number);
      
      const currentMinutes = hour * 60 + minute;
      const startMinutes = startHour * 60 + startMin;
      const endMinutes = endHour * 60 + endMin;
      
      if (isOvernightHours(businessHours.startTime, businessHours.endTime)) {
        // For overnight hours: valid if after start time OR before end time
        return currentMinutes >= startMinutes || currentMinutes <= endMinutes;
      } else {
        // For regular hours: valid if between start and end time
        return currentMinutes >= startMinutes && currentMinutes <= endMinutes;
      }
    };
  }

  // Get the appropriate slot times based on business hours
  const { slotMinTime, slotMaxTime } = getSlotTimes(businessHours);

  console.log("Business Hours:", businessHours);
  console.log("Calculated slot times:", { slotMinTime, slotMaxTime });

  const options = {
    plugins: [interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin],
    initialView: "timeGridWeek",
    headerToolbar: {
      left: "prev,next today",
      center: "title",
      right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
    },
    initialDate: currentDate,
    slotMinTime: slotMinTime,
    slotMaxTime: slotMaxTime,
    slotDuration: "00:15:00",
    slotLabelInterval: "00:30",
    allDaySlot: false,
    weekends: true,
    businessHours: businessHours,
    height: "auto",
    navLinks: true,
    editable: false,
    selectable: true,
    selectMirror: false,
    selectAllow: createSelectAllowFunction(businessHours),
    dayMaxEvents: true,
    nowIndicator: true,
    events: loading
      ? []
      : convertAppointmentsToEvents(data?.appointments || []),
    dateClick: handleDateClick,
    eventClick: handleEventClick,

    eventClassNames: function (info) {
      return [
        "appointment-event",
        `status-${info.event.extendedProps.status}`,
        info.event.extendedProps.isOwnAppointment ? "own-appointment" : "",
      ];
    },
    eventContent: function (info) {
      return {
        html: `
          <div class="event-content">
            <div class="event-title">${info.event.title}</div>
            <div class="event-time">${info.timeText}</div>
            <div class="event-status">${info.event.extendedProps.status}</div>
            ${
              info.event.extendedProps.isOwnAppointment
                ? '<div class="own-appointment-indicator">Your appointment</div>'
                : ""
            }
          </div>
        `,
      };
    },
  };

  if (loading) {
    return <div className="loading-container">Chargement des rendez-vous...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        Erreur lors du chargement des rendez-vous: {error.message}
      </div>
    );
  }

  return (
    <div className="doctor-calendar-container">
      <div className="calendar-header">
        <h2>Dr. {doctor.firstName} {doctor.lastName}'s Calendrier de rendez-vous</h2>
        <p className="calendar-subtitle">
          Horaires d'ouverture : du dimanche au vendredi, {center.openTime} - {center.closingTime}
        </p>
        <p className="patient-instructions">
          Cliquez sur un créneau horaire disponible pour demander un rendez-vous
        </p>
      </div>

      <div className="doctor-calendar">
        <FullCalendar {...options} />
      </div>

      {}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            className={`alert-modal alert-${alertType}`}
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={alertVariants}
          >
            <div className="alert-content">
              <p>{alertMessage}</p>
              <button
                className="close-button"
                onClick={() => setShowAlert(false)}
              >
                ×
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
          >
            <motion.div
              className="modal-content"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className="modal-header">
                <h3>
                  {selectedInfo.isNew
                    ? "Demander un rendez-vous"
                    : selectedInfo.isOwnAppointment
                    ? "Votre rendez-vous"
                    : "Détails du rendez-vous"}
                </h3>
                <button
                  className="close-button"
                  onClick={() => setShowModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="appointment-time">
                <strong>Temps:</strong>{" "}
                {selectedInfo.start.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}{" "}
                -
                {selectedInfo.end.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
                , {selectedInfo.start.toLocaleDateString()}
              </div>

              {selectedInfo.isNew ? (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Raison de la visite :</label>
                    <select
                      name="reason"
                      value={appointmentForm.reason}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Sélectionnez la raison</option>
                      <option value="Annual checkup">Annual checkup</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Flu symptoms">Flu symptoms</option>
                      <option value="Blood pressure check">
                        Blood pressure check
                      </option>
                      <option value="Vaccination">Vaccination</option>
                      <option value="Prescription renewal">
                        Prescription renewal
                      </option>
                      <option value="Consultation">Consultation</option>
                      <option value="Lab results review">
                        Lab results review
                      </option>
                      <option value="leg break">Leg break</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-actions">
                    <motion.button
                      type="submit"
                      className="save-button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Demander un rendez-vous
                    </motion.button>
                  </div>
                </form>
              ) : (
                <div className="appointment-details">
                  <div className="detail-item">
                    <strong>Patient:</strong> {selectedInfo.patientName}
                  </div>
                  <div className="detail-item">
                    <strong>Raison:</strong> {selectedInfo.reason}
                  </div>
                  <div className="detail-item">
                    <strong>Statut:</strong>{" "}
                    <span className={`status-badge ${selectedInfo.status}`}>
                      {selectedInfo.status}
                    </span>
                  </div>

                  {}
                  {selectedInfo.isOwnAppointment &&
                    (selectedInfo.status === "requested" ||
                      selectedInfo.status === "pending" ||
                      selectedInfo.status === "confirmed") && (
                      <div className="form-actions">
                        <motion.button
                          onClick={() =>
                            handleCancelAppointment(selectedInfo.id)
                          }
                          className="cancel-button"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Annuler le rendez-vous
                        </motion.button>
                      </div>
                    )}

                  {!selectedInfo.isOwnAppointment && (
                    <div className="modal-note">
                      <p>Remarque : il s’agit du rendez-vous d’un autre patient.</p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {}
      <AnimatePresence>
        {false && (
          <motion.div
            className="modal-overlay"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={overlayVariants}
          >
            <motion.div
              className="modal-content confirmation-modal"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className="modal-header">
                <h3>Confirmation</h3>
                <button className="close-button" onClick={() => {}}>
                  ×
                </button>
              </div>

              <div className="modal-body">
                <p>Êtes-vous sûr de vouloir procéder à cette action?</p>
              </div>

              <div className="modal-footer">
                <motion.button
                  className="secondary-button"
                  onClick={() => {}}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Annuler
                </motion.button>
                <motion.button
                  className="primary-button"
                  onClick={() => {}}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Confirmer
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


export default CalendrierRendezVousMedecin;
