const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();

// Safe local date formatter (NO timezone issue)                                                                                                                                                               
const formatDate = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const events = [
  {
    id: 1,
    title: "React Workshop",
    date: formatDate(new Date(year, month, today.getDate() - 5)),
    description: "Hands-on workshop on React fundamentals.",
    location: "CSE Seminar Hall"
  },
  {
    id: 2,
    title: "AI & Machine Learning Seminar",
    date: formatDate(today), // PRESENT (Today)
    description: "Seminar on latest AI & ML technologies.",
    location: "Main Auditorium"
  },
  {
    id: 3,
    title: "Hackathon 2026",
    date: formatDate(new Date(year, month, today.getDate() + 4)),
    description: "24-hour coding competition.",
    location: "Innovation Lab"
  },
  {
    id: 4,
    title: "Cloud Computing Bootcamp",
    date: formatDate(new Date(year, month, today.getDate() + 8)),
    description: "Training session on AWS cloud.",
    location: "IT Block"
  },
  {
    id: 5,
    title: "Cyber Security Awareness Program",
    date: formatDate(new Date(year, month, today.getDate() - 10)),
    description: "Session on ethical hacking & cyber safety.",
    location: "ECE Block"
  }
];

export default events;  