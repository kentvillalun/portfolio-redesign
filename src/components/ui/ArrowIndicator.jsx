import { ArrowRightIcon } from "@phosphor-icons/react/ssr";

export const ArrowIndicator = ({ className = "" }) => {
  return (
    <ArrowRightIcon size={14}
      className={`inline-block ml-1 opacity-0 transition-all ease-gentle duration-200 group-hover:opacity-100 transform group-hover:translate-x-1 group-active:opacity-100 group-active:translate-x-1  group-focus-visible:opacity-100 group-focus-visible:translate-x-1 ${className}`}
    />
  );
};
