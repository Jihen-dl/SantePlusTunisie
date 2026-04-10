import { NavLink } from "react-router-dom";
import "./sidebar.css";

// Import corrigé des icônes
import appointmentIcon from '../../assets/appointment.svg.svg';
import centersIcon from '../../assets/hospital-building.png';
import doctorsIcon from '../../assets/doctor.png';
import examsIcon from '../../assets/medical-report.png';
import radiologyIcon from '../../assets/surgery-room.png';
import logoutIcon from '../../assets/logout.svg.svg';
import profileIcon from '../../assets/online-doctor.png';
import settingsIcon from '../../assets/settings.png';
import { useAuthContext } from "../../hooks/useAuthContext";

function Sidebar() {
  const { auth, dispatch } = useAuthContext(); // Utilisation corrigée
  const patientData = auth?.user;

  const handleLogout = () => {
    console.log("clicked")
    dispatch({ type: "LOGOUT" });
    localStorage.removeItem("auth");
    window.location.reload();
  };

  return (
    <div className="sidebar-container w-[600px] bg-white h-screen shadow-md p-2">
      <div className="profile-section">
        <div className="profile-info">
          <h3>{patientData?.name || "SantéPlus Tunisia"}</h3>
        </div>
      </div>

      <br/>


      <div className="nav-button">
        <NavButton icon={profileIcon} to="/Profile">
          Mon Profil
        </NavButton>

        <NavButton icon={appointmentIcon} to="/AppointmentsPage">
          Rendez-vous
        </NavButton>

        <NavButton icon={doctorsIcon} to="/doctors">
          Médecins
        </NavButton>

        <NavButton icon={examsIcon} to="/exams">
          Mes Examens
        </NavButton>

        <NavButton icon={settingsIcon} to="/settings">
          Paramètres
        </NavButton>

        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>
        <br/>

        <button className="logout-button" onClick={handleLogout}>
          <img src={logoutIcon} alt="Déconnexion" />
          <span>Déconnexion</span>
        </button>
      </div>
    </div>
  );
}

function NavButton({ icon, to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `nav-item ${isActive ? 'active' : ''}`
      }
    >
      <img src={icon} alt="" className="nav-icon" />
      <span>{children}</span>
    </NavLink>
  );
}

export default Sidebar;