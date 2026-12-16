'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Image from 'next/image';

/*
| SDS BHARAT INFRATECH – Portfolio / Project Archive
| Fonts (load in root layout): Space Grotesk (headings), Inter (body), JetBrains Mono (labels)
|
| CHANGE: the mobile "Index" button + slide-in drawer is replaced by a sticky
| top bar with a swipeable row of category tabs. Desktop sidebar is unchanged.
*/

const portfolioItems = [
    {
        name: 'Interior Design',
        shortName: 'Interior',
        description: 'Selected interior environments, corporate spaces and project-specific design solutions.',
        images: [
            '/images/projects/DHARAVI/dharavi-1.jpg',
            '/images/projects/DHARAVI/dharavi-2.jpg',
            '/images/projects/DHARAVI/dharavi-3.jpg',
            '/images/projects/DHARAVI/dharavi-4.jpg',
            '/images/projects/DHARAVI/dharavi-5.jpg',
            '/images/projects/DHARAVI/dharavi-6.jpg',
            '/images/projects/COACT/coact-1.jpg',
            '/images/projects/COACT/coact-11.jpg',
            '/images/projects/COACT/coact-14.jpg',
            '/images/projects/CARNACBUNDER2B/carnac-13.jpeg',
            '/images/projects/CARNACBUNDER2B/carnac-14.jpeg',
            '/images/projects/TCP/tcp-1.jpeg',
            '/images/projects/TCP/tcp-3.jpeg',
            '/images/projects/TCP/tcp-4.jpeg',
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-3.jpg',
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-9.jpg',
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-19.jpg',
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-22.jpg',
            '/images/projects/SAIVIHAR/sai-1.jpg',
            '/images/projects/SAIVIHAR/sai-2.jpg',
            '/images/projects/SAIVIHAR/sai-3.jpg',
            '/images/projects/SAIVIHAR/sai-16.jpg',
            '/images/projects/SAIVIHAR/sai-25.jpg',
            '/images/projects/ATLANTAS/atlantas-7.jpg',
            '/images/projects/ATLANTAS/atlantas-18.jpg',
            '/images/projects/ATLANTAS/atlantas-5.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-5.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-6.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-22.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-34.jpg',
            '/images/projects/TATAPOWERCIVILTROMBAY/trombay-7.jpeg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-4.jpg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-7.jpg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-11.jpg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-17.jpg',
            '/images/projects/MAYURESHPLANET/mayuresh-1.jpg',
            '/images/projects/MAYURESHPLANET/mayuresh-3.jpg',
            '/images/projects/MAYURESHPLANET/mayuresh-6.jpg',
            '/images/projects/MAYURESHPLANET/mayuresh-7.jpg',
            '/images/projects/CARNACBUNDER5B/carnac-1.jpeg',
            '/images/projects/CARNACBUNDER5B/carnac-2.jpeg',
            '/images/projects/CARNACBUNDER5B/carnac-3.jpeg',
            '/images/projects/CARNACBUNDER5B/carnac-5.jpeg',
            '/images/projects/CARNACBUNDER5B/carnac-7.jpeg',
            '/images/projects/JOCKER/jocker-1.jpeg',
            '/images/projects/JOCKER/jocker-2.jpeg',
            '/images/projects/JOCKER/jocker-3.jpeg',
            '/images/projects/JOCKER/jocker-4.jpeg',
            '/images/projects/OMLC/omlc-1.png',
            '/images/projects/OMLC/omlc-2.jpeg',
            '/images/projects/OMLC/omlc-10.jpeg',
            '/images/projects/AMARANTE/amarante.png',
            '/images/projects/AMARANTE/amarante-5.jpg',
            '/images/projects/AMARANTE/amarante-8.jpg',
            '/images/projects/PARAMOUNT/paramount-2.jpg',
            '/images/projects/PARAMOUNT/paramount-3.jpg',
            '/images/projects/PARAMOUNT/paramount-4.jpg',
            '/images/projects/PARAMOUNT/paramount-8.jpg',
            '/images/projects/JAMSHEDPUR/iel-5.jpg',
            '/images/projects/JAMSHEDPUR/iel-8.jpg',
        ],
    },
    {
        name: 'Architectural Design',
        shortName: 'Architecture',
        description: 'Architectural and built-environment studies developed around function, context and contemporary requirements.',
        images: [
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-4.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-5.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-19.jpg',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-22.jpg',
            '/images/projects/ATLANTAS/atlantas-7.jpg',
            '/images/projects/COACT/coact-1.jpg',
            '/images/projects/COACT/coact-11.jpg',
            '/images/projects/COACT/coact-14.jpg',
            '/images/projects/RAHEJA/raheja-5.jpeg',
            '/images/projects/TATAPOWERMULSHIIB/mulshi-1.jpg',
            '/images/projects/TATATAMILNADU/tataTamilnadu-16.jpg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-2.jpg',
            '/images/projects/TPSSLBANGOLARE/tpsslBanglore-4.jpg',
            '/images/projects/OMLC/omlc-2.jpeg',
            '/images/projects/OMLC/omlc-10.jpeg',
        ],
    },
    {
        name: 'Horticulture Design',
        shortName: 'Horticulture',
        description: 'Green environments, landscape development and horticulture design for projects of varied scale.',
        images: [
            '/services/horticulture-design/horticulture-1.png',
            '/services/horticulture-design/horticulture-2.png',
            '/services/horticulture-design/horticulture-3.png',
            '/services/horticulture-design/horticulture-4.png',
            '/services/horticulture-design/horticulture-5.png',
            '/services/horticulture-design/horticulture-6.png',
            '/services/horticulture-design/horticulture-7.jpeg',
            '/services/horticulture-design/horticulture-8.jpeg',
            '/services/horticulture-design/horticulture-9.jpeg',
            '/services/horticulture-design/horticulture-10.jpeg',
            '/services/horticulture-design/horticulture-11.jpeg',
            '/services/horticulture-design/horticulture-12.jpeg',
            '/services/horticulture-design/horticulture-13.jpeg',
            '/services/horticulture-design/horticulture-14.jpeg',
            '/services/horticulture-design/horticulture-15.jpeg',
            '/services/horticulture-design/horticulture-16.jpeg',
            '/services/horticulture-design/horticulture-17.jpeg',
        ],
    },
    {
        name: 'Garden Maintenance',
        shortName: 'Maintenance',
        description: 'Garden development and maintenance solutions for landscaped and green environments.',
        images: [
            '/services/garden-maintenence/garden-1.png',
            '/services/garden-maintenence/garden-3.png',
            '/services/garden-maintenence/garden-6.png',
            '/services/garden-maintenence/garden-7.png',
            '/services/garden-maintenence/garden-8.png',
            '/services/garden-maintenence/garden-9.png',
            '/services/garden-maintenence/garden-10.png',
            '/services/garden-maintenence/garden-11.jpg',
            '/services/garden-maintenence/garden-12.jpg',
            '/services/garden-maintenence/garden-13.jpg',
        ],
    },
    {
        name: 'Building Design',
        shortName: 'Building',
        description: 'Building studies and design references integrating architectural intent with practical requirements.',
        images: [
            '/services/building-design/building-2.JPG',
            '/services/building-design/building-3.png',
            '/services/building-design/building-4.png',
            '/images/projects/TATAPOWERSOLARPROCUREMENTOFFICEBANGOLARE/tataBanglore-6.jpg',
            '/images/projects/TATAPOWERSOLARCIVILOFFICEANDBRICKOUTAREABANGOLARE/tataBanglore-19.jpg',
        ],
    },
    {
        name: 'Civil Construction',
        shortName: 'Civil',
        description: 'Construction and execution projects delivered with practical site experience and disciplined execution.',
        images: [
            '/images/projects/TROMBAY-FACADE/1.jpeg',
            // '/images/projects/TROMBAY-FACADE/2.jpeg',
            '/images/projects/TROMBAY-FACADE/3.jpeg',
            '/images/projects/TROMBAY-FACADE/4.jpeg',
            '/images/projects/TROMBAY-FACADE/5.jpeg',
            '/images/projects/TROMBAY-FACADE/6.jpeg',
            // '/images/projects/TROMBAY-FACADE/7.jpeg',
            '/images/projects/TROMBAY-FACADE/8.jpeg',
            '/images/projects/TROMBAY-FACADE/9.jpeg',
        ],
    },
];

const ASPECTS = ['aspect-[4/5]', 'aspect-square', 'aspect-[5/4]', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[3/4]'];

const mono = { fontFamily: "'JetBrains Mono', monospace" };
const heading = { fontFamily: "'Space Grotesk', sans-serif" };
const pad = (n) => String(n).padStart(2, '0');

const blueprintGrid = {
    backgroundImage:
        'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
    backgroundSize: '28px 28px',
};

const ArrowUpRight = () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
        <path d="M7 17L17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const CloseIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const Chevron = ({ dir }) => (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path d={dir === 'left' ? 'M15 18l-6-6 6-6' : 'M9 6l6 6-6 6'} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

function ComingSoon() {
    return (
        <div className="flex min-h-[360px] items-center justify-center px-4 sm:min-h-[520px]">
            <div className="max-w-md text-center">
                <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#C08A3E]/50 bg-white/40">
                    <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                        <circle cx="32" cy="32" r="25" stroke="#C08A3E" strokeWidth="1.2" />
                        <path d="M32 14v8M32 42v8M14 32h8M42 32h8" stroke="#C08A3E" strokeWidth="1.2" />
                        <circle cx="32" cy="32" r="4" stroke="#C08A3E" strokeWidth="1.2" />
                    </svg>
                </div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-[#8C6530] sm:text-xs" style={mono}>
                    Project sheet in preparation
                </p>
                <h3 className="text-2xl font-semibold text-[#1F3A52] sm:text-3xl" style={heading}>
                    Drawings coming soon
                </h3>
                <p className="mx-auto mt-4 max-w-sm text-sm leading-6 text-[#526678]">
                    Detailed project documentation for this category will be added soon.
                </p>
            </div>
        </div>
    );
}

export default function Home() {
    const [selectedCategory, setSelectedCategory] = useState(portfolioItems[0]);
    const [fullViewImage, setFullViewImage] = useState(null);
    const [imageIndex, setImageIndex] = useState(0);

    const scrollContainerRef = useRef(null);
    const touchStartX = useRef(null);

    const images = selectedCategory.images;

    /* Category change */
    const handleCategoryClick = (category, event) => {
        setSelectedCategory(category);
        setImageIndex(0);

        // keep the tapped tab visible in the mobile tab bar
        event?.currentTarget?.scrollIntoView?.({ behavior: 'smooth', inline: 'center', block: 'nearest' });

        // desktop: inner scroller, mobile: window
        scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
        if (window.innerWidth < 768) window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    /* Image viewer */
    const openFullView = (image, index) => {
        setFullViewImage(image);
        setImageIndex(index);
    };

    const closeFullView = useCallback(() => setFullViewImage(null), []);

    const goTo = useCallback(
        (step) => {
            if (!images.length) return;
            const next = (imageIndex + step + images.length) % images.length;
            setImageIndex(next);
            setFullViewImage(images[next]);
        },
        [images, imageIndex]
    );

    /* Lock body scroll only while the viewer is open */
    useEffect(() => {
        document.body.style.overflow = fullViewImage ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [fullViewImage]);

    /* Keyboard controls */
    useEffect(() => {
        const handleKey = (event) => {
            if (event.key === 'Escape') closeFullView();
            if (!fullViewImage) return;
            if (event.key === 'ArrowRight') goTo(1);
            if (event.key === 'ArrowLeft') goTo(-1);
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [fullViewImage, goTo, closeFullView]);

    /* Swipe in the viewer (touch devices) */
    const onTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e) => {
        if (touchStartX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(diff) > 50) goTo(diff < 0 ? 1 : -1);
    };

    return (
        <div
            className="min-h-screen bg-[#EFEAE0] md:flex md:h-screen md:overflow-hidden"
            style={{ fontFamily: "'Inter', sans-serif" }}
        >
            {/* =========================================================
                MOBILE: STICKY HEADER + SWIPEABLE CATEGORY TABS
                (replaces the old "Index" button and drawer)
            ========================================================= */}
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#12202B]/95 backdrop-blur-md md:hidden" style={blueprintGrid}>
                <div className="flex items-center gap-3 px-4 pb-2 pt-3">
                    <div className="h-7 w-1 bg-[#C08A3E]" />
                    <div className="min-w-0">
                        <p className="text-[9px] uppercase tracking-[0.3em] text-[#C08A3E]" style={mono}>
                            SDS Bharat Infratech
                        </p>
                        <h1 className="text-lg font-semibold leading-tight text-[#E7E2D6]" style={heading}>
                            Portfolio
                        </h1>
                    </div>
                </div>

                <nav aria-label="Portfolio categories" className="relative">
                    <ul
                        className="flex gap-2 overflow-x-auto px-4 pb-3 pt-1 snap-x"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {portfolioItems.map((item) => {
                            const isActive = selectedCategory.name === item.name;
                            return (
                                <li key={item.name} className="shrink-0 snap-start">
                                    <button
                                        type="button"
                                        onClick={(e) => handleCategoryClick(item, e)}
                                        aria-current={isActive ? 'true' : undefined}
                                        className={`mx-2 flex h-9 items-center gap-2 rounded-full border px-4 text-[13px] transition-colors active:scale-95 ${isActive
                                            ? 'border-[#C08A3E] bg-[#C08A3E] font-medium text-white'
                                            : 'border-white/15 bg-white/5 text-[#E7E2D6]/70'
                                            }`}
                                    >
                                        {item.shortName}
                                        <span className={`text-[10px] ${isActive ? 'text-white/80' : 'text-white/35'}`} style={mono}>
                                            {item.images.length}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    {/* edge fade hints that the row scrolls */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#12202B] to-transparent" />
                </nav>
            </header>

            {/* =========================================================
                DESKTOP SIDEBAR (md and up)
            ========================================================= */}
            <aside
                className="hidden shrink-0 flex-col overflow-y-auto border-r border-white/10 p-8 md:flex md:w-[28%] lg:w-[26%] xl:w-[22%] xl:p-10"
                style={{ backgroundColor: '#12202B', ...blueprintGrid }}
            >
                <div className="mb-14">
                    <div className="mb-6 flex items-center gap-3">
                        <div className="h-9 w-1 bg-[#C08A3E]" />
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.35em] text-[#C08A3E]" style={mono}>SDS Bharat</p>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-white/50" style={mono}>Infratech Pvt. Ltd.</p>
                        </div>
                    </div>

                    <p className="mb-2 text-[10px] uppercase tracking-[0.4em] text-[#8C6530]" style={mono}>Project Archive</p>
                    <h1 className="text-4xl font-semibold leading-none text-[#E7E2D6] lg:text-5xl" style={heading}>Portfolio</h1>
                    <div className="mt-6 h-px w-16 bg-[#C08A3E]" />
                    <p className="mt-5 max-w-[250px] text-xs leading-6 text-white/45">
                        Selected works across architecture, construction, interiors and landscape.
                    </p>
                </div>

                <nav className="flex-1" aria-label="Portfolio categories">
                    <p className="mb-4 text-[9px] uppercase tracking-[0.35em] text-white/30" style={mono}>Categories</p>
                    <ul>
                        {portfolioItems.map((item, index) => {
                            const isActive = selectedCategory.name === item.name;
                            return (
                                <li key={item.name} className="border-t border-white/10">
                                    <button
                                        type="button"
                                        onClick={(e) => handleCategoryClick(item, e)}
                                        aria-current={isActive ? 'true' : undefined}
                                        className="group flex w-full items-center justify-between gap-3 py-4 text-left"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <span className={`w-5 shrink-0 text-[9px] transition-colors ${isActive ? 'text-[#C08A3E]' : 'text-white/20'}`} style={mono}>
                                                {pad(index + 1)}
                                            </span>
                                            <span
                                                className="truncate text-[15px] tracking-wide transition-colors duration-200"
                                                style={{
                                                    color: isActive ? '#E7E2D6' : 'rgba(231,226,214,0.48)',
                                                    fontWeight: isActive ? 500 : 400,
                                                }}
                                            >
                                                {item.name}
                                            </span>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2">
                                            <span className="text-[9px] text-white/20" style={mono}>{item.images.length}</span>
                                            <span className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${isActive ? 'bg-[#C08A3E]' : 'border border-white/20'}`} />
                                        </div>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <div className="mt-10 border-t border-white/10 pt-6">
                    <p className="text-[9px] uppercase tracking-[0.3em] text-white/25" style={mono}>Since 1985</p>
                    <p className="mt-2 text-xs leading-5 text-white/40">
                        Experience built over decades. Modern approach for tomorrow.
                    </p>
                </div>
            </aside>

            {/* =========================================================
                MAIN AREA
            ========================================================= */}
            <main className="flex min-w-0 flex-1 flex-col md:h-screen">
                {/* Category heading */}
                <div className="flex shrink-0 items-end justify-between border-b border-[#12202B]/10 px-4 pb-5 pt-6 sm:px-8 md:px-10 md:pt-10 lg:px-12">
                    <div className="min-w-0 pr-4">
                        <div className="mb-2 flex items-center gap-2">
                            <span className="h-px w-6 shrink-0 bg-[#C08A3E]" />
                            <p className="truncate text-[9px] uppercase tracking-[0.32em] text-[#8C6530] sm:text-[10px]" style={mono}>
                                Portfolio / Selected Works
                            </p>
                        </div>
                        <h2 className="text-2xl font-semibold leading-tight text-[#12202B] sm:text-3xl md:text-4xl lg:my-10" style={heading}>
                            {selectedCategory.name}
                        </h2>
                        <p className="mt-2 max-w-2xl text-xs leading-5 text-[#526678] sm:text-sm">
                            {selectedCategory.description}
                        </p>
                    </div>

                    <div className="hidden shrink-0 text-right sm:block">
                        <p className="text-[9px] uppercase tracking-[0.28em] text-[#12202B]/35" style={mono}>Collection</p>
                        <p className="mt-1 text-sm font-medium text-[#12202B]" style={mono}>
                            {images.length > 0 ? `${pad(images.length)} FRAMES` : 'PREPARING'}
                        </p>
                    </div>
                </div>

                {/* Gallery (inner scroll on desktop, page scroll on mobile) */}
                <div
                    ref={scrollContainerRef}
                    className="min-h-0 flex-1 px-4 py-6 sm:px-8 sm:py-8 md:overflow-y-auto md:px-10 lg:px-12 lg:py-10"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: '#C7BFAE transparent' }}
                >
                    {images.length === 0 ? (
                        <ComingSoon />
                    ) : (
                        <>
                            <div className="mb-6 flex items-center justify-between gap-4">
                                <p className="text-[9px] uppercase tracking-[0.3em] text-[#12202B]/35 sm:text-[10px]" style={mono}>Project Frames</p>
                                <p className="text-[9px] uppercase tracking-[0.25em] text-[#12202B]/30 sm:text-[10px]" style={mono}>Tap to Expand</p>
                            </div>

                            <div className="columns-1 gap-4 min-[480px]:columns-2 sm:gap-5 lg:columns-3 xl:columns-4">
                                {images.map((image, index) => (
                                    <button
                                        type="button"
                                        key={`${selectedCategory.name}-${image}-${index}`}
                                        onClick={() => openFullView(image, index)}
                                        aria-label={`Open image ${index + 1} of ${images.length}`}
                                        className={`group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-[2px] bg-[#DDD6C6] text-left sm:mb-5 ${ASPECTS[index % ASPECTS.length]}`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${selectedCategory.name} project photograph ${index + 1}`}
                                            fill
                                            sizes="(max-width: 480px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                                            quality={80}
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                                        />

                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12202B]/65 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                        <div className="pointer-events-none absolute left-3 top-3 rounded-sm bg-[#12202B]/75 px-2 py-1 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                                            <span className="text-[9px] text-white" style={mono}>{pad(index + 1)}</span>
                                        </div>

                                        <span className="pointer-events-none absolute left-2 top-2 h-5 w-5 border-l border-t border-[#C08A3E] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <span className="pointer-events-none absolute right-2 top-2 h-5 w-5 border-r border-t border-[#C08A3E] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <span className="pointer-events-none absolute bottom-2 left-2 h-5 w-5 border-b border-l border-[#C08A3E] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        <span className="pointer-events-none absolute bottom-2 right-2 h-5 w-5 border-b border-r border-[#C08A3E] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 transition-all duration-300 group-hover:opacity-100">
                                            <span className="text-[9px] uppercase tracking-[0.25em] text-white" style={mono}>View</span>
                                            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm">
                                                <ArrowUpRight />
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#12202B]/10 pt-5 sm:flex-row sm:items-center">
                                <p className="text-[9px] uppercase tracking-[0.25em] text-[#12202B]/30" style={mono}>SDS Bharat Infratech Pvt. Ltd.</p>
                                <p className="text-[9px] uppercase tracking-[0.25em] text-[#12202B]/30" style={mono}>Experience • Design • Execution</p>
                            </div>
                        </>
                    )}
                </div>
            </main>

            {/* =========================================================
                FULL SCREEN IMAGE VIEWER
            ========================================================= */}
            {fullViewImage && (
                <div
                    className="fixed inset-0 z-[100] bg-[#08131B]/95 backdrop-blur-md"
                    onClick={closeFullView}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Image viewer"
                >
                    <div className="absolute left-0 right-0 top-0 z-20 flex items-start justify-between px-4 py-4 sm:px-8 sm:py-7">
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.32em] text-[#C08A3E] sm:text-[10px]" style={mono}>
                                {selectedCategory.name}
                            </p>
                            <p className="mt-2 text-[9px] uppercase tracking-[0.2em] text-white/40" style={mono}>
                                {pad(imageIndex + 1)} / {pad(images.length)}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                closeFullView();
                            }}
                            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:bg-white/10"
                            aria-label="Close image viewer"
                        >
                            <CloseIcon />
                        </button>
                    </div>

                    <div
                        className="absolute inset-0 flex items-center justify-center px-3 py-20 sm:px-16 sm:py-28"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="relative h-full w-full max-w-7xl">
                            <Image
                                src={fullViewImage}
                                alt={`${selectedCategory.name} full view ${imageIndex + 1}`}
                                fill
                                sizes="100vw"
                                quality={95}
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    {images.length > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); goTo(-1); }}
                                aria-label="Previous image"
                                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-sm transition hover:bg-white/10 sm:left-7 sm:h-12 sm:w-12"
                            >
                                <Chevron dir="left" />
                            </button>
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); goTo(1); }}
                                aria-label="Next image"
                                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-sm transition hover:bg-white/10 sm:right-7 sm:h-12 sm:w-12"
                            >
                                <Chevron dir="right" />
                            </button>
                        </>
                    )}

                    <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 text-center sm:bottom-7">
                        <p className="whitespace-nowrap text-[8px] uppercase tracking-[0.3em] text-white/30 sm:text-[9px]" style={mono}>
                            <span className="sm:hidden">Swipe to navigate</span>
                            <span className="hidden sm:inline">← → Navigate&nbsp;&nbsp;•&nbsp;&nbsp;ESC Close</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}