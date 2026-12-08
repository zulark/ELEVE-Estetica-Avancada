
export type CrewProps = {
    id: number,
    name: string,
    role: string,
    description: string,
    icon: string
  };
  
  export function CrewCard({ name, role, description, icon }: CrewProps) {
    return (
      <div className="group flex flex-col overflow-hidden border border-line bg-ivory transition-all duration-500 hover:border-caramel/40">
  
        <div className="aspect-4/5 overflow-hidden bg-sand">
          <img
            src={icon}
            alt={name}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
  
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-caramel">
            {role}
          </span>
  
          <h3 className="mt-3 font-cormorant text-3xl font-medium text-[#39372F]">
            {name}
          </h3>
  
          <p className="mt-3 text-sm leading-7 text-muted">
            {description}
          </p>
        </div>
  
      </div>
    )
  }
  