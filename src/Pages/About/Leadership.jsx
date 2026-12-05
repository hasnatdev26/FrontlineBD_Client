import { Mail, Phone } from "lucide-react";
import riadPhoto from "../../assets/About/image1.jpg";
import hasmatPhoto from "../../assets/About/iamge2.jpg";

const partners = [
    {
        name: "Md. Riad Morshed",
        role: "Managing Partner",
        phone: "+8801815814145",
        email: "riad@frontlinebd.net",
        image: riadPhoto,
        bio: "Md. Riad Morshed is the visionary behind Front Line BD. With over a decade of experience in business management, he oversees the strategic direction of the company, ensuring innovation and customer satisfaction remain at the core of our operations. His leadership inspires the team to maintain high standards and continually improve.",
    },
    {
        name: "Md. Hasmat Ullah",
        role: "Managing Partner",
        phone: "+8801830226281",
        email: "hasmat@frontlinebd.net",
        image: hasmatPhoto,
        bio: "Md. Hasmat Ullah is a founder and Managing Partner of Front Line BD. He brings strong experience in business development and client relationship management, and supports communication with corporate partners and clients. His proactive approach and commitment to excellence contribute to the company’s growth and long-term partnerships.",
    },
];

const Leadership = () => (
    <section className="w-full bg-gray-50">
        <div className="mx-auto w-full max-w-7xl px-3 py-10 sm:px-4 sm:py-12 md:px-6 md:py-14 lg:px-0">
            <div className="mb-7 max-w-2xl sm:mb-9">
                <span className="mb-3 inline-flex bg-[#2563EB] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Our Leadership
                </span>
                <h2 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl md:text-4xl">
                    Meet Our Managing Partners
                </h2>
                <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
                    The people guiding Front Line BD’s partnerships and direction.
                </p>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-7">
                {partners.map((partner) => (
                    <article key={partner.email} className="min-w-0 overflow-hidden border border-gray-200 bg-white shadow-sm">
                        <div className="grid h-full min-w-0 grid-cols-1 sm:grid-cols-[minmax(180px,0.8fr)_minmax(0,1.2fr)]">
                            <div className="h-72 overflow-hidden bg-gray-100 sm:h-[340px]">
                                <img
                                    src={partner.image}
                                    alt={partner.name}
                                    className="h-full w-full object-contain object-center sm:object-cover"
                                    loading="lazy"
                                />
                            </div>
                            <div className="flex min-w-0 flex-col p-4 sm:p-5 lg:p-6">
                                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2563EB]">
                                    {partner.role}
                                </p>
                                <h3 className="mt-2 break-words text-xl font-bold text-gray-900 sm:text-2xl">
                                    {partner.name}
                                </h3>
                                <p className="mt-4 flex-1 text-xs leading-5 text-gray-600 sm:text-sm sm:leading-6">
                                    {partner.bio}
                                </p>
                                <div className="mt-5 flex min-w-0 flex-col gap-3 border-t border-gray-100 pt-4 text-xs sm:text-sm">
                                    <a className="flex items-center gap-2 text-gray-700 transition-colors hover:text-[#2563EB]" href={`tel:${partner.phone}`}>
                                        <Phone size={16} aria-hidden="true" />
                                        <span>{partner.phone}</span>
                                    </a>
                                    <a className="flex items-center gap-2 break-all text-gray-700 transition-colors hover:text-[#2563EB]" href={`mailto:${partner.email}`}>
                                        <Mail size={16} aria-hidden="true" />
                                        <span>{partner.email}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    </section>
);

export default Leadership;
