import { Mail, Phone, Instagram } from "lucide-react"
import { Logo } from "../assets/images"

const Footer = () => {
    return (
        <footer className="w-full py-10 mt-20">
            <div className="containers">

                <div className="bg-[#F9FFF6] rounded-[20px] px-20 py-16 pr-27 grid grid-cols-1 md:grid-cols-4 gap-x-10 gap-y-8">

                    <div className="space-y-6">
                        <img src={Logo} alt="Company Logo" className="w-51.75" />

                        <p className="text-sm text-gray-600 leading-relaxed max-w-xs">
                            Jl. Prof. DR. Satrio No.7, RT.3/RW.3, Karet Kuningan,
                            Kecamatan Setiabudi, Kota Jakarta Selatan,
                            Daerah Khusus Ibukota Jakarta 12950
                        </p>

                        <div className="flex gap-4 pt-2">
                            {[Mail, Phone, Instagram].map((Icon, i) => (
                                <div key={i} className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-[#8BAC3E] transition duration-300 hover:bg-[#8BAC3E] hover:text-white cursor-pointer">
                                    <Icon size={18} />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="font-semibold text-lg text-[#2E2E2E]">
                            Categories
                        </h3>
                        <ul className="space-y-4 text-gray-600">
                            <li>Cupcake</li>
                            <li>Pizza</li>
                            <li>Kebab</li>
                            <li>Salmon</li>
                            <li>Doughnut</li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h3 className="font-semibold text-lg text-[#2E2E2E]">
                            About Us
                        </h3>
                        <ul className="space-y-4 text-gray-600">
                            <li>About Us</li>
                            <li>FAQ</li>
                            <li>Report Problem</li>
                        </ul>
                    </div>

                    <div className="space-y-6 w-70">
                        <h3 className="font-semibold text-lg text-[#2E2E2E]">
                            Newsletter
                        </h3>

                        <p className="text-sm text-gray-600 max-w-xs">
                            Get now free 50% discount for all products on your first order
                        </p>

                        <div className="flex max-w-xs">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-5 py-2 rounded-l-full border-2 border-gray-300 bg-white focus:outline-none focus:border-[#8BAC3E]"
                            />
                            <button className="px-4 py-2 bg-[#8BAC3E] text-white cursor-pointer font-semibold rounded-r-full border-2 border-[#8BAC3E] transition-all duration-300 hover:bg-white hover:text-[#8BAC3E]">
                                SEND
                            </button>
                        </div>


                        <div className="space-y-3 text-gray-600 text-sm pt-2">
                            <div className="flex items-center gap-2">
                                <Mail size={16} className="text-[#8BAC3E]" />
                                <a href="email:elemesid@gmail.com">elemesid@gmail.com</a>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone size={16} className="text-[#8BAC3E]" />
                                <a href="tel:0888 1111 2222">0888 1111 2222</a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="text-center text-gray-500 text-sm mt-20">
                    © 2021 ELEMES ID. ALL RIGHTS RESERVED
                </div>

            </div>
        </footer>
    )
}

export default Footer
