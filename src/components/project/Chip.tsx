interface ChipProps {
  label: string;
  color: string;
}

const colorClasses: Record<string, { bg: string; text: string }> = {
  bluePrimary: {
    bg: "bg-bluePrimary",
    text: "text-bluePrimary",
  },
  orangeAccent: {
    bg: "bg-orangeAccent",
    text: "text-orangeAccent",
  },
};

const Chip = ({ label, color }: ChipProps) => {
  const colorClass = colorClasses[color];

  return (
    <span
      className={`px-[10px] py-[5px] rounded-[8px] text-textSm font-light xl:leading-[100%] xl:tracking-[0px] inline-block ${colorClass.bg} bg-opacity-10 ${colorClass.text}`}
    >
      {label}
    </span>
  );
};

export default Chip;
