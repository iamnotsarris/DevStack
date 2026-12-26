import { Link } from "react-router-dom";

/** Link para uma seção da home que funciona a partir de qualquer página. */
export default function SectionLink({ id, ...props }) {
  return <Link to="/" state={{ section: id }} {...props} />;
}
