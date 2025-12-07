// src/app/page.tsx

import React from "react";
// ตรวจสอบการนำเข้า: ให้แน่ใจว่า Header และ ChapterCard ถูกนำเข้าอย่างถูกต้องตาม path จริง (เช่น '../components/Header' หรือ '@/components/Header')
import Header from "@/components/Header"; 
import ChapterCard from "@/components/ChapterCard";

/**
 * ข้อมูลหลักสูตร 7 บทเรียน
 */
const lessonsData = [
  {
    title: "บทที่ 1 บทนำสู่การประมวลผลแบบกลุ่มเมฆ",
    description: "ความหมายของ Cloud Computing, ประวัติ, ความสำคัญ, ข้อดี-ข้อเสีย, และตัวอย่างการใช้งานจริง",
    progress: 0,
  },
  {
    title: "บทที่ 2 สถาปัตยกรรมและองค์ประกอบของระบบ Cloud",
    description: "โครงสร้างพื้นฐาน Cloud, องค์ประกอบ Compute / Storage / Network, Virtualization, Hypervisor, Elasticity, Scalability",
    progress: 10,
  },
  {
    title: "บทที่ 3 รูปแบบบริการของ Cloud (Service Models)",
    description: "IaaS, PaaS, SaaS พร้อมตัวอย่าง, การเปรียบเทียบ และ Shared Responsibility Model",
    progress: 20,
  },
  {
    title: "บทที่ 4 รูปแบบของการติดตั้ง (Deployment Models)",
    description: "Public, Private, Hybrid, Multi-Cloud, การเปรียบเทียบต้นทุน, ความปลอดภัย และการควบคุม",
    progress: 30,
  },
  {
    title: "บทที่ 5 เทคโนโลยีสำคัญที่ใช้ใน Cloud",
    description: "Virtual Machine, Docker, Container, Kubernetes, Serverless, Microservices, Auto Scaling",
    progress: 60,
  },
  {
    title: "บทที่ 6 ความปลอดภัยและการจัดการบน Cloud",
    description: "IAM, การเข้ารหัสข้อมูล, Backup, Disaster Recovery, High Availability, Shared Responsibility Model",
    progress: 80,
  },
  {
    title: "บทที่ 7 การประยุกต์ใช้ Cloud และแนวโน้มอนาคต",
    description: "AI & Big Data บน Cloud, IoT, Edge Computing, Multi-Cloud Trends, และ Case Studies ที่น่าสนใจ",
    progress: 100,
  },
];

/**
 * หน้าหลักสำหรับแสดงรายการบทเรียน Cloud Computing
 */
export default function LessonsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 🚀 1. ส่วน Hero Section (ส่วนหัวที่โดดเด่น) */}
        <section className="text-center py-16 sm:py-20 bg-white rounded-b-xl shadow-md mb-10 border-b-4 border-blue-600">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
            <span className="text-blue-600">วิชา BSCCT605 การประมวลผลแบบกลุ่มเมฆ</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            เจาะลึก 7 บทเรียนหลัก เพื่อสร้างความเข้าใจพื้นฐานและเทคโนโลยีขั้นสูงของการประมวลผลแบบกลุ่มเมฆ
          </p>
        </section>

        {/* 📚 2. คำอธิบายรายวิชา (ปรับปรุงให้อ่านง่ายขึ้น) */}
        <section className="mb-10 p-6 bg-white rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-3 border-b pb-2">
            คำอธิบายรายวิชาโดยสรุป
          </h2>
          <blockquote className="italic text-gray-600 leading-relaxed pl-4 border-l-4 border-yellow-500">
            <p>
              ศึกษาและฝึกปฏิบัติเกี่ยวกับการประมวลผลแบบก้อนเมฆการบริหารและกระจายทรัพยากร การประมวลผลเสมือน การประมวลผลการให้บริการแบบซอฟต์แวร์ การให้บริการแพลตฟอร์ม การให้บริการโครงสร้างพื้นฐาน การบริการระบบจัดเก็บ ข้อมูล ฝึกปฏิบัติการพัฒนาโปรแกรม	ประยุกต์บนกลุ่มเมฆ การจําลององค์กร การโยกย้ายระบบไปอยู่บนกลุ่มเมฆอนาคตของการประมวลผลแบบกลุ่มเมฆ
            </p>
          </blockquote>
        </section>

        {/* 📖 3. ส่วนแสดงรายการบทเรียน (ใช้ ChapterCard) */}
        <section>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
                รายการบทเรียนทั้งหมด ({lessonsData.length} บท)
            </h2>
            
            {/* Grid Layout: 2 คอลัมน์สำหรับ Desktop และ 1 คอลัมน์สำหรับ Mobile */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lessonsData.map((lesson, index) => (
                    <ChapterCard
                        key={index}
                        chapterNumber={index + 1}
                        title={lesson.title}
                        description={lesson.description}
                        progress={lesson.progress}
                    />
                ))}
            </div>
        </section>

      </main>
      
      {/* Footer พื้นฐาน */}
      <footer className="mt-12 py-4 text-center text-gray-500 text-sm border-t border-gray-200">
        สร้างด้วย Next.js และ Tailwind CSS | ข้อมูล Cloud Computing
      </footer>
    </div>
  );
}