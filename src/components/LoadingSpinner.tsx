export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <div className="relative w-20 h-20">
        {/* Outer spinning ring */}
        <div className="absolute inset-0 border-4 border-purple-500/30 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-transparent border-t-purple-500 rounded-full animate-spin"></div>
        
        {/* Inner spinning ring */}
        <div className="absolute inset-2 border-4 border-pink-500/30 rounded-full"></div>
        <div className="absolute inset-2 border-4 border-transparent border-t-pink-500 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
        
        {/* Center icon */}
        <div className="absolute inset-0 flex items-center justify-center text-2xl animate-pulse">
          🎵
        </div>
      </div>
      <p className="text-gray-400 font-medium animate-pulse">Loading tracks...</p>
    </div>
  );
}
