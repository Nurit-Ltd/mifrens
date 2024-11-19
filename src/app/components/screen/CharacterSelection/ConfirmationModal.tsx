import React from "react";

interface ModalProps {
  isOpen: boolean;
  characterName: string;
  onConfirm: () => void;
  onClose: () => void;
}

const ConfirmationModal: React.FC<ModalProps> = ({
  isOpen,
  characterName,
  onConfirm,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
      <div className="w-[400px] bg-white rounded-lg shadow-lg p-6 relative">
        {/* Close Button */}
        <button
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          &times;
        </button>
        {/* Modal Title */}
        <h3 className="text-lg font-semibold text-gray-800">Are you sure?</h3>
        {/* Modal Message */}
        <p className="text-gray-600 mt-2">
          Are you sure you want to proceed with{" "}
          <span className="font-semibold">{characterName}</span>? You can’t
          change this character once you proceed.
        </p>
        {/* Buttons */}
        <div className="mt-4 flex justify-end space-x-3">
          <button
            className="px-4 py-2 text-gray-800 bg-gray-200 rounded hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 text-white bg-blue-600 rounded hover:bg-blue-700"
            onClick={onConfirm}
          >
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
