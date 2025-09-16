type Props = {
  href: string;
  label: string;
  id?: string;
};

export default function StickyBottomCTA({ href, label, id }: Props) {
  return (
    <div id={id} className="md:hidden fixed inset-x-4 bottom-4 z-40">
      <a
        href={href}
        className="block w-full text-center px-5 py-3 rounded-xl text-white bg-blue-600 shadow-[0_10px_28px_rgba(37,99,235,0.45)] hover:bg-blue-700 transition"
      >
        {label}
      </a>
    </div>
  );
}

