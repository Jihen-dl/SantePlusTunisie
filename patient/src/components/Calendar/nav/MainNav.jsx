import React from "react";
import { Bell } from "lucide-react";
import { useAuthContext } from "../../../hooks/useAuthContext";
import ModalContainer from "../../Modal/ModalContainer";
import NotificationsModal from "../../Modal/NotificationsModal";
import useModal from "../../../hooks/useModal";
import { useFetchData } from "../../../hooks/useFetchData";

const Navbar = () => {
  const { auth } = useAuthContext();
  const { modalOpen, open, close } = useModal();
  const [success, setSuccess] = React.useState(false);
  const { data } = useFetchData("/notification", [success], true);

  const unseenCount = data?.data?.filter((el) => !el.isSeen).length || 0;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white shadow-sm z-10 flex items-center px-6 pl-[250px]">
        <div className="flex-1" /> {/* pousse les éléments suivants vers la droite */}

        {/* Notifications et Profil */}
        <div className="flex items-center gap-8 relative">
          {/* Icône de notification */}
          <div className="relative cursor-pointer" onClick={open}>
            <Bell className="w-6 h-6 text-gray-700" />
            {unseenCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                {unseenCount}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* Modal de notifications */}
      <ModalContainer>
        {modalOpen && (
          <NotificationsModal
            modalOpen={modalOpen}
            handleClose={close}
            setSuccess={setSuccess}
          />
        )}
      </ModalContainer>
    </>
  );
};

export default Navbar;
