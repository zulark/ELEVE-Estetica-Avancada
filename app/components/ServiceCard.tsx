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
        <div className="rounded-md shadow-sm">
            <img src={icon} alt={title} className="mb-4" />
            <div className="p-4">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-gray-600">{description}</p>
                <div className="mt-4 flex flex-col gap-1 text-sm">
                    {duration && <span className="text-gray-500">{duration} minutos</span>}
                    {duration_min && duration_max && (
                        <span className="text-gray-500">
                            {duration_min} - {duration_max} minutos
                        </span>
                    )}
                    <span className="text-xl font-medium text-green-600">A partir de: {price}</span>
                </div>
            </div>

        </div>
    );
}