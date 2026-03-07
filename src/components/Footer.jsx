import { GrLinkedin } from "react-icons/gr";
export default function Footer() {
    return(
        <footer className="py-9 px-10 bg-gray-200">
            <div className="font-sans text-sm grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 py-8 border-t-2 border-amber-900">
                <div className="flex flex-col gap-2 p-4">
                    <h1 className="font-semibold text-[17px]">Phone</h1>
                    <p className="text-gray-600">+234 916 821 1770</p>
                </div>
                <div className="flex flex-col gap-2 p-4">
                    <h1 className="font-semibold text-[17px]">Email</h1>
                    <a href="mailto:odoemenamdavid7@gmail.com" className="text-gray-600">odoemenamdavid7@gmail.com</a>
                </div>
                <div className="flex flex-col gap-2 p-4">
                    <h1 className="font-semibold text-[17px]">Connect With Me</h1>
                    <div className="flex items-center gap-4">
                    <a href="https://www.linkedin.com/in/david-odoemenam-889022368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="text-blue-800 text-3xl flex items-center gap-2 hover:underline"><GrLinkedin /><span className="text-sm">David Odoemenam</span></a>
                    <a href=""/>
                    </div>
                </div>
                <div className="flex gap-2 pt-4 pb-3 px-4">
                    <h1> &copy;{new Date().getFullYear()} By David Odoemenam</h1>

                </div>
            </div>
        </footer>
    )
}