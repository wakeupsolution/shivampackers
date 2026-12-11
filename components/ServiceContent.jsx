export default function ServiceContent({ service, area, image }) {
  return (
    <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
      <div>
        <p className="text-xs font-extrabold uppercase tracking-[2px] text-blue-700">{service.name} in {area}</p>
        <h2 className="mt-3 text-3xl font-black text-[#082f65]">Moving Support Designed Around Your Requirements</h2>
        <p className="mt-5 leading-8 text-slate-600">{service.description}</p>
        <h3 className="mt-7 text-xl font-extrabold text-slate-900">Our service highlights</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {service.benefits.map((item) => (
            <li key={item} className="flex gap-3 rounded-xl bg-slate-50 p-4 text-sm font-semibold text-slate-700">
              <span className="mt-0.5 text-blue-700">✓</span>{item}
            </li>
          ))}
        </ul>
        <p className="mt-6 leading-7 text-slate-600">
          Contact our team to discuss your {service.shortName} requirements in {area}. We will review your locations, items and preferred schedule before confirming service details.
        </p>
      </div>
      <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-lg">
        <img src={image} alt={`${service.name} service in ${area} - Shivam Packers and Movers Chennai`} className="h-[320px] w-full object-cover sm:h-[440px]" />
      </div>
    </section>
  );
}
