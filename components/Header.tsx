// src/components/Header.tsx

import React from 'react';

/**
 * คอมโพเนนต์ Header สำหรับแสดงส่วนหัวของหน้าเว็บไซต์
 * มีโลโก้และเมนูนำทางพื้นฐาน
 */
export default function Header() {
  return (
    // Fixed Header: ยึดติดด้านบน, พื้นหลังสีน้ำเงินเข้ม, เงาเล็กน้อย
    <header className="sticky top-0 z-50 bg-blue-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* โลโก้/ชื่อเว็บไซต์ */}
          <div className="flex-shrink-0">
            <a href="/" className="text-2xl font-bold text-white tracking-wider hover:text-blue-200 transition duration-150">
              BSCCT605☁️
            </a>
          </div>
          
          {/* เมนูนำทาง (ซ่อนใน Mobile และแสดงใน Desktop) */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink href="#">หน้าหลัก</NavLink>
              <NavLink href="#">บทเรียน</NavLink>
              <NavLink href="#">เกี่ยวกับ</NavLink>
            </div>
          </nav>
          
        </div>
      </div>
    </header>
  );
}

// คอมโพเนนต์ย่อยสำหรับลิงก์เมนู
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

const NavLink: React.FC<NavLinkProps> = ({ href, children }) => (
  <a
    href={href}
    className="text-white hover:bg-blue-600 px-3 py-2 rounded-md text-sm font-medium transition duration-150"
  >
    {children}
  </a>
);