import React from 'react';
 // Supprimer cette ligne si non utilisée


const Modal = ({ children, handleClose, handleConfirm, text, loading }) => {
  return (
    <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50">
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        className="bg-white p-6 rounded-lg shadow-lg w-96"
      >
        <h3 className="text-lg font-semibold mb-4">{text}</h3>
        <div className="space-y-4">
          {children}
        </div>
        <div className="flex justify-between mt-6">
          <button
            onClick={handleClose}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Annuler
          </button>
          <button
            onClick={handleConfirm}
            className={`bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 ${loading ? 'opacity-50' : ''}`}
            disabled={loading}
          >
            {loading ? 'Chargement...' : 'Confirmer'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Modal;
