
import React from 'react';

const AnimatedBubbles: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Bubble 1 */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-full animate-bounce" 
           style={{animationDelay: '0s', animationDuration: '3s'}}></div>
      
      {/* Bubble 2 */}
      <div className="absolute top-40 right-20 w-12 h-12 bg-gradient-to-r from-purple-500/15 to-primary/15 rounded-full animate-pulse" 
           style={{animationDelay: '1s', animationDuration: '4s'}}></div>
      
      {/* Bubble 3 */}
      <div className="absolute bottom-32 left-1/4 w-8 h-8 bg-gradient-to-r from-primary/25 to-purple-500/25 rounded-full animate-bounce" 
           style={{animationDelay: '2s', animationDuration: '2.5s'}}></div>
      
      {/* Bubble 4 */}
      <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-gradient-to-r from-purple-500/20 to-primary/20 rounded-full animate-pulse" 
           style={{animationDelay: '0.5s', animationDuration: '3.5s'}}></div>
      
      {/* Bubble 5 */}
      <div className="absolute bottom-20 right-10 w-10 h-10 bg-gradient-to-r from-primary/30 to-purple-500/30 rounded-full animate-bounce" 
           style={{animationDelay: '1.5s', animationDuration: '2.8s'}}></div>
      
      {/* Bubble 6 */}
      <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-gradient-to-r from-purple-500/25 to-primary/25 rounded-full animate-pulse" 
           style={{animationDelay: '3s', animationDuration: '4.2s'}}></div>
    </div>
  );
};

export default AnimatedBubbles;
