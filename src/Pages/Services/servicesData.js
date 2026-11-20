import {
    BadgeCheck,
    Building2,
    Camera,
    Headphones,
    Laptop,
    MapPin,
    Monitor,
    Network,
    Wrench,
} from "lucide-react";

import laptopSalesImage from "../../assets/Our Services/Modern Laptop Sale Banner.png";
import desktopSolutionsImage from "../../assets/Our Services/Modern Desktop Solutions Promotional Banner.png";
import cctvSolutionsImage from "../../assets/Our Services/Complete CCTV Security Solutions.png";
import networkingSolutionsImage from "../../assets/Our Services/Real Tech Networking Solutions Offer.png";
import itSupportImage from "../../assets/Our Services/Modern IT Support Services Banner.png";
import corporateServiceImage from "../../assets/Our Services/Complete Corporate IT Solutions.png";

export const serviceHighlights = [
    {
        title: "Genuine Products",
        text: "Sourced through trusted channels with official warranty.",
        icon: BadgeCheck,
    },
    {
        title: "Expert Team",
        text: "Experienced technicians for sales, setup and repair.",
        icon: Wrench,
    },
    {
        title: "Local Support",
        text: "Showroom at GEC Circle, Chattogram with on-site service.",
        icon: MapPin,
    },
    {
        title: "After-Sales Care",
        text: "Responsive support after every purchase and installation.",
        icon: Headphones,
    },
];

export const serviceProcess = [
    {
        title: "Consultation",
        text: "Tell us what you need, your budget and any deadline. We listen first and suggest the right direction.",
    },
    {
        title: "Requirement Review",
        text: "We check your space, devices or workload and prepare a clear plan with options and costs.",
    },
    {
        title: "Setup & Delivery",
        text: "Our team supplies, installs and configures everything, keeping the work neat and tested.",
    },
    {
        title: "Handover & Support",
        text: "We explain how everything works and stay available for maintenance and future upgrades.",
    },
];

export const services = [
    {
        slug: "laptop-sales",
        name: "Laptop Sales",
        tagline: "Genuine laptops for work, study and gaming.",
        description:
            "Brand-new and exchange laptops from leading brands, backed by warranty and expert guidance. We help you pick the right machine for your budget and set it up before delivery.",
        overview: [
            "Whether you need a dependable machine for everyday office work, a powerful laptop for study and design, or a gaming laptop that keeps up with the latest titles, our team helps you choose the right model for your budget and workload.",
            "Every laptop we sell is sourced through trusted channels and comes with manufacturer warranty. We also handle setup, software installation and data migration so you can start using your new device from day one.",
        ],
        included: [
            "Brand-new laptops with official warranty",
            "EMI and exchange offers",
            "Free OS and basic software setup",
            "Data migration from your old device",
            "RAM, SSD and accessory upgrades",
            "After-sales service and support",
        ],
        idealFor: [
            "Students and freelancers",
            "Office and remote workers",
            "Designers and content creators",
            "Gamers and power users",
        ],
        brands: ["Dell", "HP", "Lenovo", "Asus", "Acer", "MSI", "Apple"],
        faqs: [
            {
                q: "Do the laptops come with warranty?",
                a: "Yes. Every brand-new laptop comes with official manufacturer warranty. The coverage period depends on the model, and our team will confirm it before you purchase.",
            },
            {
                q: "Can I exchange my old laptop?",
                a: "Yes. We offer exchange value based on the model and condition of your current device, which is adjusted against your new purchase.",
            },
            {
                q: "Is EMI available?",
                a: "EMI is available on eligible cards and selected models. Contact our showroom for the latest bank offers and monthly plans.",
            },
            {
                q: "Will you install Windows and software?",
                a: "Yes. We install the operating system and essential software, and we can migrate your files from the old device before handover.",
            },
        ],
        options: [
            {
                title: "New Laptops",
                description:
                    "Latest models for work, study and gaming.",
                points: [
                    "Brand-new sealed units",
                    "Official manufacturer warranty",
                    "Free basic setup",
                ],
            },
            {
                title: "Exchange & Upgrade",
                description:
                    "Trade in your old laptop and upgrade for less.",
                points: [
                    "Fair exchange valuation",
                    "RAM and SSD upgrades",
                    "Data transfer support",
                ],
            },
            {
                title: "EMI & Corporate Purchase",
                description:
                    "Flexible payment options for individuals and teams.",
                points: [
                    "Card EMI plans",
                    "Bulk corporate orders",
                    "Proper invoice and warranty documents",
                ],
            },
        ],
        icon: Laptop,
        image: laptopSalesImage,
    },
    {
        slug: "desktop-solutions",
        name: "Desktop Solutions",
        tagline: "Custom desktop PCs built for your needs.",
        description:
            "From everyday office PCs to high-performance gaming and design rigs, we build desktops with genuine components and clean cable management, delivered and set up at your desk.",
        overview: [
            "A desktop built around your work performs better and lasts longer than a generic box. We assemble office PCs, gaming rigs and creator workstations with carefully selected, genuine components.",
            "From component selection and assembly to cable management, software setup and delivery, we handle the complete build so your system is ready to use when it reaches your desk.",
        ],
        included: [
            "Custom builds for office, gaming and design",
            "Genuine components only",
            "Professional cable management",
            "Windows and driver installation",
            "Home and office delivery with setup",
            "Upgrade and maintenance support",
        ],
        idealFor: [
            "Corporate workstations",
            "Gaming setups",
            "Video editing and design",
            "Home and student use",
        ],
        brands: ["Intel", "AMD", "Asus", "MSI", "Gigabyte", "Corsair"],
        faqs: [
            {
                q: "Can you build a PC within my budget?",
                a: "Yes. Share your budget and workload, and we will prepare a balanced configuration that gets the best performance for the money.",
            },
            {
                q: "Are the components genuine?",
                a: "Yes. We use genuine components from reputable brands and provide warranty support for the parts we supply.",
            },
            {
                q: "Do you deliver and set up the PC?",
                a: "Yes. We deliver assembled systems to your home or office, connect them and verify that everything is working before handover.",
            },
            {
                q: "Can I upgrade my existing desktop?",
                a: "Yes. We can upgrade RAM, storage, graphics and other components depending on your current system.",
            },
        ],
        options: [
            {
                title: "Office PCs",
                description:
                    "Reliable everyday systems for teams and home offices.",
                points: [
                    "Stable configurations",
                    "Quiet operation",
                    "Warranty-backed parts",
                ],
            },
            {
                title: "Gaming & Creator Rigs",
                description:
                    "High-performance builds for games, editing and 3D work.",
                points: [
                    "Performance tuning",
                    "Cooling and airflow planning",
                    "GPU and storage options",
                ],
            },
            {
                title: "Custom Build",
                description:
                    "Tell us your workload and we design around it.",
                points: [
                    "Component consultation",
                    "Assembly and testing",
                    "Clean cable management",
                ],
            },
        ],
        icon: Monitor,
        image: desktopSolutionsImage,
    },
    {
        slug: "cctv-solutions",
        name: "CCTV Solutions",
        tagline: "Reliable surveillance for home and business.",
        description:
            "HD and IP camera systems designed around your space, with professional installation and mobile monitoring so you can check in from anywhere, anytime.",
        overview: [
            "From a single camera for a small shop to a multi-camera IP system for a corporate floor, we design surveillance that covers the right areas without unnecessary cost.",
            "Our team handles camera selection, cabling, recorder configuration and mobile viewing setup, then stays available for maintenance so your system keeps recording when it matters.",
        ],
        included: [
            "HD and IP camera systems",
            "DVR and NVR configuration",
            "Remote monitoring on mobile",
            "Neat cabling and installation",
            "Power and network planning",
            "Maintenance and support",
        ],
        idealFor: [
            "Homes and apartments",
            "Shops and showrooms",
            "Offices and factories",
            "Warehouses and godowns",
        ],
        brands: [
            "Hikvision",
            "Dahua",
            "Uniview",
            "CP Plus",
            "Ezviz",
            "TP-Link",
        ],
        faqs: [
            {
                q: "How many cameras do I need?",
                a: "It depends on the area and the points you want to cover. We review your site and recommend the minimum number of cameras for complete coverage.",
            },
            {
                q: "Can I watch the cameras on my phone?",
                a: "Yes. We configure the mobile app so you can view live and recorded footage from anywhere with an internet connection.",
            },
            {
                q: "Do you handle installation and cabling?",
                a: "Yes. Our team installs cameras, routes cabling neatly, configures the recorder and tests the full system before handover.",
            },
            {
                q: "What happens if a camera stops working?",
                a: "We provide maintenance support and can visit your site to diagnose and fix hardware, wiring or configuration issues.",
            },
        ],
        options: [
            {
                title: "Home & Shop",
                description:
                    "Affordable coverage for homes and small businesses.",
                points: [
                    "2 to 8 camera setups",
                    "Mobile viewing",
                    "Simple installation",
                ],
            },
            {
                title: "Office & Corporate",
                description:
                    "Organized surveillance for offices and commercial floors.",
                points: [
                    "Multi-camera coverage",
                    "Centralized recording",
                    "Access for multiple users",
                ],
            },
            {
                title: "Enterprise IP",
                description:
                    "Scalable IP systems for large premises.",
                points: [
                    "High-resolution IP cameras",
                    "Network video recorders",
                    "Expansion-ready design",
                ],
            },
        ],
        icon: Camera,
        image: cctvSolutionsImage,
    },
    {
        slug: "networking-solutions",
        name: "Networking Solutions",
        tagline: "Fast, stable connectivity for every space.",
        description:
            "We plan, install and maintain home and office networks — from router and switch configuration to structured cabling — so your connection stays fast and reliable.",
        overview: [
            "Slow Wi-Fi, dead zones and messy cabling cost time every day. We plan and install home and office networks that deliver stable coverage where your people actually work.",
            "From router and switch configuration to structured cabling and access point placement, everything is set up, labelled and tested so troubleshooting later is simple.",
        ],
        included: [
            "Router and switch configuration",
            "Structured cabling and patching",
            "Wi-Fi coverage planning",
            "Basic firewall and security setup",
            "Bandwidth and performance tuning",
            "On-site troubleshooting",
        ],
        idealFor: [
            "Homes and apartments",
            "Offices and coworking spaces",
            "Restaurants and retail",
            "Factories and warehouses",
        ],
        brands: [
            "TP-Link",
            "Cisco",
            "MikroTik",
            "Ubiquiti",
            "D-Link",
            "Netgear",
        ],
        faqs: [
            {
                q: "Do you provide LAN cabling?",
                a: "Yes. We handle structured cabling, faceplates, patch panels and neat routing for offices and homes.",
            },
            {
                q: "Can you fix weak Wi-Fi coverage?",
                a: "Yes. We survey the space, relocate or add access points and tune channels so coverage reaches the areas you need.",
            },
            {
                q: "Do you support office networks?",
                a: "Yes. We design and maintain networks for offices, shops, restaurants and small industrial sites.",
            },
            {
                q: "Is annual maintenance available?",
                a: "Yes. We offer maintenance plans that include periodic checks and priority support for network issues.",
            },
        ],
        options: [
            {
                title: "Home Wi-Fi",
                description:
                    "Smooth coverage for everyday streaming and work.",
                points: [
                    "Router setup",
                    "Dead zone fixes",
                    "Device configuration",
                ],
            },
            {
                title: "Office LAN",
                description:
                    "Reliable wired and wireless networks for teams.",
                points: [
                    "Structured cabling",
                    "Switch and access point setup",
                    "Printer and shared drive access",
                ],
            },
            {
                title: "Enterprise Network",
                description:
                    "Scalable infrastructure for larger operations.",
                points: [
                    "Network planning",
                    "VLAN and security basics",
                    "Monitoring and maintenance",
                ],
            },
        ],
        icon: Network,
        image: networkingSolutionsImage,
    },
    {
        slug: "it-support-service",
        name: "IT Support Service",
        tagline: "Expert support that keeps you running.",
        description:
            "Fast diagnosis and repair for hardware and software issues, with annual maintenance options that keep your devices healthy and your work uninterrupted.",
        overview: [
            "When a device stops working, every hour matters. Our technicians diagnose hardware and software problems quickly and explain your options clearly before any repair.",
            "For homes and businesses that want fewer surprises, our maintenance plans include regular checkups, priority support and help with backups and updates.",
        ],
        included: [
            "Hardware and software troubleshooting",
            "OS installation and virus removal",
            "Data backup and recovery",
            "Annual maintenance contracts",
            "Remote and on-site support",
            "Upgrade and performance advice",
        ],
        idealFor: [
            "Home users",
            "Small businesses",
            "Schools and coaching centers",
            "Offices without in-house IT",
        ],
        brands: ["Dell", "HP", "Lenovo", "Asus", "Acer", "Apple"],
        faqs: [
            {
                q: "Do you repair out-of-warranty devices?",
                a: "Yes. We service both in-warranty and out-of-warranty devices, and we will explain the estimated cost before starting any work.",
            },
            {
                q: "Do you offer annual maintenance?",
                a: "Yes. Our AMC plans cover scheduled checkups and priority support for individuals and organizations.",
            },
            {
                q: "Can you recover my data?",
                a: "In many cases, yes. We attempt recovery from failed drives and help set up regular backups to prevent future loss.",
            },
            {
                q: "Is remote support available?",
                a: "Yes. For software issues we can often connect remotely and resolve the problem without a site visit.",
            },
        ],
        options: [
            {
                title: "One-Time Repair",
                description:
                    "Quick diagnosis and repair for a single device.",
                points: [
                    "Hardware checkup",
                    "Software cleanup",
                    "Clear cost estimate",
                ],
            },
            {
                title: "Annual Maintenance",
                description:
                    "Ongoing care for home or office devices.",
                points: [
                    "Scheduled checkups",
                    "Priority support",
                    "Backup guidance",
                ],
            },
            {
                title: "Remote Support",
                description:
                    "Software help without leaving your desk.",
                points: [
                    "Fast remote sessions",
                    "Software and driver fixes",
                    "Follow-up guidance",
                ],
            },
        ],
        icon: Wrench,
        image: itSupportImage,
    },
    {
        slug: "corporate-service",
        name: "Corporate Service",
        tagline: "Complete IT for corporate teams.",
        description:
            "End-to-end IT for organizations — bulk procurement, office network and server setup, and dedicated account support under one reliable partner.",
        overview: [
            "Managing IT across a team is easier with one accountable partner. We supply, configure and maintain the devices and infrastructure your organization depends on.",
            "From bulk laptop and desktop procurement to office networking, servers and annual maintenance, our corporate team plans around your headcount, budget and growth.",
        ],
        included: [
            "Bulk hardware procurement",
            "Asset planning and configuration",
            "Office network and server setup",
            "Software and email licensing guidance",
            "Annual maintenance contracts",
            "Dedicated account support",
        ],
        idealFor: [
            "Corporate offices",
            "Banks and financial teams",
            "Schools and training centers",
            "Factories and branches",
        ],
        brands: [
            "Dell",
            "HP",
            "Lenovo",
            "Cisco",
            "Fortinet",
            "Microsoft 365",
        ],
        faqs: [
            {
                q: "Can you supply in bulk?",
                a: "Yes. We handle bulk orders for laptops, desktops, monitors, networking equipment and accessories with proper documentation.",
            },
            {
                q: "Do you provide AMC for offices?",
                a: "Yes. Corporate AMC plans include scheduled maintenance, priority response and reporting for your IT assets.",
            },
            {
                q: "Can you set up our office network?",
                a: "Yes. We plan and install office networks including cabling, Wi-Fi, switches, routers and basic server setup.",
            },
            {
                q: "Do you support multiple branches?",
                a: "We can support multi-branch organizations with centralized purchasing and coordinated on-site service. Talk to our team about your locations.",
            },
        ],
        options: [
            {
                title: "Procurement",
                description:
                    "Bulk hardware supply with proper documentation.",
                points: [
                    "Laptops and desktops",
                    "Monitors and accessories",
                    "Delivery and configuration",
                ],
            },
            {
                title: "Corporate AMC",
                description:
                    "Planned maintenance for your entire IT fleet.",
                points: [
                    "Scheduled servicing",
                    "Priority response",
                    "Asset reporting",
                ],
            },
            {
                title: "IT Infrastructure",
                description:
                    "Networks, servers and software for your office.",
                points: [
                    "Network and Wi-Fi setup",
                    "Server configuration",
                    "Licensing guidance",
                ],
            },
        ],
        icon: Building2,
        image: corporateServiceImage,
    },
];

export const getService = (slug) =>
    services.find((service) => service.slug === slug);
