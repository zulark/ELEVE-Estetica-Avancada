export type CrewProps = {
    id: number,
    name: string,
    role: string,
    description: string,
    icon: string
};

export function CrewCard({ name, role, description, icon }: CrewProps) {
    return (
        <div className="shadow-sm">
            <img src={icon} alt={name} />
            <div className="p4">
                <h3 className="text-xl font-semibold">{name}</h3>
                <span className="text-sm">{role}</span>
                <p className="mt-2 text-gray-600">{description}</p>
            </div>
        </div>
    )
}