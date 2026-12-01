// ✏️ Edit everything about your portfolio from this one file.

export const profile = {
  name: "Sumit Kardile",
  initials: "SK",
  role: "AI Full Stack Developer",
  roles: ["AI Full Stack Developer", "React Developer", "Java & Python Developer", "Problem Solver"],
  location: "Ahilyanagar, Maharashtra, India",
  email: "sumitkardile06@gmail.com",
  phone: "+91 9403217901",
  github: "https://github.com/sumitkardile2026",
  linkedin: "https://www.linkedin.com/in/sumit-kardile-b4064a320",
  resume: "/resume.pdf", // put your resume at public/resume.pdf
  intro:
    "I build fast, responsive and user-friendly web applications — from clean React interfaces to Java and Python backends backed by MySQL. Currently training in AI Full Stack Development and shipping real projects for real clients.",
};

export const stats = [
  { value: 5, suffix: "+", label: "Projects built" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 1, suffix: "", label: "Client website shipped" },
];

export const skills = [
  {
    title: "Frontend",
    icon: "Layout",
    items: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React"],
  },
  {
    title: "Backend",
    icon: "Server",
    items: ["Python", "Java", "JDBC", "REST APIs"],
  },
  {
    title: "Database",
    icon: "Database",
    items: ["MySQL", "SQL Queries", "Schema Design"],
  },
  {
    title: "Tools",
    icon: "Wrench",
    items: ["Git", "GitHub", "VS Code", "Vite"],
  },
];

export const marquee = [
  "React", "JavaScript", "Tailwind CSS", "Python", "Java", "JDBC",
  "MySQL", "HTML5", "CSS3", "Git", "GitHub", "REST APIs", "Vite",
];

export const projects = [
  {
    title: "Royal Painting Work",
    tag: "Client Project",
    description:
      "A complete business website for a painting contractor in Ahilyanagar — services, project gallery, process, FAQ and enquiry section, designed to bring in local customers.",
    tech: ["React", "Vite", "CSS"],
    github: "",
    live: "",
    gradient: "from-emerald-500/30 via-amber-400/20 to-transparent",
  },
  {
    title: "Student Management System",
    tag: "Java · Database",
    description:
      "A desktop application to add, update, search and delete student records, using Java JDBC for all database operations on MySQL.",
    tech: ["Java", "JDBC", "MySQL"],
    github: "https://github.com/sumitkardile2026/Student_Management_System",
    live: "",
    gradient: "from-accent/40 via-indigo-500/20 to-transparent",
  },
  {
    title: "Mahindra Scorpio Classic UI",
    tag: "UI Clone",
    description:
      "A pixel-focused, responsive recreation of the Scorpio Classic product page, practising layout, typography and responsive design.",
    tech: ["HTML", "CSS"],
    github: "",
    live: "",
    gradient: "from-rose-500/30 via-orange-400/20 to-transparent",
  },
  {
    title: "Developer Portfolio",
    tag: "Personal",
    description:
      "This site — built with React, Tailwind CSS and Framer Motion, featuring scroll-driven reveals, 3D tilt cards and magnetic interactions.",
    tech: ["React", "Tailwind", "Framer Motion"],
    github: "https://github.com/sumitkardile2026",
    live: "",
    gradient: "from-cyan/30 via-sky-500/20 to-transparent",
  },
];

export const journey = [
  {
    period: "2023 – 2026",
    title: "B.Sc. Computer Science",
    place: "New Arts, Commerce and Science College, Ahilyanagar",
    text: "Built a strong base in programming, data structures, databases and software engineering.",
  },
  {
    period: "2026 – Present",
    title: "AI Full Stack Development",
    place: "Learn Synaptic, Pune",
    text: "Training in modern frontend, backend and AI technologies through hands-on projects.",
  },
  {
    period: "Ongoing",
    title: "Freelance & Personal Projects",
    place: "Remote",
    text: "Designing and shipping websites for local businesses and building tools to sharpen my skills.",
  },
];
