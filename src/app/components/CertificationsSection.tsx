"use client";
import React, { useState } from "react";
import SectionReveal from "./SectionReveal";
import Tilt from "react-parallax-tilt";

export type Certificate = {
  title: string;
  org: string;
  desc: string;
  img: string;
  icon: string;
  link: string;
};

const certificates: Certificate[] = [
  {
    title: "AI Transformative Learning Internship",
    org: "Microsoft + SAP + Edunet + AICTE (TechSaksham)",
    desc: "AI Internship focused on Transformative Learning under TechSaksham initiative.",
    img: "/assets/certificates/ai-transformative.jpg", // certificate image
    icon: "/assets/certificates/ai-transformative.jpg", // restore icon image
    link: "https://drive.google.com/file/d/1FF3WVC2BXxCf29n795Mb6yiEmyMAa5zC/view?usp=sharing",
  },
  {
    title: "Cloud Computing Certification",
    org: "NPTEL – IIT Kharagpur",
    desc: "Completed a 12 week course on Cloud Computing with a consolidated score of 54%.",
    img: "/assets/certificates/cloud-computing.png",
    icon: "/assets/certificates/cloud-computing.png",
    link: "https://drive.google.com/file/d/1zjDsAxW83Nyt8IYlrMbRmfwN4xoovb7R/view?usp=sharing",
  },
  {
    title: "MERN Stack & Gen AI Summer Training",
    org: "W3Grads / Angaar Batch",
    desc: "Full Stack MERN training program with Gen AI and Industrial Practices.",
    img: "/assets/certificates/mern-genai.png",
    icon: "/assets/certificates/mern-genai.png",
    link: "https://drive.google.com/file/d/1XBy6Ui96g60GYAhOx1Oa91MGx1TM8ufS/view?usp=sharing",
  },
  {
    title: "Social Volunteer Certificate",
    org: "Nirmala Jaiprakash Welfare Foundation",
    desc: "Participated as volunteer in Tree Plantation Week program.",
      img: "/assets/certificates/social-volunteer.jpg",
      icon: "/assets/certificates/social-volunteer.jpg",
    link: "https://drive.google.com/file/d/1gXQLwMfsBx0YRf4hURdgm2N58SVcYpdE/view?usp=sharing",
  },
];

export default function CertificationsSection() {
  const [modal, setModal] = useState<Certificate | null>(null);
  return (
    <div
      id="certifications"
      className="relative z-50 py-16 lg:py-32 bg-white dark:bg-[#0d0d0d] overflow-hidden"
    >
      {/* Decorative Background Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="flex justify-center mb-20 lg:mb-32">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-gradient-to-r from-transparent to-red-600"></span>
          <span className="bg-white dark:bg-[#0d0d0d] border border-red-600/30 w-fit text-slate-900 dark:text-white p-3 px-8 text-2xl font-bold rounded-full shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            Certifications & Achievements
          </span>
          <span className="w-24 h-[2px] bg-gradient-to-l from-transparent to-red-600"></span>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24">
          {certificates.map((cert, idx) => (
            <SectionReveal key={cert.title} direction="up" delay={idx * 0.1}>
              <Tilt perspective={1500} glareEnable={true} glareMaxOpacity={0.1} scale={1.02}>
                <div className="group relative p-8 rounded-3xl border border-slate-200 bg-white/90 dark:border-white/10 dark:bg-white/[0.02] backdrop-blur-md hover:border-red-600/50 transition-all duration-500 shadow-soft-light dark:shadow-xl overflow-hidden">
                  <div className="flex items-start gap-6 relative z-10">
                    {/* <a href={cert.link} target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                      {cert.icon ? (
                        <img src={cert.icon} alt={cert.title + ' icon'} className="w-10 h-10 object-cover rounded-lg" />
                      ) : null}
                    </a> */}
                    <div className="flex flex-col gap-3">
                      <div className="flex flex-col gap-1">
                        <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-red-500 transition-colors">
                          {cert.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-widest">
                        {cert.org}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 font-medium">
                        {cert.desc}
                      </div>
                    </div>
                  </div>
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="mt-6 cert-btn inline-block">
                    View Certificate
                  </a>
                  {/* Decorative Background Icon */}
                  <div className="absolute -bottom-4 -right-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500">
                    <img src={cert.img} alt={cert.title} className="w-32 h-32 object-contain" />
                  </div>
                </div>
              </Tilt>
            </SectionReveal>
          ))}
        </div>
      </div>
      {modal && (
        <div className="cert-modal" onClick={() => setModal(null)}>
          <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
            <img src={modal.img} alt={modal.title} className="max-w-[400px] max-h-[60vh] rounded-xl mb-4" />
            <a href={modal.link} target="_blank" rel="noopener noreferrer" className="cert-modal-link">
              Open in new tab
            </a>
            <button className="cert-modal-close" onClick={() => setModal(null)}>&times;</button>
          </div>
        </div>
      )}
    </div>
  );
}
