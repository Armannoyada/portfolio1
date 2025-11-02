import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, X } from 'lucide-react';

export function ResumeViewer() {
  const [isOpen, setIsOpen] = useState(false);

  const resumePath = '/Arman_Noyada_Resume.pdf';

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'Arman_Noyada_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {/* Resume Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className="
          inline-flex items-center gap-2 px-5 py-3 rounded-xl
          bg-primary hover:bg-primary-hover
          text-white font-medium
          shadow-lg shadow-primary/20
          transition-all duration-200
        "
      >
        <FileText size={20} />
        <span>View Resume</span>
      </motion.button>

      {/* Resume Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 md:inset-10 z-50 flex items-center justify-center"
            >
              <div className="
                w-full h-full max-w-5xl
                bg-white dark:bg-gray-900
                rounded-2xl shadow-2xl
                flex flex-col
                overflow-hidden
              ">
                {/* Header */}
                <div className="
                  flex items-center justify-between
                  px-6 py-4 border-b
                  bg-white/50 dark:bg-gray-800/50
                  backdrop-blur-md
                  border-gray-200 dark:border-gray-700
                ">
                  <h2 className="text-xl font-heading font-bold text-gray-900 dark:text-white">
                    Arman Noyada - Resume
                  </h2>
                  
                  <div className="flex items-center gap-2">
                    {/* Download Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDownload}
                      className="
                        inline-flex items-center gap-2 px-4 py-2 rounded-lg
                        bg-primary hover:bg-primary-hover
                        text-white text-sm font-medium
                        transition-colors duration-200
                      "
                    >
                      <Download size={16} />
                      <span>Download</span>
                    </motion.button>

                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsOpen(false)}
                      className="
                        p-2 rounded-lg
                        bg-gray-100 dark:bg-gray-800
                        hover:bg-gray-200 dark:hover:bg-gray-700
                        text-gray-700 dark:text-gray-300
                        transition-colors duration-200
                      "
                    >
                      <X size={20} />
                    </motion.button>
                  </div>
                </div>

                {/* PDF Viewer */}
                <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-800">
                  <iframe
                    src={resumePath}
                    className="w-full h-full"
                    title="Resume PDF"
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
