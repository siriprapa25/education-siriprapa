// src/components/ChapterCard.tsx

import React from 'react';

interface ChapterCardProps {
  chapterNumber: number;
  title: string;
  description: string;
  progress: number; // ความคืบหน้าเป็นเปอร์เซ็นต์ (0 - 100)
}

/**
 * คอมโพเนนต์ ChapterCard สำหรับแสดงรายละเอียดบทเรียน
 * รวมถึงแถบแสดงความคืบหน้า
 */
export default function ChapterCard({ chapterNumber, title, description, progress }: ChapterCardProps) {
  // กำหนดสีของแถบความคืบหน้าตามเปอร์เซ็นต์
  const progressColor = progress >= 100 
    ? "bg-green-500" 
    : progress > 50 
    ? "bg-yellow-500" 
    : "bg-red-500";

  return (
    // Card Container: พื้นหลังขาว, มุมมน, เงา, มีขอบด้านบนเป็นสีตามบทเรียน
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 overflow-hidden border-t-4 border-blue-500">
      
      <div className="p-6">
        {/* หมายเลขบทเรียน */}
        <p className="text-sm font-semibold text-blue-500 mb-2">บทที่ {chapterNumber}</p>
        
        {/* ชื่อบทเรียน */}
        <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
        
        {/* คำอธิบาย */}
        <p className="text-gray-600 mb-4 h-16 overflow-hidden">{description}</p>
        
        {/* แถบแสดงความคืบหน้า */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-700">ความคืบหน้า:</span>
            <span className={`text-sm font-bold ${progress >= 100 ? 'text-green-600' : 'text-gray-900'}`}>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div 
              className={`h-2.5 rounded-full transition-all duration-500 ${progressColor}`}
              style={{ width: `${progress}%` }} 
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            ></div>
          </div>
        </div>

        {/* ปุ่มเข้าสู่บทเรียน */}
        <button className="mt-6 w-full py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition duration-200">
          {progress >= 100 ? 'ทบทวน' : 'เข้าสู่บทเรียน'}
        </button>
      </div>
    </div>
  );
}