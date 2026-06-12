import { Link } from "react-router-dom";
import { FaHome, FaSearch } from "react-icons/fa";
import { motion } from "framer-motion";

const PageNotFound = () => (
  <div className="flex flex-col items-center justify-center h-[80dvh] px-4 text-center">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-8xl font-black bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent mb-4">
        404
      </div>
      <h2 className="text-xl font-bold text-gray-200 mb-2">Page Not Found</h2>
      <p className="text-gray-500 text-sm mb-8 max-w-sm">
        The anime or page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex gap-3 justify-center">
        <Link
          to="/home"
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-black font-bold rounded-xl hover:opacity-90 transition-all text-sm"
        >
          <FaHome /> Go Home
        </Link>
        <Link
          to="/search?q="
          className="flex items-center gap-2 px-5 py-2.5 glass border border-violet-500/20 text-gray-300 font-medium rounded-xl hover:border-primary/50 transition-all text-sm"
        >
          <FaSearch /> Search
        </Link>
      </div>
    </motion.div>
  </div>
);

export default PageNotFound;
