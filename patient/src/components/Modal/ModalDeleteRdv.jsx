import React from 'react';

import { TiWarningOutline } from 'react-icons/ti';
import { dropIn } from '../../utils/modals';
import Backdrop from '../Backdrop';

const ModalDeleteRdv = ({ handleClose, handleConfirm, loading }) => {
  return (
    <Backdrop onClick={handleClose}>
      <motion.div
        onClick={(e) => e.stopPropagation()}
        className="modal bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-lg text-center"
        variants={dropIn}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <div className="flex flex-col items-center">
          <TiWarningOutline className="text-red-500 text-4xl mb-2" />
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Supprimer le rendez-vous ?</h2>
          <p className="text-gray-600 mb-6">Cette action est irréversible.</p>
        </div>

        <div className="flex justify-end gap-4">
          <button className="outline-btn" onClick={handleClose}>Annuler</button>
          <button className="btn bg-red-600 hover:bg-red-700" onClick={handleConfirm} disabled={loading}>
            {loading ? "Suppression..." : "Confirmer"}
          </button>
        </div>
      </motion.div>
    </Backdrop>
  );
};

export default ModalDeleteRdv;
