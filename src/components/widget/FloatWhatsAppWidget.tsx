"use client";

import React from "react";
import { FaWhatsapp, FaEnvelope, FaCalendarAlt, FaClock } from "react-icons/fa";

export default function FloatWhatsAppWidget() {
  return (
    <div className="fixed z-50 bottom-8 right-8">
      <div className="relative flex items-end justify-end w-28 h-28 group">
        <div className="absolute z-50 flex items-center justify-center p-3 text-white transition-all duration-500 rounded-full shadow-xl bg-gradient-to-r from-green-500 to-green-600 hover:scale-110">
          <FaWhatsapp className="w-8 h-8 transition-transform duration-500" />
        </div>

        <div className="absolute flex p-2 text-white transition-all duration-300 ease-out scale-y-0 bg-green-400 rounded-full shadow-md group-hover:scale-y-100 group-hover:-translate-x-16 hover:p-3 hover:bg-green-500">
          <FaEnvelope className="w-5 h-5" />
        </div>

        <div className="absolute flex p-2 text-white transition-all duration-300 ease-out scale-x-0 bg-blue-400 rounded-full shadow-md group-hover:scale-x-100 group-hover:-translate-y-16 hover:p-3 hover:bg-blue-500">
          <FaCalendarAlt className="w-5 h-5" />
        </div>

        <div className="absolute flex p-2 text-white transition-all duration-300 ease-out scale-x-0 bg-yellow-400 rounded-full shadow-md group-hover:scale-x-100 group-hover:-translate-y-14 group-hover:-translate-x-14 hover:p-3 hover:bg-yellow-500">
          <FaClock className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
