import { CiMail } from "react-icons/ci"
import { FaFacebook, FaInstagram, FaLongArrowAltRight, FaYoutube } from "react-icons/fa"

const Footer = () => {
    return (
        <footer className="w-full bg-neutral-950 text-neutral-200">
            {/* Top grid */}
            <div className="mx-auto w-full max-w-290 px-5 py-10">
                <div className="grid gap-10 md:grid-cols-4">
                    {/* Company */}
                    <div>
                        <h3 className="text-[14px] font-semibold tracking-wide text-neutral-100">
                            Company
                        </h3>

                        <p className="mt-4 text-[13px] leading-6 text-neutral-400">
                            Find location nearest to you:
                            <br />
                            <a href="#" className="text-neutral-200 underline underline-offset-4 hover:text-white">
                                See Our Stores
                            </a>
                        </p>

                        <div className="mt-5 space-y-2 text-[13px] text-neutral-300">
                            <p>+998 99 123 45 67</p>
                            <p className="text-neutral-400">hello@mail.com</p>
                        </div>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="text-[14px] font-semibold tracking-wide text-neutral-100">
                            Information
                        </h3>

                        <ul className="mt-4 space-y-3 text-[13px] text-neutral-400">
                            <li>
                                <a href="#" className="hover:text-white">My Account</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">LogIn</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">My Cart</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">Wishlist</a>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-[14px] font-semibold tracking-wide text-neutral-100">
                            Services
                        </h3>

                        <ul className="mt-4 space-y-3 text-[13px] text-neutral-400">
                            <li>
                                <a href="#" className="hover:text-white">About us</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">Careers</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">Delivery Information</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-white">Privacy Policy</a>
                            </li>
                        </ul>
                    </div>

                    {/* Subscribe */}
                    <div>
                        <h3 className="text-[14px] font-semibold tracking-wide text-neutral-100">
                            Subscribe
                        </h3>

                        <p className="mt-4 text-[13px] leading-6 text-neutral-400">
                            Enter your e-mail below to be the first to know about new
                            collections and product launches.
                        </p>

                        <form className="mt-5">
                            <div className="flex h-11 items-center rounded-full bg-white px-3">
                                <span className="mr-2 text-neutral-500" aria-hidden="true">
                                  <CiMail />
                                </span>
                                <input
                                    type="email"
                                    placeholder="Your Email"
                                    className="h-full flex-1 bg-transparent text-[13px] text-neutral-900 placeholder:text-neutral-500 outline-none"
                                />
                                <button
                                    type="button"
                                    aria-label="Submit"
                                    className="ml-2 grid h-8 w-10 place-items-center rounded-full bg-neutral-900 text-white hover:bg-neutral-800"
                                >
                                   <FaLongArrowAltRight />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Bottom row */}
                <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-6 md:flex-row">
                    <p className="text-[13px] text-neutral-400">©Company 2024</p>

                    <div className="flex items-center gap-4 text-neutral-300">
                        <a href="#" aria-label="Facebook" className="hover:text-white">
                            <FaFacebook />
                        </a>
                        <a href="#" aria-label="X" className="hover:text-white">
                            x
                        </a>
                        <a href="#" aria-label="Instagram" className="hover:text-white">
                            <FaInstagram />
                        </a>
                        <a href="#" aria-label="YouTube" className="hover:text-white">
                            <FaYoutube />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer