import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export default function PhoneUI({ children }: Props) {
  return (
    <div className="relative w-full max-w-sm mx-auto">
      {/* Phone frame */}
      <div className="relative bg-gray-900 rounded-[3rem] p-3 shadow-2xl shadow-black/50">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-2xl z-20 flex items-center justify-center">
          <div className="w-16 h-4 bg-gray-800 rounded-full flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-gray-700 rounded-full" />
            <div className="w-4 h-2 bg-gray-700 rounded-full" />
          </div>
        </div>

        {/* Screen */}
        <div className="rounded-[2.3rem] overflow-hidden bg-white flex flex-col" style={{ height: 'min(85vh, 700px)' }}>
          {/* Status bar */}
          <div className="bg-green-700 text-white px-6 py-2 pt-8 flex items-center justify-between text-xs font-medium z-10">
            <span>🐶 Говорящий Бен</span>
            <div className="flex items-center gap-1">
              <span>🔊</span>
              <span>📶</span>
            </div>
          </div>

          {children}
        </div>

        {/* Home indicator */}
        <div className="flex justify-center mt-2">
          <div className="w-28 h-1 bg-gray-600 rounded-full" />
        </div>
      </div>
    </div>
  );
}
