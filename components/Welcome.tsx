
import React from 'react';

export const Welcome: React.FC = () => {
  return (
    <div className="text-center my-auto p-4 max-w-2xl">
      <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-4">
        Unleash Your Vibe
      </h2>
      <p className="text-lg text-gray-300 mb-6">
        Ready for a new wallpaper? Describe any aesthetic, mood, or idea in the box below. 
        Think "serene bonsai tree in a misty zen garden" or "neon-drenched 80s synthwave sunset".
      </p>
      <p className="text-md text-gray-400">
        Click 'Generate' and watch the magic happen.
      </p>
    </div>
  );
};
