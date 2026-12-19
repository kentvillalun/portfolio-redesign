import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

export const SectionHeader = ({
  sectionName,
  subtitle,
  useArrow = true,
  action,
  actionLabel = "View all",
  isAction = true,
}) => {
  return (
    <header className="flex items-start justify-between w-full pb-4 border-b border-line gap-1 flex-col">
      <h3 className="font-semibold text-[20px]">{sectionName}</h3>
      <div className="flex flex-row items-center justify-between w-full">
        <p className={`text-muted text-[14px] ${isAction ? "max-w-65 md:max-w-lg" : "w-full"}`}>
          {subtitle}
        </p>

        {isAction && (
          <button
            className="flex items-center gap-1 text-muted hover:text-text transition-all ease-in-out duration-150 hover:cursor-pointer"
            onClick={action}
          >
            <div className="text-[13px]">{actionLabel}</div>
            {useArrow && <ArrowRightIcon size={14} />}
          </button>
        )}
      </div>
    </header>
  );
};
