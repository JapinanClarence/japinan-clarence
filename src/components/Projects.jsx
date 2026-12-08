import { ProjectCard } from "./ui/project-card";
import { SectionHeader } from "./ui/section-header";
import { images } from "@/constants/images";

export const projects = [
   {
    title: "AhTabay!",
    description:
      "AhTabay! (Asa ta, bay?) is a travel-planning mobile app that helps travelers discover places, manage active trips, and organize itineraries with a clean, friendly interface and subtle local character.",
    image: [images.ahtabay],
    githubLink: "https://github.com/JapinanClarence/AhTabay.git",
    tech: ["ReactNative", "Supabase", "TypeScript", "Mapbox", "SqlLite"],
    inProgress: true,
  },
  {
    title: "RGAN XI",
    description:
      "A TypeScript and Next.js monorepo for the Region XI Gender and Development Advocates Network. It contains a public journal website and an authenticated admin dashboard, sharing common code through npm workspaces.",
    image: [images.rgan_1, images.rgan_2, images.rgan_3],
    websiteLink: "https://rganxi.org/",
    tech: ["NextJs", "Supabase", "TypeScript", "Turbo Repo"],
  },
  {
    title: "TimeTap",
    description:
      "TimeTap is a QR-based attendance management system designed to streamline event check-ins and participant tracking. The platform integrates geo-fence technology to validate user location during attendance, ensuring that check-ins occur only within the authorized event area.",
    image: [
      images.timetap_preview1,
      images.timetap_preview2,
      images.timetap_preview3,
    ],
    inProgress: false,
    websiteLink: "https://timetap.japinanc.space",
    tech: ["PHP", "Laravel", "ReactJs", "MySQL", "InertiaJS"],
  },
  {
    title: "PCSI",
    description:
      "A comprehensive web application for the Philippine Coleopterist Society Inc., featuring a modern React frontend with advanced UI components and a robust Node.js backend API.",
    image: [images.pcsi_preview1, images.pcsi_preview2, images.pcsi_preview3],
    websiteLink: "https://philippinecoleopterists.org/",
    tech: ["ReactJs", "ExpressJs", "MongoDb", "Tailwind CSS"],
  },
  {
    title: "Biophysical Ocean Bouy Development",
    description:
      "Designed and developed the hardware device for the Biophysical Ocean Buoy (BoB), utilizing Arduino and ESP32 microcontrollers to capture live water quality metrics and provide continuous geospatial tracking.",
    image: [images.bouy_preview1, images.bouy_preview2, images.bouy_preview3],
    isClickable: false,
    githubLink: "https://github.com/JapinanClarence/Biophysical-Ocean-Buoy.git",
    tech: ["Arduino", "Tinkercad", "ESP32", "NEO-6M GPS", "SIM800L GSM"],
  },
  {
    title: "TransitMaster",
    description:
      "Vehicle scheduling and tracking system. The system utilizes NEO-6M GPS and SIM800L GSM modules for data transmission. Socket.io and Mapbox is also implemented for real-time data visualization.",
    image: [
      images.transitmaster_preview1,
      images.transitmaster_preview2,
      images.transitmaster_preview3,
    ],
    websiteLink: "https://app-transitmaster.vercel.app",
    tech: ["ExpressJs", "ReactJs", "MongoDb", "Mapbox", "Socket.IO", "ESP32"],
  },
];

export function Projects() {
  return (
    <div className="scroll-mt-24 md:scroll-mt-28 mt-40" id="projects">
      <SectionHeader
        backgroundText="Projects"
        title="Selected Work"
        subtitle="Here are some of the projects I have worked on."
      />
      <div className="mt-8 flex flex-col  gap-10">
        {projects.map((item, index) => (
          <ProjectCard
            key={index}
            data={item}
            orientation={index % 2 === 0 ? "reverse" : "normal"}
          />
        ))}
      </div>
    </div>
  );
}
