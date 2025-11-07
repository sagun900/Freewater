import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({ path }) => {
  return (
    <div className="w-full py-4 px-6"> {/* Adds space around breadcrumb */}
      <nav className="text-gray-600 flex items-start gap-1">
        <Link to={'/'} className="text-blue-300 text-sm">Home</Link>
        <span className="mx-1 text-gray-400 text-sm">{">"}</span>
        <span className="text-sm">{path}</span>
      </nav>
    </div>
  );
};

export default Breadcrumb;
