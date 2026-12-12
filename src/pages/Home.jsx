import About from "./Resume";
import Projects from "./Projects";
import Skills from "./Skills";
import Contact from "./Contact";
import { Link } from "react-router-dom";

export default function Home() {
    const img = "/me2.jpeg"
    return(
        <div className="flex items-center md:flex-row lg:flex flex-col justify-center gap-3">
           <div className="w-60 h-60 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden">
            <img src={img} alt="myimage" className="w-100 h-100 rounded-full object-cover"/>
           </div>
           <div>
            <h1 className="text-5xl font-bold mb-5">Hello</h1>
            <h1 className="text-2xl font-semibold mb-2">I'm David Odoemenam</h1>
            <p className="text-gray-500">A passionate web developer with a knack for <br />creating dynamic and responsive web applications.</p>
            <div className="flex items-center gap-3 mt-5 sm:flex-col md:flex-row lg:flex-row">
                <Link to="/resume" className="bg-amber-600 text-white px-4 py-2 rounded-md hover:bg-amber-700 transition duration-300">View Resume</Link>
                <Link to="/project" className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition duration-300">View Projects</Link>
                <Link to="/certificates" className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition duration-300">View Certifications</Link>
                <Link to="/contact" className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition duration-300">Contact Me</Link>
            </div>
           </div>
        </div>
    )
}
