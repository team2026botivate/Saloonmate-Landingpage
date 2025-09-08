import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="https://wa.me/919993023243"
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <button className="bg-blue-500 hover:bg-blue-500 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 flex items-center space-x-2 group">
          <MessageCircle className="h-6 w-6" />
          <span className="hidden group-hover:block font-medium pr-2 transition-all duration-300">
            WhatsApp
          </span>
        </button>
      </a>
    </div>
  );
};

export default WhatsAppButton;