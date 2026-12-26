import { Link } from "react-router-dom";
import logo from "../../assets/LogoSite.png?w=112&format=webp";

export default function Brand({ onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      className="flex min-h-11 items-center gap-3"
      aria-label="DevStack, página inicial"
    >
      <span className="size-10 shrink-0 overflow-hidden rounded-[0.7rem]">
        <img
          src={logo}
          alt=""
          width={112}
          height={112}
          className="size-full scale-[1.15]"
        />
      </span>
      <span className="text-xl font-bold tracking-tight">
        &lt;Dev<span className="text-volt">Stack/&gt;</span>
      </span>
    </Link>
  );
}
