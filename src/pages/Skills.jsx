export default function Skills() {
    return(
        <div className="bg-white p-6 rounded-lg shadow-md mx-4 mb-4 flex flex-col items-center">
             <h2 className="text-2xl lg:text-4xl font-bold mb-4 text-center">Skills</h2>
                <p className="text-sm lg:text-xl text-gray-700 mb-2">Here are some of the skills I have acquired:</p>
                <ul className="list-disc list-inside text-sm lg:text-xl text-gray-700">
                    <li>JavaScript, React, Node.js</li>
                    <li>HTML, CSS, Tailwind CSS, Bootstrap</li>
                    <li>Responsive Web Design</li>
                </ul>
        </div>
    )
}