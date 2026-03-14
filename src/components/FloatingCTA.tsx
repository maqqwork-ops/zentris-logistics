import { Link } from 'react-router-dom';
import { MessageSquareText } from 'lucide-react';

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link
        to="/quote"
        className="flex items-center justify-center bg-accent hover:bg-orange-600 text-white rounded-full px-6 py-4 shadow-xl transform hover:scale-105 transition-all duration-300 group"
      >
        <MessageSquareText className="w-6 h-6 mr-3 group-hover:animate-bounce" />
        <span className="font-bold text-lg hidden sm:inline">Request Quote</span>
      </Link>
    </div>
  );
}
