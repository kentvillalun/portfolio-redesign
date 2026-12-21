

export const PageHeader = ({ title, subtitle, action, withBorder = true }) => {

    return (
        <header data-intro className={`${withBorder ? "border-b border-line" : ""} flex items-start justify-between w-full pb-4 gap-1 flex-row`}>
            <div className="flex flex-col gap-1">
             <h1 className="font-semibold text-[24px]">{title}</h1>
                <div className="text-muted text-[14px]">{subtitle}</div>
            </div>
            <div className="flex items-start">
                {action}
            </div>
        </header>
    )
}