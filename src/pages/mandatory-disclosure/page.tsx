"use client";

import { useState, useEffect, useRef } from "react";
import {
  Folder,
  FileText,
  FileSpreadsheet,
  Eye,
  // Download,
  X,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Banner from "../../components/ui/Banner";
import Section from "../../components/ui/Section";

gsap.registerPlugin(ScrollTrigger);

// --- Types ---
type FileItem = {
  name: string;
  type: "pdf" | "excel" | "doc";
  fileId: string;
};

type FolderType = {
  name: string;
  files: FileItem[];
};

// --- Data ---
const data: FolderType[] = [
  {
    name: "Mandatory Disclosure",
    files: [
      {
        name: "Affiliation Certificate",
        type: "pdf",
        fileId: "1Ui3EtER3BIB9TUHkuB6AYJNQJi0AB79A",
      },

      {
        name: "Society Trust Certification",
        type: "pdf",
        fileId: "1Rw3GcHKL5FcDPe-FnlVKvGCIenfLGKdb",
      },
      {
        name: "Recoganation Certificate",
        type: "pdf",
        fileId: "1sPpirauBCig0OUxx33IRcuNnxySs9FhX",
      },
      {
        name: "Affidavit",
        type: "pdf",
        fileId: "1pPjpT-3__Pb-RTrxJqfHz0kKzBPgMglF",
      },
      {
        name: "Teacher Student Ratio",
        type: "pdf",
        fileId: "1pNVvLNswg_VPhWZ-GrTdxepCd8C0MTZh",
      },

      {
        name: "NOC",
        type: "pdf",
        fileId: "1s5mhHGy1N8rTLLOEoXNEFfO4QjLEJGIo",
      },
      {
        name: "Building Certificate",
        type: "pdf",
        fileId:
          "1xuJEygy-yCsLjDFk0_Pz3K3gK-pxQ0iA",
      },
      {
        name: "Land Certificate ",
        type: "pdf",
        fileId: "1yEZH_kBhn38NGXnsUBwPfddu3JDVioiR",
      },
      {
        name: "Building Safety Certificate",
        type: "pdf",
        fileId: "1rlZJp3tPu1NunPy9pY-eS8nhno2XUGKN",
      },
      {
        name: "School Report Form 6",
        type: "pdf",
        fileId: "1XXjIk5UZgOEliPnKWXE8o2qPSzR3qWAF",
      },
      {
        name: "Hygienic Certificate",
        type: "pdf",
        fileId: "1xAWRnGem-ffUI-S90q9-LVAjr9FpaFZO",
      },
      {
        name: " School Infrastructure",
        type: "pdf",
        fileId: "15tzHxqC9BOcxtiVnskKEPQO1z3VOE7MD",
      },
      {
        name: "General Information",
        type: "pdf",
        fileId: "1M_INPl6e1IXWSU5TCrnTMiCZrlSoaCwD",
      },
      {
        name: " Sample School Leaving certificate",
        type: "pdf",
        fileId: "1ozBVKk0mff9fSxPFKnvYBd5aMu8vd_zf",
      },
      {
        name: "Teacher Training (2025-26)",
        type: "pdf",
        fileId: "175SC4d1aXTh-SGkP4AUjPdXXDmCfR33x",
      },
      {
        name: "Teacher Training (2026-27)",
        type: "pdf",
        fileId: "1yprrZWFw3M2PgJZHWZqOdRfivpzAublZ",
      },
      {
        name: " Sample Transfer certificate",
        type: "pdf",
        fileId: "1dvdkIFFXt8SQ35wpyFi3Q76iSg_Tibou",
      },
      {
        name: " Mci curriculum",
        type: "pdf",
        fileId: "1VOEb0RNszlcPj_Cs1x2QhKq-d4ac1-6H",
      },
      {
        name: "Fire Safety Certificate",
        type: "pdf",
        fileId: "18BUI-YutYDi3cThOzD80T2_45AXf1n2s",
      },
    ],
  },

  {
    name: "Academic Records",
    files: [
      {
        name: "X Result",
        type: "pdf",
        fileId: "1AztQwtOeJktchwdpt0CIRqJcW_CfP7h0",
      },
      {
        name: "Board Examination Result",
        type: "pdf",
        fileId: "1ZqpbEdq6sNyTOtMt92pwwukbsmUIEOfL",
      },
      {
        name: "XII Class Result",
        type: "pdf",
        fileId: "11G39bNgW9zCMFgdUhj6YJow9H8_3i5pQ",
      },
      {
        name: "XII Acadimic Result",
        type: "pdf",
        fileId: "1oZ9sCM-T95cSiyue4geuFsGjSNlpSea0",
      },
      {
        name: "School Planner",
        type: "pdf",
        fileId: "13FHH-M2zRvBkfzYx2FPANWg9XE3ol81c",
      },
      {
        name: "List of PTA Executive committe",
        type: "pdf",
        fileId: "1DiSN137a9jC1V9G7k8l5cqllCgLUvJBL",
      },
    ],
  },

  {
    name: "Staff & Administration",
    files: [
      {
        name: "Teacher Student Ratio",
        type: "pdf",
        fileId: "1pNVvLNswg_VPhWZ-GrTdxepCd8C0MTZh",
      },
      {
        name: "NEW Staff Details",
        type: "pdf",
        fileId: "1Z-29Ghi4v9-Hpu4R1Z-6w40Qv8kw1pcW",
      },
      {
        name: "PTI",
        type: "pdf",
        fileId: "1x-gI1SV_xT-fxOvqM7kSJ3326mnSrE7o",
      },
      {
        name: "PGT Staff",
        type: "pdf",
        fileId: "1gbUwouyM5rajN-dHR7g3rGCTD691wR50",
      },
      {
        name: "TGT Staff",
        type: "pdf",
        fileId: "1R92U--yv80RL6M2KcANHDRtC2vh6ivo9",
      },
      {
        name: "PRT Staff",
        type: "pdf",
        fileId: "1AOKO3TKHy3_ElF1EXTWlPmHm-hRaNINM",
      },
      {
        name: "NTT Staff",
        type: "pdf",
        fileId: "1iUsZJJC9mOElR_I7aRjt3W_mjnOgToQY",
      },
      {
        name: "CAREER COUNSELLOR",
        type: "pdf",
        fileId: "18Xv3f9PvgJOZw2A0DdLyNS92mFLEqfRr",
      },
      {
        name: "Management Committee",
        type: "pdf",
        fileId: "12cXhnMiFfFz8QsOjyMSqLAzfr0uiqPgh",
      },

      {
        name: " LIBRARIAN",
        type: "pdf",
        fileId: "1pg3x7mZjMQsnQEsE-1lJp2S-3HWe6Y-S",
      },
    ],
  },

  {
    name: "General Details",
    files: [
      {
        name: "Teacher Student Ratio",
        type: "pdf",
        fileId: "1pNVvLNswg_VPhWZ-GrTdxepCd8C0MTZh",
      },
      {
        name: "Building Safety Certificate",
        type: "pdf",
        fileId: "1rlZJp3tPu1NunPy9pY-eS8nhno2XUGKN",
      },
      {
        name: "Fees Structure",
        type: "pdf",
        fileId: "1wwbFoUY8CRui-2YidWyQwFXHErytvHG-",
      },
      {
        name: "School Report Form 6",
        type: "pdf",
        fileId: "1XXjIk5UZgOEliPnKWXE8o2qPSzR3qWAF",
      },
      {
        name: "Hygienic Certificate",
        type: "pdf",
        fileId: "1xAWRnGem-ffUI-S90q9-LVAjr9FpaFZO",
      },
      {
        name: " School Infrastructure",
        type: "pdf",
        fileId: "15tzHxqC9BOcxtiVnskKEPQO1z3VOE7MD",
      },
    ],
  },
  {
    name: "Public Mandatory-disclosure",
    files: [
      {
        name: "General Information",
        type: "pdf",
        fileId: "1M_INPl6e1IXWSU5TCrnTMiCZrlSoaCwD",
      },
      {
        name: " Sample School Leaving certificate",
        type: "pdf",
        fileId: "1ozBVKk0mff9fSxPFKnvYBd5aMu8vd_zf",
      },
      {
        name: "Teacher Training (2025-26)",
        type: "pdf",
        fileId: "175SC4d1aXTh-SGkP4AUjPdXXDmCfR33x",
      },
      {
        name: "Teacher Training (2026-27)",
        type: "pdf",
        fileId: "1yprrZWFw3M2PgJZHWZqOdRfivpzAublZ",
      },
      {
        name: " Sample Transfer certificate",
        type: "pdf",
        fileId: "1dvdkIFFXt8SQ35wpyFi3Q76iSg_Tibou",
      },
      {
        name: " Mci curriculum",
        type: "pdf",
        fileId: "1VOEb0RNszlcPj_Cs1x2QhKq-d4ac1-6H",
      },
    ],
  },

  {
    name: "Safety & Compliance",
    files: [
      {
        name: "Fire Safety Certificate",
        type: "pdf",
        fileId: "18BUI-YutYDi3cThOzD80T2_45AXf1n2s",
      },
    ],
  },
];

// --- File Card ---
const FileCard = ({
  file,
  onView,
}: {
  file: FileItem;
  onView: (f: FileItem) => void;
}) => (
  <div className="group relative bg-white/70 backdrop-blur-xl border border-white/40 rounded-2xl p-5 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-between overflow-hidden">
    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-indigo-500/10 blur-2xl transition rounded-2xl" />

    <div className="relative z-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-gray-100 rounded-xl group-hover:bg-indigo-100 transition">
          {file.type === "excel" ? (
            <FileSpreadsheet className="text-green-600" size={22} />
          ) : (
            <FileText className="text-red-500" size={22} />
          )}
        </div>

        <h3 className="font-semibold text-gray-800 text-sm md:text-base truncate">
          {file.name}
        </h3>
      </div>
    </div>

    <div className="relative z-10 mt-6">
      <button
        onClick={() => onView(file)}
        className="
      group
      relative
      flex
      w-full
      items-center
      justify-center
      gap-3
      overflow-hidden
      rounded-2xl
      bg-gradient-to-r
      from-blue-600
      via-indigo-600
      to-violet-600
      px-5
      py-3.5
      font-semibold
      text-white
      shadow-lg
      shadow-blue-500/20
      transition-all
      duration-300
      hover:-translate-y-1
      hover:scale-[1.02]
      hover:shadow-2xl
      hover:shadow-blue-500/30
      active:scale-[0.98]
    "
      >
        {/* Animated Glow */}
        <span className="absolute inset-0 bg-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Shine Effect */}
        <span className="absolute -left-20 top-0 h-full w-16 rotate-12 bg-white/30 blur-md transition-all duration-700 group-hover:left-[120%]" />

        <Eye
          size={18}
          className="relative transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
        />

        <span className="relative">View Details</span>
      </button>
    </div>
  </div>
);

// --- Modal ---
const PreviewModal = ({
  file,
  onClose,
}: {
  file: FileItem;
  onClose: () => void;
}) => (
  <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-2 sm:p-6">
    <div className="bg-white w-full max-w-6xl h-[90vh] sm:h-[85vh] rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
      <div className="flex justify-between items-center px-4 sm:px-6 py-3 border-b">
        <h3 className="font-semibold text-sm sm:text-lg truncate">
          {file.name}
        </h3>

        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-gray-100 transition"
        >
          <X size={18} />
        </button>
      </div>

      <iframe
        src={`https://drive.google.com/file/d/${file.fileId}/preview`}
        className="flex-1 w-full border-none"
        loading="lazy"
      />
    </div>
  </div>
);

// --- MAIN COMPONENT ---
export default function MandatoryDisclosurePage({
  folders = data,
}: {
  folders?: FolderType[];
}) {
  const [activeFolder, setActiveFolder] = useState(folders[0]);
  const [activeFile, setActiveFile] = useState<FileItem | null>(null);
  const [search, setSearch] = useState("");

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach((el: any, i) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            delay: i * 0.1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
            },
          },
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const filtered = activeFolder.files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()),
  );


  
  return (
    <main
      ref={pageRef}
      className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-100"
    >
      {/* 🔥 Banner */}
      <Banner />

      {/* 📄 Section */}
      <Section
        title="Mandatory Disclosure"
        subtitle="Access official documents, certificates, and academic records"
        center
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-10 space-y-16">
          {/* 🌟 INTRO */}

          <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 reveal">
            <div className="relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-gradient-to-br from-white via-blue-50/40 to-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] sm:rounded-[36px] lg:rounded-[40px]">
              {/* Background effects */}
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px] sm:h-80 sm:w-80" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-sky-400/10 blur-[100px]" />

              <div className="relative grid grid-cols-1 items-center gap-10 p-5 sm:gap-12 sm:p-8 md:p-10 lg:grid-cols-2 lg:gap-14 lg:p-16 xl:p-20">
                {/* LEFT CONTENT */}
                <div className="order-2 max-w-2xl lg:order-1">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 sm:mb-8">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-blue-600" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-xs">
                      Trust • Transparency • Excellence
                    </span>
                  </div>

                  <h2 className="text-[clamp(2rem,7vw,4.8rem)] font-black leading-[0.95] tracking-tight text-slate-900">
                    Transparency
                    <br />
                    <span className="bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent">
                      You Can Verify.
                    </span>
                  </h2>

                  <p className="mt-5 max-w-xl text-[15px] leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
                    We believe that trust begins with complete openness. Every
                    important document—including school affiliation, faculty
                    details, academic performance, infrastructure records, and
                    compliance reports—is publicly available for students,
                    parents, and educational authorities.
                  </p>

                  <p className="mt-4 max-w-xl text-[15px] font-semibold leading-7 text-slate-900 sm:text-base sm:leading-8">
                    Watch our official inspection video to experience our
                    campus, classrooms, facilities, and learning environment
                    firsthand.
                  </p>

                  {/* VIDEO + FACULTY */}
                  <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center lg:mt-10">
                    <a
                      href="https://youtu.be/n_K1pH4Q9ls?si=YlY5KYuZIQzQfDa_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-300 sm:w-auto sm:px-7 sm:text-base"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-5 w-5 transition-transform group-hover:scale-110"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      Watch Inspection Video
                    </a>

                    <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm sm:w-auto sm:px-5">
                      <div className="flex -space-x-2 overflow-hidden">
                        <img
                          src="/changeimg/WhatsApp Image 2026-07-10 at 12.05.37.jpeg"
                          alt="Principal"
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
                        />
                        <img
                          src="/changeimg/WhatsApp Image 2026-07-10 at 12.05.37 (1).jpeg"
                          alt="Teacher"
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-white"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-900">
                          Expert Faculty
                        </p>
                        <p className="truncate text-xs text-slate-500 sm:text-sm">
                          Passionate Educators with Years of Experience
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* RIGHT VIDEO PREVIEW */}
                <div className="relative order-1 lg:order-2">
                  <div className="absolute inset-0 rounded-[28px] bg-gradient-to-r from-blue-500/20 to-cyan-400/20 blur-2xl sm:rounded-[32px]" />

                  <div className="relative overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-2xl sm:rounded-[32px]">
                    <div className="aspect-video w-full">
                      <a
                        href="https://youtu.be/n_K1pH4Q9ls?si=YlY5KYuZIQzQfDa_"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Watch official campus inspection video"
                        className="group relative block h-full w-full"
                      >
                        <img
                          src="/changeimg/mountcarmel.png"
                          alt="Mount Carmel School Campus"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 transition-colors group-hover:bg-slate-950/35">
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/50 bg-white/20 text-white shadow-xl backdrop-blur-md transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                            <svg
                              viewBox="0 0 24 24"
                              fill="currentColor"
                              className="ml-1 h-7 w-7 sm:h-9 sm:w-9"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </span>
                        </div>
                      </a>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-slate-200 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0 sm:px-6">
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-xl text-white sm:h-12 sm:w-12">
                        ✓
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">
                          Official Campus Inspection
                        </h4>
                        <p className="text-sm text-slate-500">
                          Real Classrooms • Infrastructure • Facilities
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FEATURED PDF — ONLY ONE DOCUMENT */}

                {/* FULL-WIDTH OFFICIAL PDF SECTION */}
              
              </div>
            </div>
          </div>

          {/* 📊 STATS */}
          <div className="relative mt-24 reveal">
            {/* Background Glow */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-blue-500/10 blur-[140px]" />

            <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  value: "40+",
                  label: "Qualified Faculty",
                  icon: "👨‍🏫",
                  color: "from-indigo-500 via-blue-500 to-cyan-500",
                },
                {
                  value: "100%",
                  label: "Board Results",
                  icon: "🏆",
                  color: "from-emerald-500 via-green-500 to-teal-500",
                },
                {
                  value: "8+",
                  label: "Years of Excellence",
                  icon: "⭐",
                  color: "from-violet-500 via-fuchsia-500 to-pink-500",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-3xl border border-white/40 bg-white/70 p-8 backdrop-blur-xl transition-all duration-700 hover:-translate-y-4 hover:shadow-[0_35px_80px_rgba(37,99,235,0.18)]"
                >
                  {/* Animated Gradient Border */}
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${item.color} opacity-0 blur-xl transition duration-700 group-hover:opacity-20`}
                  />

                  {/* Decorative Blob */}
                  <div
                    className={`absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${item.color} opacity-15 blur-3xl`}
                  />

                  {/* Floating Icon */}
                  <div
                    className={`relative flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${item.color} text-4xl text-white shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6`}
                  >
                    {item.icon}
                  </div>

                  {/* Number */}
                  <h2
                    className={`relative mt-8 bg-gradient-to-r ${item.color} bg-clip-text text-6xl font-black tracking-tight text-transparent`}
                  >
                    {item.value}
                  </h2>

                  {/* Label */}
                  <p className="mt-3 text-xl font-bold text-slate-900">
                    {item.label}
                  </p>

                  {/* Description */}
                  <p className="mt-3 max-w-xs text-[15px] leading-7 text-slate-600">
                    Empowering students with innovative teaching, experienced
                    educators, and consistent academic excellence.
                  </p>

                  {/* Bottom Progress */}
                  <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full w-0 rounded-full bg-gradient-to-r ${item.color} transition-all duration-700 group-hover:w-full`}
                    />
                  </div>

                  {/* Floating Badge */}
                </div>
              ))}
            </div>
          </div>

          {/* 📂 INFO CARDS */}

          {/* 🔍 HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">
                {activeFolder.name}
              </h2>
              <p className="text-gray-500 text-sm">
                Browse and manage your documents
              </p>
            </div>

            <input
              type="search"
              placeholder="Search documents..."
              onChange={(e) => setSearch(e.target.value)}
              className="w-full lg:w-80 px-5 py-3 rounded-full border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* 🗂 TABS */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {folders.map((f) => (
              <button
                key={f.name}
                onClick={() => setActiveFolder(f)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition ${
                  activeFolder.name === f.name
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-white border hover:bg-indigo-50"
                }`}
              >
                <Folder size={16} />
                {f.name}
              </button>
            ))}
          </div>

          {/* 📄 GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.length > 0 ? (
              filtered.map((file) => (
                <FileCard
                  key={file.fileId}
                  file={file}
                  onView={setActiveFile}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-16 text-gray-500">
                No files found.
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* 🔍 MODAL */}
      {activeFile && (
        <PreviewModal file={activeFile} onClose={() => setActiveFile(null)} />
      )}
        <div className="order-3 lg:col-span-2">
                  <a
                    href="https://drive.google.com/file/d/1ZFy_jHdTZp-Qi4cds2tT3zB4BJuiT_af/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="View Mandatory Disclosure PDF"
                    className="group relative flex w-full flex-col gap-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:rounded-3xl sm:p-7 lg:p-8"
                  >
                    {/* Subtle background accent */}
                    <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-blue-50 blur-3xl transition-colors duration-500 group-hover:bg-sky-100" />

                    {/* PDF INFORMATION */}
                    <div className="relative flex min-w-0 items-center gap-4 sm:gap-6">
                      {/* PDF ICON */}
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-500 ring-1 ring-red-100 transition-all duration-300 group-hover:bg-red-100 sm:h-20 sm:w-20">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-9 w-9 sm:h-10 sm:w-10"
                        >
                          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                          <path d="M14 2v6h6M8 13h8M8 17h5" />
                        </svg>
                      </div>

                      {/* DOCUMENT TEXT */}
                      <div className="min-w-0">
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                            Official Document
                          </span>
                          <span className="text-xs font-medium text-slate-400">
                            PDF
                          </span>
                        </div>

                        <h3 className="text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-blue-700 sm:text-xl lg:text-2xl">
                          Mandatory Disclosure Details | SARAS 7.0
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          View the official school disclosure and institutional
                          information.
                        </p>
                      </div>
                    </div>

                    {/* VIEW PDF ACTION */}
                    <div className="relative flex shrink-0 items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:border-0 sm:pt-0">
                      <span className="text-xs text-slate-400 sm:hidden">
                        Open official document
                      </span>

                      <span className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3.5 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-blue-700 sm:px-6">
                        View PDF
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        >
                          <path d="M7 17 17 7M7 7h10v10" />
                        </svg>
                      </span>
                    </div>
                  </a>
                </div>
    </main>
  );
}
