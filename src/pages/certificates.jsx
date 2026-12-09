import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
// px-4 sm:px-6 lg:px-8
export default function Certificates() {
    return (
        <div className="min-h-screen bg-gray-50 py-12  font-sans">
            <div className="max-w-6xl mx-auto">
                <header className="mb-16 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
                        Certifications
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A showcase of my professional certifications, highlighting my commitment to continuous learning and expertise in web development.
                    </p>
                </header>

                <div>
                    <p className="text-gray-700 leading-relaxed">
                        Here are some of the certifications I have earned:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                        <div className="group flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-amber-700 hover:-translate-y-1 transition-all duration-300">
                            <div className="p-8 flex flex-col flex-grow">
                                <h2 className="text-xl font-bold text-gray-900 mb-2">Introduction to Frontend Development - Meta by Cousera</h2>
                                <p className="text-gray-600 mb-4">
                                    This certification covers the fundamentals of frontend development, including HTML, CSS, and JavaScript, and provides hands-on experience in building responsive web applications.
                                </p>
                                <a
                                    href="/cert1C.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-800 font-medium"
                                >
                                    View PDF <FaExternalLinkAlt className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                        <div className="group flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-amber-700 hover:-translate-y-1 transition-all duration-300">
                            <div className="p-8 flex flex-col flex-grow">
                                <h2 className="text-xl font-bold text-gray-900 mb-2">Computer Professionals (Registration Council of Nigeria)</h2>
                                <p className="text-gray-600 mb-4">
                                    This certification demonstrates my professional competence in the field of Software Engineering and information technology, recognized by the CPN.
                                </p>
                                <a
                                    href="/cert2G.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-800 font-medium"
                                >
                                    View PDF <FaExternalLinkAlt className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                        <div className="group flex flex-col bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg hover:border-amber-700 hover:-translate-y-1 transition-all duration-300">
                            <div className="p-8 flex flex-col flex-grow">
                                <h2 className="text-xl font-bold text-gray-900 mb-2">micro1 Interview certificate</h2>
                                <p className="text-gray-600 mb-4">
                                    Certification of outstanding performances during micro1s interviews
                                    </p>
                                <a
                                    href="/cert3M.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-800 font-medium"
                                >
                                    View PDF <FaExternalLinkAlt className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}