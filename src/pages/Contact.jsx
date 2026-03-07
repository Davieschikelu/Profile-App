import { GrLinkedin } from "react-icons/gr";
export default function Contact() {
    return(
        <div className="p-4 md:p-4 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-4 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
                    <p className="text-gray-600 mb-4">Feel free to reach out for collaborations, inquiries, or just a friendly chat!</p>
                    <form id='form1' action="mailto:odoemenamdavid7@gmail.com" method="post" enctype="text/plain">
                        <input type="text" placeholder="Your Name" className="w-full p-3 mb-4 border border-gray-300 rounded" />
                        <input type="email" placeholder="Your Email" className="w-full p-3 mb-4 border border-gray-300 rounded" />
                        <textarea placeholder="Your Message" className="w-full p-3 mb-4 border border-gray-300 rounded h-32"></textarea>
                        <button type="submit" form="form1" className="bg-amber-600 text-white px-6 py-3 rounded hover:bg-amber-700 transition duration-300">Send Message</button>
                    </form>
                </div>

                <div className="bg-white p-4 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
                    <p className="text-gray-600 mb-2"><strong>LinkedIn:</strong>
                    <a href="https://www.linkedin.com/in/david-odoemenam-889022368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="text-blue-800 text-md gap-2">David Odoemenam</a>
                    </p>
                    <p className="text-gray-600 mb-2"><strong>Email:</strong>
                        <a href="mailto:odoemenamdavid7@gmail.com" className="text-amber-600 hover:underline md:text-sm text-[12px]">
                            odoemenamdavid7@gmail.com
                        </a>
                    </p>
                    <p className="text-gray-600 mb-2"><strong>Phone:</strong> +234 916 821 1770</p>
                    <p className="text-gray-600 mb-2"><strong>Location:</strong> Abuja, Nigeria</p>

            </div>
        </div>

        </div>
    )
}