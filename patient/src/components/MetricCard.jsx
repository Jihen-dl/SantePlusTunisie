import React from "react";

const MetricCard = ({ icon, title, color, data }) => {
  return (
    <div className={`bg-${color}-100 text-${color}-800 p-4 rounded-xl shadow-md`}>
      <div className="flex items-center space-x-4">
        <div className="text-3xl">{icon}</div>
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          {Array.isArray(data) ? (
            <ul className="text-sm mt-1">
              {data.map((item, index) => (
                <li key={index}>
                  {item.date} : {item.value}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm mt-1">{data}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
