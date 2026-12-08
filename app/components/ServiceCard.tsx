
export type ServiceProps = {
    id: string,
    title: string,
    description: string,
    duration?: string,
    duration_min?: string,
    duration_max?: string,
    price: string,
    icon: string,
};

export function ServiceCard({ title, description, price, icon, duration, duration_min, duration_max }: ServiceProps) {
    return (
        <div className="group overflow-hidden">

            <div className="aspect-4/3 overflow-hidden bg-[#EAE6DE]">
                <img
                    src={icon}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
            </div>

            <div className="flex flex-col py-6 sm:py-7">
                <h3 className="font-cormorant text-2xl font-semibold text-[#39372F]">
                    {title}
                </h3>

                <p className="mt-3 min-h-16 text-sm leading-7 text-[#858078]">
                    {description}
                </p>

                <div className="mt-6 flex flex-col gap-2 border-t border-[#EAE5DC] pt-5 text-xs text-[#928B80]">
                    {duration && <span>{duration} minutos</span>}
                    {duration_min && duration_max && (
                        <span>{duration_min} – {duration_max} minutos</span>
                    )}

                    <span className="mt-2 font-medium text-[#827052]">
                        <span className="mr-1 text-sm uppercase">
                            A partir de
                        </span>
                        <span className="font-cormorant text-xl font-semibold">
                            {price}
                        </span>
                    </span>
                </div>
            </div>

        </div>
    );
}
