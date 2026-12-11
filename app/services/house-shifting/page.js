    import Image from "next/image";
    import Link from "next/link";

    import {
    Home,
    ChevronRight,
    ArrowRight,
    ArrowUpRight,
    PackageCheck,
    ShieldCheck,
    Truck,
    Clock,
    CheckCircle2,
    } from "lucide-react";

    export const metadata = {
    title: "House Shifting Services in Chennai | Shivam Packers and Movers Chennai",
    description:
        "Professional house shifting services in Chennai, including household packing, loading, transportation and relocation by Shivam Packers and Movers Chennai.",
    };

    export default function HouseShiftingPage() {
    return (
        <main className="overflow-hidden bg-white">

        {/* =====================================
            TOP BANNER - 300PX
        ====================================== */}

        <section className="relative flex h-[300px] items-center overflow-hidden bg-[#04367d]">

            {/* Background Image */}

            <Image
            src="/alterimage.jpg"
            alt="House shifting services in Chennai"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-[#061a37]/75" />

            {/* Banner Content */}

            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">

            <nav
                aria-label="Breadcrumb"
                className="mb-5 flex items-center gap-2 text-sm text-white/70"
            >
                <Link
                href="/"
                className="flex items-center gap-2 transition hover:text-white"
                >
                <Home size={15} />
                Home
                </Link>

                <ChevronRight size={15} />

                <Link
                href="/services"
                className="transition hover:text-white"
                >
                Services
                </Link>

                <ChevronRight size={15} />

                <span className="font-semibold text-white">
                House Shifting
                </span>
            </nav>

            <span className="text-xs font-bold uppercase tracking-[3px] text-red-300">
                Our Moving Services
            </span>

            <h1 className="mt-3 text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">
                House Shifting Services
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Professional household packing and relocation services
                in Chennai for a convenient moving experience.
            </p>

            </div>

        </section>


        {/* =====================================
            MAIN CONTENT - IMAGE LEFT
            CONTENT RIGHT
        ====================================== */}

        <section className="bg-white py-20 lg:py-28">

            <div className="mx-auto max-w-7xl px-5 lg:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* LEFT IMAGE */}

                <div className="relative">

                <div className="relative aspect-[5/4] overflow-hidden rounded-[25px] bg-gray-100">

                    <Image
                    src="/house-shifting-1.jpg"
                    alt="Household packing and shifting services"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition duration-700 hover:scale-105"
                    />

                </div>

                {/* Experience Badge */}

                <div className="absolute -bottom-6 left-5 rounded-2xl bg-[#04367d] p-5 text-white shadow-xl sm:left-8">

                    <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                        <Truck size={26} />
                    </div>

                    <div>
                        <p className="text-xl font-extrabold">
                        Since 2019
                        </p>

                        <p className="mt-1 text-xs text-blue-100">
                        Moving & Relocation
                        </p>
                    </div>

                    </div>

                </div>

                </div>


                {/* RIGHT CONTENT */}

                <div className="pt-5 lg:pt-0">

                <span className="inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#bd1117]">
                    <span className="h-2 w-2 rounded-full bg-[#bd1117]" />
                    House Relocation
                </span>

                <h2 className="mt-6 text-3xl font-extrabold leading-tight text-[#102b50] sm:text-4xl lg:text-[46px]">
                    Professional
                    <span className="block text-[#bd1117]">
                    House Shifting
                    </span>
                    Services in Chennai
                </h2>

                <p className="mt-6 text-base leading-8 text-gray-600">
                    Make your home relocation easier with Shivam Packers and
                    Movers Chennai. We provide household shifting support,
                    including packing, loading, transportation and unloading
                    based on your moving requirements.
                </p>

                <p className="mt-4 text-base leading-8 text-gray-600">
                    From furniture and appliances to everyday household
                    belongings, we focus on careful handling and organised
                    transportation throughout your move.
                </p>

                {/* Service Features */}

                <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-6">

                    <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
                        <PackageCheck size={22} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-[#102b50]">
                        Safe Packing
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                        Careful packaging
                        </p>
                    </div>

                    </div>

                    <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#bd1117]">
                        <ShieldCheck size={22} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-[#102b50]">
                        Safe Handling
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                        Careful moving
                        </p>
                    </div>

                    </div>

                    <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-[#bd1117]">
                        <Truck size={22} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-[#102b50]">
                        Transportation
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                        Moving support
                        </p>
                    </div>

                    </div>

                    <div className="flex items-center gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#04367d]">
                        <Clock size={22} />
                    </div>

                    <div>
                        <h3 className="text-sm font-bold text-[#102b50]">
                        Planned Moving
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                        Organised service
                        </p>
                    </div>

                    </div>

                </div>

                {/* CTA */}

                <div className="mt-10 flex flex-wrap gap-4">

                    <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 rounded-xl bg-[#04367d] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#bd1117]"
                    >
                    Get Free Quote
                    <ArrowRight size={18} />
                    </Link>

                    <a
                    href="tel:+919003107804"
                    className="inline-flex items-center gap-2 rounded-xl border border-gray-200 px-6 py-4 text-sm font-bold text-[#04367d] transition hover:border-[#04367d] hover:bg-blue-50"
                    >
                    +91 90031 07804
                    <ArrowUpRight size={17} />
                    </a>

                </div>

                </div>

            </div>

            </div>

        </section>

        </main>
    );
    }