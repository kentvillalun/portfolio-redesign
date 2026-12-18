import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

export const SectionHeader = ({
  sectionName,
  subtitle,
  useArrow = true,
  action,
  actionLabel = "View all",
}) => {
  return (
    <header className="flex items-start justify-between w-full pb-4 border-b border-line">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold text-[20px]">{sectionName}</h3>
        <p className="text-muted text-[14px]">{subtitle}</p>
      </div>
      <button className="flex items-center gap-1 text-muted hover:text-text transition-all ease-in-out duration-150 hover:cursor-pointer mt-1" onClick={action}>
        <div className="text-[13px]">{actionLabel}</div>
        {useArrow && <ArrowRightIcon size={14} />}
      </button>
    </header>
  );
};
