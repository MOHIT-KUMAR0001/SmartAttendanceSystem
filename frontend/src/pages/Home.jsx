import React from 'react';

// A helper component for the choice cards to keep the code clean
const PortalCard = ({ icon, title, description, link }) => (
  <a 
    href={link} 
    className="relative group bg-[#112240] p-8 rounded-xl border border-teal-900/50 transition-all duration-300 hover:border-cyan-400/60 hover:-translate-y-2"
  >
    {/* Glow effect on hover */}
    <div className="absolute -inset-px bg-gradient-to-br from-cyan-500 to-teal-600 rounded-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300 blur-lg"></div>
    
    <div className="relative">
      <div className="text-5xl text-cyan-400 mb-6">
        <i className={icon}></i>
      </div>
      <h3 className="text-2xl font-bold text-gray-100 mb-3">{title}</h3>
      <p className="text-gray-400">{description}</p>
      <div className="mt-6 font-semibold text-cyan-400 flex items-center group-hover:text-cyan-200">
        Continue <i className="ri-arrow-right-line ml-2 transition-transform duration-300 group-hover:translate-x-1"></i>
      </div>
    </div>
  </a>
);

export const HomePage = () => {
  return (
    <div className="min-h-screen w-full bg-[#0A192F] font-sans text-gray-300 flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-100 mb-4">
          Welcome to the Future of Education
        </h1>
        <p className="text-lg text-gray-400 mb-16 max-w-2xl mx-auto">
          A unified platform for students and educators. Please select your portal to begin.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <PortalCard 
            icon="ri-graduation-cap-line"
            title="Student Portal"
            description="Access your courses, grades, and academic resources. Sign in or create your student account."
            link="/login" // Link to student login
          />
          <PortalCard 
            icon="ri-presentation-line"
            title="Teacher Portal"
            description="Manage your courses, assignments, and student interactions. Sign in or register as an educator."
            link="/teacher/login" // Link to teacher login
          />
        </div>
      </div>
    </div>
  );
};
