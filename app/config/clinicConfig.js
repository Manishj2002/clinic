// config/clinicConfig.ts

export const clinicConfig = {
  /* =====================
     BASIC INFO
  ====================== */
  name: "SmileCare Dental Clinic",
  tagline: "Gentle & Affordable Dental Care",
  city: "Jaipur, Rajasthan",
  since: "2014",

  /* =====================
     CONTACT
  ====================== */
  phone: "+91 98765 43210",
  phoneRaw: "919876543210", // no + or spaces
  email: "contact@smilecare.com",

  address: "123 Medical Plaza, MI Road, Jaipur, Rajasthan 302001",

  /* =====================
     GOOGLE MAP
  ====================== */
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227748.3825624477!2d75.65046970983634!3d26.88514184359411",

  /* =====================
     DOCTOR INFO
     (Safe demo defaults – replace after payment)
  ====================== */
  doctor: {
    name: "Experienced Dental Surgeon",
    qualification: "BDS, MDS",
    experienceYears: "10+",
    bio:
      "Providing gentle, modern, and reliable dental care with a strong focus on patient comfort and hygiene.",
  },

  /* =====================
     SERVICES
  ====================== */
  services: [
    {
      icon: "🦷",
      title: "Teeth Cleaning",
      desc: "Professional cleaning & polishing",
    },
    {
      icon: "🔧",
      title: "Root Canal",
      desc: "Safe & painless treatment",
    },
    {
      icon: "😁",
      title: "Braces & Aligners",
      desc: "Invisible & metal options",
    },
    {
      icon: "💎",
      title: "Dental Implants",
      desc: "Permanent tooth replacement",
    },
    {
      icon: "✨",
      title: "Teeth Whitening",
      desc: "Brighter smile in one visit",
    },
    {
      icon: "👶",
      title: "Kids Dentistry",
      desc: "Gentle dental care for children",
    },
  ],

  /* =====================
     CLINIC TIMINGS
  ====================== */
  timings: {
    weekdays: "Mon – Sat: 10:00 AM – 8:00 PM",
    sunday: "Sunday: Closed",
  },
};
