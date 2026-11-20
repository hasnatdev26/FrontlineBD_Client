const ServiceImage = ({ service, iconSize = 44 }) => {
    if (service.image) {
        return (
            <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-contain"
            />
        );
    }

    const Icon = service.icon;

    return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFF6FF] to-[#F8FAFC]">
            <Icon
                size={iconSize}
                strokeWidth={1.4}
                className="text-[#2563EB]"
                aria-hidden="true"
            />
        </div>
    );
};

export default ServiceImage;
