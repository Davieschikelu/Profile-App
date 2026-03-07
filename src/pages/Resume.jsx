import { FaFileDownload } from "react-icons/fa"

export default function Resume() {
    return(
        <div className="p-4 md:p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 text-center md:text-left">Resume</h1>

            {/* Work Experience Section */}
            <div className="flex flex-col md:flex-row md:justify-between mb-8 py-6 md:py-8 border-b border-amber-600">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-0 md:w-1/3 lg:w-1/4">Work <br className="hidden md:inline"/>Experience</h2>
                 <div className="flex flex-col sm:flex-row gap-4 md:gap-5 md:w-2/3 lg:w-3/4">
                    <p className="text-md sm:text-lg text-gray-600 sm:whitespace-nowrap">2025 - 2025(June)</p>
                    <div className="flex-grow">
                     <h3 className="font-bold text-lg sm:text-xl mb-1">Full Stack Web Developer Intern</h3>
                     <p className="text-amber-700 text-md sm:text-lg mb-2">Rework Technologies</p>
                      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                        A highly motivated and results-oriented Full Stack Web Developer Intern,
                        passionate about building and optimizing dynamic web applications.
                      </p>
                    </div>
                 </div>
            </div>

            {/* Education Section */}
            <div className="flex flex-col md:flex-row md:justify-between mb-8 py-6 md:py-8 border-b border-amber-600">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-0 md:w-1/3 lg:w-1/4">Education</h2>
                 <div className="flex flex-col sm:flex-row gap-4 md:gap-5 md:w-2/3 lg:w-3/4">
                    <p className="text-md sm:text-lg text-gray-600 sm:whitespace-nowrap">2022 - Present</p>
                    <div className="flex-grow">
                     <h3 className="font-bold text-lg sm:text-xl mb-1">Babcock University</h3>
                     <p className="text-amber-700 text-md sm:text-lg mb-2">BSc Software Engineering</p>
                      <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                        Pursuing a comprehensive curriculum focused on software development principles,
                        data structures, algorithms, and modern web technologies.
                      </p>
                    </div>
                 </div>
            </div>

             {/* Skills, Expertise & Tools Section */}
             <div className="flex flex-col md:flex-row md:justify-between mb-6 py-6 md:py-8">
                <h2 className="text-2xl md:text-3xl font-semibold mb-4 md:mb-0 md:w-1/3 lg:w-1/4">Skills, <br className="hidden md:inline"/>Expertise <br className="hidden md:inline"/>& Tools</h2>
                 <div className="md:w-2/3 lg:w-3/4">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2">
                        {["Web Development", "Problem Solving", "Collaboration", "Adaptability", "Time Management", "Communication"].map(skill => (
                            <li key={skill} className="text-sm sm:text-base text-gray-700 mb-1 hover:text-amber-800 transition-colors duration-200">{skill}</li>
                        ))}
                        {["HTML", "CSS", "Tailwind CSS", "Jquery", "Bootstrap", "JavaScript", "React", "Node.js", "Next.js", "MongoDB","PHP/LARAVEL"].map(tool => (
                            <li key={tool} className="text-sm sm:text-base text-gray-700 mb-1 hover:text-amber-800 transition-colors duration-200">{tool}</li>
                        ))}
                    </ul>
                 </div>
            </div>

            {/* Optional: Download Button - Centered */}
            <div className="text-center mt-8">
                <button className="bg-amber-600 text-white px-6 py-3 rounded-md hover:bg-amber-700 transition duration-300 flex items-center gap-2 mx-auto">
                    <FaFileDownload /> Download CV
                </button>
            </div>
        </div>
    )
}