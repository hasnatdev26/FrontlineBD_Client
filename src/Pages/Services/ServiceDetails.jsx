import {
    ArrowRight,
    CheckCircle2,
    ChevronDown,
    Phone,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ServiceImage from "./ServiceImage";
import {
    getService,
    serviceHighlights,
    serviceProcess,
    services,
} from "./servicesData";

const SectionHeading = ({ title, text }) => (
    <div className="mb-5">
        <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            {title}
        </h2>

        {text && (
            <p className="mt-1 text-sm text-gray-500">{text}</p>
        )}
    </div>
);

const ServiceDetails = () => {
    const { slug } = useParams();
    const service = getService(slug);

    if (!service) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    Service not found
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    The service you are looking for does not exist.
                </p>

                <Link
                    to="/"
                    className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-[6px] bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8]"
                >
                    Back to Home
                </Link>
            </main>
        );
    }

    const Icon = service.icon;
    const isCorporateService = service.slug === "corporate-service";
    const phoneNumber = isCorporateService ? "01819940240" : "01972129139";
    const phoneDisplay = isCorporateService ? "01819-940240" : "01972-129139";

    const relatedServices = services
        .filter((item) => item.slug !== service.slug)
        .slice(0, 3);

    return (
        <main className="min-h-screen bg-white pb-16">
            <section className="px-4 pt-8">
                <div className="mx-auto max-w-7xl">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-2 text-xs text-gray-500 sm:text-sm"
                    >
                        <Link
                            to="/"
                            className="font-medium transition-colors duration-200 hover:text-[#2563EB]"
                        >
                            Home
                        </Link>
                        <span>→</span>
                        <span className="font-medium">Services</span>
                        <span>→</span>
                        <span className="font-medium text-gray-800">
                            {service.name}
                        </span>
                    </nav>

                    <div className="mt-6 grid gap-8 md:grid-cols-2">
                        <div className="overflow-hidden rounded-[8px] border border-gray-200">
                            <div className="aspect-[16/9] w-full">
                                <ServiceImage
                                    service={service}
                                    iconSize={64}
                                />
                            </div>
                        </div>

                        <div>
                            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
                                <Icon size={16} strokeWidth={1.8} />
                                Service
                            </span>

                            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                                {service.name}
                            </h1>

                            <p className="mt-1 text-sm font-medium text-gray-600 sm:text-base">
                                {service.tagline}
                            </p>

                            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                                {service.description}
                            </p>

                            <div className="mt-7 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                                <Link
                                    to="/contact-us"
                                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] bg-[#2563EB] px-2 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] sm:px-4 sm:text-sm"
                                >
                                    Request a Quote
                                    <ArrowRight
                                        size={15}
                                        className="shrink-0"
                                    />
                                </Link>

                                <a
                                    href={`tel:${phoneNumber}`}
                                    className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] border border-[#2563EB] px-2 py-2.5 text-xs font-semibold text-[#2563EB] transition-colors duration-200 hover:bg-[#EFF6FF] sm:px-4 sm:text-sm"
                                >
                                    <Phone
                                        size={15}
                                        className="shrink-0"
                                    />
                                    Call {phoneDisplay}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
                        {serviceHighlights.map((item) => {
                            const HighlightIcon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-[8px] border border-gray-200 bg-white p-4"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#2563EB]">
                                        <HighlightIcon
                                            size={19}
                                            strokeWidth={1.8}
                                        />
                                    </span>

                                    <p className="mt-3 text-sm font-semibold text-gray-900">
                                        {item.title}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        {item.text}
                                    </p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px]">
                        <div>
                            <SectionHeading title="Overview" />

                            <div className="space-y-4 text-sm leading-7 text-gray-600 sm:text-base">
                                {service.overview.map((paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                ))}
                            </div>
                        </div>

                        <aside className="rounded-[8px] border border-gray-200 bg-gray-50 p-5">
                            <h3 className="text-base font-semibold text-gray-900">
                                Talk to an expert
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-gray-500">
                                Not sure what you need? Our team will
                                guide you through the options.
                            </p>

                            <div className="mt-4 space-y-3 text-sm text-gray-600">
                                <a
                                    href={`tel:${phoneNumber}`}
                                    className="flex items-center gap-2 font-medium transition-colors duration-200 hover:text-[#2563EB]"
                                >
                                    <Phone
                                        size={15}
                                        className="text-[#2563EB]"
                                    />
                                    {phoneDisplay}
                                </a>

                                <p className="leading-6">
                                    Shop#22-23, 1st Floor, Central
                                    Shopping Complex, GEC Circle,
                                    Chattogram
                                </p>

                                <a
                                    href="mailto:info@rtsbd.com"
                                    className="font-medium transition-colors duration-200 hover:text-[#2563EB]"
                                >
                                    info@rtsbd.com
                                </a>
                            </div>

                            <Link
                                to="/contact-us"
                                className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-[6px] bg-[#2563EB] px-3 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8]"
                            >
                                Contact Us
                                <ArrowRight size={15} />
                            </Link>
                        </aside>
                    </div>

                    <div className="mt-12">
                        <SectionHeading
                            title="What's Included"
                            text={`Everything covered under our ${service.name.toLowerCase()} service.`}
                        />

                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {service.included.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-2.5 rounded-[8px] border border-gray-200 bg-white p-4 text-sm text-gray-700"
                                >
                                    <CheckCircle2
                                        size={17}
                                        strokeWidth={1.8}
                                        className="mt-0.5 shrink-0 text-[#2563EB]"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <SectionHeading
                            title="How It Works"
                            text="A simple, transparent process from first call to after-sales support."
                        />

                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {serviceProcess.map((step, index) => (
                                <div
                                    key={step.title}
                                    className="rounded-[8px] border border-gray-200 bg-white p-4"
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-[#2563EB] text-sm font-bold text-white">
                                        {index + 1}
                                    </span>

                                    <p className="mt-3 text-sm font-semibold text-gray-900">
                                        {step.title}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        {step.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <SectionHeading
                            title="Packages & Options"
                            text="Choose the option that fits your requirement — pricing is shared after a quick consultation."
                        />

                        <div className="grid gap-4 md:grid-cols-3">
                            {service.options.map((option, index) => (
                                <div
                                    key={option.title}
                                    className={`flex flex-col rounded-[8px] border bg-white p-5 ${
                                        index === 1
                                            ? "border-[#2563EB] shadow-md"
                                            : "border-gray-200"
                                    }`}
                                >
                                    {index === 1 && (
                                        <span className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#2563EB]">
                                            Most Popular
                                        </span>
                                    )}

                                    <h3 className="text-base font-semibold text-gray-900">
                                        {option.title}
                                    </h3>

                                    <p className="mt-1 text-sm leading-6 text-gray-500">
                                        {option.description}
                                    </p>

                                    <ul className="mt-4 flex-1 space-y-2">
                                        {option.points.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-2 text-sm text-gray-600"
                                            >
                                                <CheckCircle2
                                                    size={16}
                                                    strokeWidth={1.8}
                                                    className="mt-0.5 shrink-0 text-[#2563EB]"
                                                />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>

                                    <Link
                                        to="/contact-us"
                                        className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-[#2563EB] px-3 py-2 text-sm font-semibold text-[#2563EB] transition-colors duration-200 hover:bg-[#EFF6FF]"
                                    >
                                        Request Quote
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 grid gap-4 md:grid-cols-2">
                        <div className="rounded-[8px] border border-gray-200 bg-white p-5">
                            <h3 className="text-base font-semibold text-gray-900">
                                Ideal For
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                This service works well for:
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {service.idealFor.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-[6px] bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#1E40AF]"
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-[8px] border border-gray-200 bg-white p-5">
                            <h3 className="text-base font-semibold text-gray-900">
                                Brands We Support
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                We work with trusted names in the industry.
                            </p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {service.brands.map((brand) => (
                                    <span
                                        key={brand}
                                        className="rounded-[6px] border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700"
                                    >
                                        {brand}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12">
                        <SectionHeading
                            title="Frequently Asked Questions"
                            text="Quick answers to the questions we hear most often."
                        />

                        <div className="space-y-3">
                            {service.faqs.map((faq) => (
                                <details
                                    key={faq.q}
                                    className="group rounded-[8px] border border-gray-200 bg-white"
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                                        {faq.q}
                                        <ChevronDown
                                            size={18}
                                            strokeWidth={2}
                                            className="shrink-0 text-[#2563EB] transition-transform duration-200 group-open:rotate-180"
                                        />
                                    </summary>

                                    <p className="px-4 pb-4 text-sm leading-7 text-gray-600">
                                        {faq.a}
                                    </p>
                                </details>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12">
                        <SectionHeading
                            title="Other Services"
                            text="Explore more ways we can help you."
                        />

                        <div className="grid gap-4 sm:grid-cols-3">
                            {relatedServices.map((item) => (
                                <Link
                                    key={item.slug}
                                    to={`/services/${item.slug}`}
                                    className="group overflow-hidden rounded-[8px] border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-md"
                                >
                                    <div className="aspect-[16/9] w-full overflow-hidden">
                                        <ServiceImage
                                            service={item}
                                            iconSize={36}
                                        />
                                    </div>

                                    <div className="p-3">
                                        <p className="text-sm font-semibold text-gray-900">
                                            {item.name}
                                        </p>

                                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                                            View Details
                                            <ArrowRight size={13} />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 rounded-[8px] bg-[#2563EB] px-6 py-8 text-white sm:px-10">
                        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h2 className="text-xl font-bold sm:text-2xl">
                                    Need help with {service.name}?
                                </h2>

                                <p className="mt-2 max-w-xl text-sm leading-6 text-blue-100">
                                    Talk to our team at GEC Circle,
                                    Chattogram. We will review your
                                    requirement and share clear
                                    options and pricing.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <Link
                                    to="/contact-us"
                                    className="inline-flex items-center justify-center rounded-[6px] bg-white px-4 py-2.5 text-sm font-semibold text-[#2563EB] transition-colors duration-200 hover:bg-blue-50"
                                >
                                    Contact Us
                                </Link>

                                <a
                                    href={`tel:${phoneNumber}`}
                                    className="inline-flex items-center justify-center gap-1.5 rounded-[6px] border border-white/60 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/10"
                                >
                                    <Phone size={15} />
                                    Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ServiceDetails;
