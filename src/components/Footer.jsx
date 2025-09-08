import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-3 text-center border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <p className="text-xs font-medium">
          Powered By{' '}
          <a
            href="https://www.botivate.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition-colors duration-200 font-semibold hover:underline"
          >
            Botivate
          </a>
        </p>
        <p className="text-xs text-gray-400 mt-1">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
