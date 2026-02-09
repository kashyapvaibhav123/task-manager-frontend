'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface DeleteModalProps {
  isOpen: boolean
  title: string
  onConfirm: () => void
  onCancel: () => void
  isLoading: boolean
}

export default function DeleteModal({ isOpen, title, onConfirm, onCancel, isLoading }: DeleteModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 z-50 w-96"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-2">Delete Task?</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <strong>{title}</strong>? This action cannot be undone.
            </p>

            <div className="flex gap-4">
              <motion.button
                onClick={onConfirm}
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-danger flex-1 disabled:opacity-50"
              >
                {isLoading ? 'Deleting...' : 'Delete'}
              </motion.button>

              <motion.button
                onClick={onCancel}
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-secondary flex-1"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}