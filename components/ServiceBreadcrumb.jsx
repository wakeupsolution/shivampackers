import Link from "next/link";

export default function ServiceBreadcrumb({ service, area }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link href="/" className="hover:text-blue-800">Home</Link></li>
        <li aria-hidden="true">/</li>
        <li><span>{service.name}</span></li>
        <li aria-hidden="true">/</li>
        <li className="font-semibold text-slate-800" aria-current="page">{area}</li>
      </ol>
    </nav>
  );
}
