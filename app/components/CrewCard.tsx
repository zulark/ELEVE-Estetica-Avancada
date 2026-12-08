
export type CrewProps = {
    id: number,
    name: string,
    role: string,
    description: string,
    icon: string
  };
  
  export function CrewCard({ name, role, description, icon }: CrewProps) {
    return (
      <div className="group flex flex-col overflow-hidden border border-[#E8E3DA] bg-[#FDFCF9] transition-all duration-500 hover:border-[#C8B99F]">
  
        <div className="aspect-4/5 overflow-hidden bg-[#EAE6DE]">
          <img
            src={icon}
            alt={name}
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
  
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A18E72]">
            {role}
          </span>
  
          <h3 className="mt-3 font-cormorant text-3xl font-medium text-[#39372F]">
            {name}
          </h3>
  
          <p className="mt-3 text-sm leading-7 text-[#858078]">
            {description}
          </p>
        </div>
  
      </div>
    )
  }
  