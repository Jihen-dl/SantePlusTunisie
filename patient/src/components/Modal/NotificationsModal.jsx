import { motion } from "framer-motion";
import Backdrop from "../Backdrop/index";
import { GrNotification } from "react-icons/gr";
import { BsEye } from "react-icons/bs";
import { useFetchData } from "../../hooks/useFetchData";
import apiService from "../../api/ApiService";

const dropIn = {
  hidden: { y: "-100vh", opacity: 0 },
  visible: { y: "0", opacity: 1, transition: { duration: 0.1, type: "spring", damping: 25, stiffness: 500 } },
  exit: { y: "100vh", opacity: 0 },
};

function NotificationsModal({ handleClose, setSuccess }) {





  const handleNotificationClick = async() => {
    try {
      const response = await apiService.post("notification/seen",  {}, true);
        if (response.success) {

           setSuccess(Date.now());
              handleClose();
        }
      } catch (error) {
   
      console.error("Error updating profile:", error);
    }
   
 
  };

  const {data} = useFetchData("/notification", [], true);

  return (
    <Backdrop onClick={handleClose} isNotification={true}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="modal !py-1 g0 notifications-modal"
        variants={dropIn}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div className="flex gap-5 items-center justify-between w-full notif-panel">
          <div className="bold-1 text-lg font-bold">Notifications</div>
          <div className="flex gap-5 items-center font-bold">
            <div className="flex gap-5 text-xs  items-center cursor-pointer" onClick={handleNotificationClick}>marquer comme lu  <BsEye /></div>
          </div>
        </div>
        {<div className="notification-body df-c g0 text-xl">
          {data&&data.data.map((notif) => (
            <div key={notif._id} className={`notification ${notif.isSeen === false ? 'seenn' : ''} w-full flex gap-5 items-center ai-fs`}>
              <div
                className="rounded-icon"
              >
                <GrNotification />
              </div>
              <div className="df-c w-full g0">
                <div className="text">{notif.message}</div>
                <div className="text mt-4 w-fit mr-auto">{notif.createdAt}</div>
              </div>
            </div>
          ))}
        </div>}
      </motion.div>
    </Backdrop>
  );
}

export default NotificationsModal;