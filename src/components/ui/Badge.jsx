import { getStatusColor } from "../../utils/format";

export default function Badge({ status, children }) {
  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-xs font-accent font-medium rounded-sm capitalize whitespace-nowrap ${getStatusColor(status)}`}
    >
      {children || status}
    </span>
  );
}
