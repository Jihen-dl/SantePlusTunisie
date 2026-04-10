import { Dot } from "lucide-react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import "./center.css";

function Center({ data }) {
  if (!data) {
    return (
      <div className="center-error">
        Aucune donnée disponible pour ce centre
      </div>
    );
  }

  const {
    _id,
    name = "Centre médical",
    openTime = "08:00",
    closingTime = "18:00",
    img = "",
    address = "",
    email = "",
    governorate = "Gouvernorat non spécifié",
    phone = "",
  } = data;

  const parseTimeToMinutes = (timeStr) => {
    try {
      const [hours, minutes] = timeStr.split(":").map(Number);
      return hours * 60 + (minutes || 0);
    } catch {
      return 8 * 60;
    }
  };

  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const openMinutes = parseTimeToMinutes(openTime);
  const closeMinutes = parseTimeToMinutes(closingTime);

  const isOvernight = closeMinutes <= openMinutes;
  const isOpen = isOvernight
    ? nowMinutes >= openMinutes || nowMinutes < closeMinutes
    : nowMinutes >= openMinutes && nowMinutes < closeMinutes;

  const imageUrl = img
    ? `${import.meta.env.VITE_UPLOADS_DIR || ""}${img}`
    : "/placeholder-center.jpg";

  return (
    <div className="center flex flex-col gap-5 p-4 bg-white rounded-lg shadow-md">
      <div className="flex gap-5">
        <div className="center__img w-16 h-16 rounded-md overflow-hidden bg-gray-100">
          <img
            className="w-full h-full object-cover"
            src={imageUrl}
            alt={`Logo ${name}`}
            onError={(e) => {
              e.target.src = "/placeholder-center.jpg";
            }}
          />
        </div>

        <div className="center__info flex flex-1 flex-col justify-around">
          <h2 className="center__name font-bold text-xl text-gray-800">
            {name}
          </h2>
          <p className="center__desc flex items-center gap-3 text-sm">
            <span
              className={`font-bold flex items-center ${
                isOpen ? "text-green-600" : "text-red-600"
              }`}
            >
              <Dot size={24} />
              {isOpen ? "Ouvert" : "Fermé"}
            </span>
            {isOpen
              ? `- Ferme à ${closingTime}`
              : `- Ouvre à ${openTime}`}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-1 text-sm text-gray-600">
        {address && (
          <p>
            <i className="fas fa-map-marker-alt mr-2"></i>
            {address}
          </p>
        )}
        {email && (
          <p>
            <i className="fas fa-envelope mr-2"></i>
            {email}
          </p>
        )}
      </div>

      <div className="flex justify-between text-sm text-gray-600 mt-2">
        <div className="flex items-center gap-2">
          <i className="fas fa-map-marked-alt"></i>
          <span>{governorate}</span>
        </div>
        {phone && (
          <div className="flex items-center gap-2">
            <i className="fas fa-phone-alt"></i>
            <span>{phone}</span>
          </div>
        )}
      </div>

      {_id && (
        <Link
          to={`/centers/${_id}`}
          className="btn ml-auto mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Voir les médecins <i className="fas fa-arrow-right ml-2"></i>
        </Link>
      )}
    </div>
  );
}

Center.propTypes = {
  data: PropTypes.shape({
    _id: PropTypes.string,
    name: PropTypes.string,
    openTime: PropTypes.string,
    closingTime: PropTypes.string,
    img: PropTypes.string,
    address: PropTypes.string,
    email: PropTypes.string,
    governorate: PropTypes.string,
    phone: PropTypes.string,
  }).isRequired,
};

Center.defaultProps = {
  data: {
    name: "Centre médical",
    openTime: "08:00",
    closingTime: "18:00",
    governorate: "Gouvernorat non spécifié",
  },
};

export default Center;
