
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';


// --- ICONS (using inline SVGs for simplicity) ---
const MenuIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
);

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

const ChevronLeftIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);

const CertificationIFSIcon = () => (
    <svg viewBox="0 0 100 40" className="h-12 text-stone" fill="currentColor" aria-label="IFS Certification Logo">
        <text x="50" y="25" textAnchor="middle" fontSize="16" fontFamily="serif" fontWeight="bold">IFS</text>
        <text x="50" y="38" textAnchor="middle" fontSize="8" fontFamily="sans-serif">Certified</text>
    </svg>
);

const CertificationHACCPIcon = () => (
    <svg viewBox="0 0 100 40" className="h-12 text-stone" fill="currentColor" aria-label="HACCP Certification Logo">
        <text x="50" y="25" textAnchor="middle" fontSize="16" fontFamily="serif" fontWeight="bold">HACCP</text>
        <text x="50" y="38" textAnchor="middle" fontSize="8" fontFamily="sans-serif">Compliant</text>
    </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);


// --- Reusable Data ---
const productCategories = [
    { name: "Frozen Viennoiseries", image: "https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", description: "Flaky croissants, delicate pastries, and buttery delights." },
    { name: "Frozen Morning Goods", image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", description: "Muffins, scones, and classic morning treats." },
    { name: "Frozen Bread", image: "https://images.pexels.com/photos/1756064/pexels-photo-1756064.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", description: "Artisan loaves, rustic rolls, and specialty breads." },
    { name: "Frozen Savoury & Snacking", image: "https://images.pexels.com/photos/7440383/pexels-photo-7440383.jpeg?_gl=1*1tb1d3*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMzEwOSRqMjYkbDAkaDA." },
    { name: "Frozen Cakes", image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", description: "Decadent cakes and individual desserts for any occasion." }
];

const sampleProduct = {
    name: "Classic Butter Croissant",
    images: [
        "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", // main
        "https://images.pexels.com/photos/3806365/pexels-photo-3806365.jpeg?_gl=1*1bux3vu*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMjg3MiRqMTIkbDAkaDA.", // side view
        "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?_gl=1*6qx6ef*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMjk2MiRqNDUkbDAkaDA." // interior
    ],
    description: "An authentic French classic, our all-butter croissant boasts a crispy, golden-brown exterior with a light, airy, and exceptionally flaky interior. Made with premium butter and traditional lamination techniques, it delivers a rich, satisfying flavor that's perfect for any time of day. Shipped frozen and ready-to-bake for ultimate freshness.",
    ingredients: ["Enriched Wheat Flour", "Unsalted Butter", "Water", "Sugar", "Yeast", "Milk Powder", "Salt", "Dough Conditioner"],
    shelfLife: "12 months frozen, 24 hours after baking.",
    packagingSize: "72 units per case",
    moq: "1 pallet (48 cases)",
    usageSuggestions: "Ideal for hotel breakfast buffets, café pastry cases, or as a base for gourmet sandwiches."
};

const teamMembers = [
    { name: "Eleanor Vance", title: "Founder & CEO", image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400", bio: "With over 30 years in the baking industry, Eleanor founded Bloom Bakehouse with a vision to merge traditional craftsmanship with modern efficiency." },
    { name: "Marcus Thorne", title: "Head of Operations", image: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=400", bio: "Marcus ensures our state-of-the-art facility runs like a well-oiled machine, guaranteeing quality and consistency in every batch." },
    { name: "Isabella Rossi", title: "Head of Product Development", image: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400", bio: "A master pastry chef, Isabella is the creative force behind our innovative and delicious product lines, constantly pushing the boundaries of taste." },
    { name: "James O'Connell", title: "Director of Sales", image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=400", bio: "James builds lasting partnerships with our B2B clients, understanding their needs and delivering solutions that drive their success." },
];

const jobOpenings = [
    { title: "Quality Assurance Manager", location: "Food City", type: "Full-time", description: "Oversee all quality control processes, ensuring our products meet the highest standards of safety and excellence. Requires 5+ years of experience in food manufacturing." },
    { title: "Production Line Supervisor", location: "Food City", type: "Full-time", description: "Lead a team of production staff, manage workflow, and ensure production targets are met efficiently and safely. Experience in a bakery environment preferred." },
    { title: "B2B Sales Representative", location: "Remote", type: "Full-time", description: "Develop new business opportunities and manage existing client accounts within the HORECA sector. Proven sales track record required." }
];

// --- ANIMATION COMPONENT ---
const AnimatedDiv = ({ children, className = "", stagger = 0, threshold = 0.1 }) => {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );
        const currentRef = ref.current;
        if (currentRef) {
            observer.observe(currentRef);
        }
        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, [threshold]);

    return (
        <div
            ref={ref}
            className={`${className} transition-all duration-500 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: `${stagger}ms` }}
        >
            {children}
        </div>
    );
};


// --- CORE COMPONENTS ---

const Header = ({ onNavigate, currentPage }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", page: "home" },
        { name: "About", page: "about" },
        { name: "Products", page: "products" },
        { name: "Services", page: "services" },
        { name: "Contact", page: "contact" }
    ];

    const handleNavClick = (page) => {
        onNavigate(page);
        setIsMenuOpen(false); // Close mobile menu on navigation
    };
    
    const NavLink = ({ page, name }) => (
        <a 
            href="#" 
            onClick={(e) => { e.preventDefault(); handleNavClick(page); }} 
            className="relative text-brown-dark hover:text-navy transition-colors group pb-1"
        >
            <span className={currentPage === page ? 'font-semibold text-navy' : ''}>{name}</span>
            <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-navy transform transition-transform duration-300 ease-out origin-left ${currentPage === page ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
        </a>
    );

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMenuOpen ? 'bg-cream/95 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="font-serif text-2xl font-bold text-navy">Bloom Bakehouse</a>
                
                <div className="hidden md:flex items-center space-x-8">
                    {navLinks.map(link => <NavLink key={link.page} {...link} />)}
                </div>
                
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-navy" aria-label="Open menu">
                        <MenuIcon />
                    </button>
                </div>
            </nav>
             {/* Mobile Menu */}
            <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-cream shadow-xl`}>
                <div className="flex flex-col items-center space-y-6 py-8">
                     {navLinks.map(link => (
                        <a key={link.name} href="#" onClick={(e) => { e.preventDefault(); handleNavClick(link.page); }} className={`transition-colors text-lg ${currentPage === link.page ? 'text-navy font-semibold' : 'text-brown-dark hover:text-navy'}`}>{link.name}</a>
                    ))}
                </div>
            </div>
        </header>
    );
};

const Footer = ({ onNavigate }) => {
    return (
        <footer className="bg-brown-dark text-cream">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Newsletter */}
                    <AnimatedDiv className="col-span-1 md:col-span-2 lg:col-span-2">
                        <h4 className="font-serif text-xl font-bold text-white">Subscribe to our Newsletter</h4>
                        <p className="mt-2 text-cream/80">Get the latest news and product updates from Bloom Bakehouse.</p>
                        <form className="mt-4 flex flex-col sm:flex-row gap-2">
                            <input type="email" placeholder="Your email address" aria-label="Email Address" className="bg-cream/10 border border-cream/20 text-white rounded-md px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-cream" />
                            <button type="submit" className="bg-cream text-navy px-6 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-all w-full sm:w-auto transform hover:-translate-y-0.5">Subscribe</button>
                        </form>
                    </AnimatedDiv>
                    {/* Links */}
                    <AnimatedDiv stagger={100} className="">
                         <h4 className="font-serif text-xl font-bold text-white">Navigate</h4>
                         <ul className="mt-4 space-y-2">
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home')}} className="text-cream/80 hover:text-white">Home</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('about')}} className="text-cream/80 hover:text-white">About Us</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('products')}} className="text-cream/80 hover:text-white">Products</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('services')}} className="text-cream/80 hover:text-white">Services</a></li>
                             <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('team')}} className="text-cream/80 hover:text-white">Our Team</a></li>
                         </ul>
                    </AnimatedDiv>
                    {/* Company */}
                     <AnimatedDiv stagger={200} className="">
                         <h4 className="font-serif text-xl font-bold text-white">Company</h4>
                         <ul className="mt-4 space-y-2">
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('contact')}} className="text-cream/80 hover:text-white">Contact Us</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('catalogue')}} className="text-cream/80 hover:text-white">Catalogue</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('careers')}} className="text-cream/80 hover:text-white">Careers</a></li>
                             <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('industrial-visit')}} className="text-cream/80 hover:text-white">Industrial Visit</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('chef-classes')}} className="text-cream/80 hover:text-white">Chef Classes</a></li>
                            <li>
                               <address className="mt-4 space-y-1 not-italic text-cream/80">
                                  <p>123 Bakery Lane, Food City</p>
                                  <p>sales@bloombakehouse.com</p>
                               </address>
                            </li>
                         </ul>
                    </AnimatedDiv>
                </div>
                <div className="mt-12 border-t border-cream/20 pt-8 flex flex-col md:flex-row justify-between items-center text-center">
                    <p className="text-cream/60">&copy; {new Date().getFullYear()} Bloom Bakehouse. All Rights Reserved.</p>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <a href="#" className="text-cream/60 hover:text-white">Privacy Policy</a>
                        <span className="text-cream/60">|</span>
                        <a href="#" className="text-cream/60 hover:text-white">Terms & Conditions</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

// --- Standard Page Wrapper ---
const PageWrapper = ({ title, subtitle, children }) => (
    <div className="bg-cream py-24 lg:py-32">
        <div className="container mx-auto px-6">
            <AnimatedDiv className="text-center mb-12 lg:mb-16 max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy">{title}</h1>
                {subtitle && <p className="mt-4 text-lg text-brown-dark">{subtitle}</p>}
            </AnimatedDiv>
            {children}
        </div>
    </div>
);


// --- HOME PAGE COMPONENTS ---
const HeroSection = ({ onNavigate }) => {
    return (
        <section className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-brown-dark z-0">
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20"></div>
                 <div className="absolute inset-0 bg-cover bg-center animate-zoom" style={{backgroundImage: "url('https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')"}}></div>
            </div>
            <div className="relative z-10 p-6">
                <AnimatedDiv className="">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold font-serif text-white tracking-tight">
                        Crafted for Chefs, Delivered for Success
                    </h1>
                </AnimatedDiv>
                <AnimatedDiv stagger={150} className="">
                    <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-cream/90">
                        Your partner in premium, high-quality frozen bakery solutions.
                    </p>
                </AnimatedDiv>
                <AnimatedDiv stagger={300} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button onClick={() => onNavigate('catalogue')} className="bg-white text-navy px-8 py-3 rounded-full font-bold transition-transform duration-300 hover:scale-105 hover:shadow-xl w-full sm:w-auto">View Catalogue</button>
                    <button onClick={() => onNavigate('contact')} className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-navy transition-all duration-300 hover:scale-105 w-full sm:w-auto">Contact Sales</button>
                </AnimatedDiv>
            </div>
        </section>
    );
};

const BrandIntroduction = () => (
    <section className="py-20 lg:py-32 bg-cream">
        <AnimatedDiv className="container mx-auto px-6 text-center max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-bold text-navy">A Tradition of Excellence</h2>
            <p className="mt-6 text-lg text-brown-dark leading-relaxed">
                Bloom Bakehouse is a premier B2B manufacturer specializing in high-quality frozen bakery products. Our commitment to craftsmanship, the finest ingredients, and innovative techniques ensures that every product we deliver meets the highest standards of taste and reliability for our professional clients.
            </p>
        </AnimatedDiv>
    </section>
);

const IndustryChannels = () => {
    const channels = [
        {
            name: "Food Services",
            description: "From bustling city cafes to fine dining establishments and institutional catering, we provide reliable, high-quality frozen goods that ensure consistency and excellence on every menu. Our products save valuable prep time without compromising on taste.",
            image: "https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?_gl=1*nuo4od*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMjIxOCRqMTQkbDAkaDA."
        },
        {
            name: "Hospitality",
            description: "Elevate your guest experience with our premium bakery items. Perfect for hotel breakfast buffets, in-room dining, conference catering, and special events, our products deliver a touch of luxury and convenience.",
            image: "https://images.pexels.com/photos/1005406/pexels-photo-1005406.jpeg?_gl=1*1ujc8k0*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMjQ1MyRqNTgkbDAkaDA."
        },
        {
            name: "Retail & Grocery",
            description: "Attract and retain customers with our bake-off-ready products. We empower grocery chains, supermarkets, and specialty food stores to offer fresh, artisanal-quality baked goods that drive sales and set their bakery department apart.",
            image: "https://images.pexels.com/photos/16637678/pexels-photo-16637678.jpeg?_gl=1*y0mziu*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMjU2MiRqMjQkbDAkaDA."
        }
    ];
    const [activeChannelIndex, setActiveChannelIndex] = useState(0);

    return (
        <section className="py-20 lg:py-24 bg-stone/10">
            <div className="container mx-auto px-6">
                 <AnimatedDiv className="text-center mb-12 lg:mb-16 max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-navy">Who We Serve</h2>
                    <p className="mt-4 text-lg text-brown-dark">
                        We provide tailored bakery solutions for a diverse range of professional sectors, empowering businesses to deliver excellence.
                    </p>
                </AnimatedDiv>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left Column: Text Content */}
                    <AnimatedDiv>
                        <div className="space-y-4">
                            {channels.map((channel, index) => (
                                <div
                                    key={channel.name}
                                    onMouseEnter={() => setActiveChannelIndex(index)}
                                    className={`p-6 rounded-lg cursor-pointer transition-all duration-300 border-l-4 ${
                                        activeChannelIndex === index
                                            ? 'bg-white shadow-xl border-navy'
                                            : 'bg-transparent border-transparent hover:bg-white/50'
                                    }`}
                                >
                                    <h3 className={`font-serif text-2xl font-bold transition-colors duration-300 ${activeChannelIndex === index ? 'text-navy' : 'text-brown-dark'}`}>{channel.name}</h3>
                                    <div className={`grid transition-all duration-500 ease-in-out ${activeChannelIndex === index ? 'grid-rows-[1fr] opacity-100 pt-2' : 'grid-rows-[0fr] opacity-0'}`}>
                                        <div className="overflow-hidden">
                                            <p className="text-brown-dark">
                                                {channel.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimatedDiv>

                    {/* Right Column: Image */}
                    <AnimatedDiv className="h-96 lg:h-[550px] w-full rounded-lg overflow-hidden shadow-2xl sticky top-24">
                        <div className="relative w-full h-full">
                            {channels.map((channel, index) => (
                                <img
                                    key={channel.name}
                                    src={channel.image}
                                    alt={channel.name}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                                        activeChannelIndex === index ? 'opacity-100' : 'opacity-0'
                                    }`}
                                />
                            ))}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                    </AnimatedDiv>
                 </div>
            </div>
        </section>
    );
};

const FeaturedProducts = ({ onNavigate }) => (
    <section className="py-20 lg:py-24 bg-cream">
        <div className="container mx-auto px-6">
            <AnimatedDiv className="text-center mb-12">
                 <h2 className="text-3xl md:text-4xl font-bold text-navy">Our Product Categories</h2>
                 <p className="mt-4 text-lg text-brown-dark max-w-2xl mx-auto">Explore our range of expertly crafted frozen goods, ready to be baked to perfection.</p>
            </AnimatedDiv>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {productCategories.map((category, i) => (
                    <AnimatedDiv key={category.name} stagger={i * 80} className="">
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('products'); }} className="group relative block overflow-hidden rounded-lg shadow-lg">
                            <img src={category.image} alt={category.name} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-6">
                                <h3 className="font-serif text-2xl font-bold text-white">{category.name}</h3>
                                <div className="text-white font-semibold mt-2 inline-block opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">View Products &rarr;</div>
                            </div>
                        </a>
                    </AnimatedDiv>
                ))}
            </div>
            <AnimatedDiv className="text-center mt-16">
                <button
                    onClick={() => onNavigate('products')}
                    className="border-2 border-navy text-navy px-10 py-3 rounded-full font-bold hover:bg-navy hover:text-white transition-all text-lg duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                >
                    View All Products
                </button>
            </AnimatedDiv>
        </div>
    </section>
);

const Certifications = () => (
    <section className="py-16 bg-stone/10">
        <div className="container mx-auto px-6">
             <AnimatedDiv className="text-center mb-8">
                 <h2 className="text-3xl md:text-4xl font-bold text-navy">Committed to Quality</h2>
                 <p className="mt-4 text-lg text-brown-dark max-w-2xl mx-auto">Our facilities and processes are certified to the highest international standards.</p>
            </AnimatedDiv>
            <AnimatedDiv className="flex justify-center items-center gap-12 lg:gap-24" stagger={150}>
               <CertificationIFSIcon />
               <CertificationHACCPIcon />
            </AnimatedDiv>
        </div>
    </section>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ onNavigate }) => (
    <>
        <HeroSection onNavigate={onNavigate} />
        <BrandIntroduction />
        <IndustryChannels />
        <FeaturedProducts onNavigate={onNavigate} />
        <Certifications />
    </>
);

const ProductSearchTool = ({ searchTerm, onSearchChange, activeFilter, onFilterChange }) => {
    const filters = ['All', ...productCategories.map(c => c.name)];

    return (
        <AnimatedDiv className="bg-white shadow-sm p-6 sm:p-8 rounded-lg mb-12 max-w-4xl mx-auto">
            <div className="relative flex-grow w-full">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-stone">
                    <SearchIcon />
                </span>
                <input
                    type="search"
                    placeholder="Search products (e.g. 'croissant')"
                    aria-label="Search products"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy focus:border-navy transition bg-cream/50"
                />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 items-center">
                <span className="text-brown-dark font-semibold mr-2 text-sm">Filters:</span>
                {filters.map(filter => (
                    <button
                        key={filter}
                        onClick={() => onFilterChange(filter)}
                        className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${activeFilter === filter ? 'bg-navy text-white shadow' : 'bg-cream text-brown-dark hover:bg-stone/20'}`}
                    >
                        {filter}
                    </button>
                ))}
            </div>
        </AnimatedDiv>
    );
};


const ProductsPage = ({ onNavigate }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredCategories = productCategories.filter(category => {
        const matchesFilter = activeFilter === 'All' || category.name === activeFilter;
        const matchesSearch = searchTerm.trim() === '' ||
            category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            category.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <PageWrapper
            title="Our Products"
            subtitle="Discover our extensive range of premium frozen bakery products, categorized for your convenience. Use the tool below to find exactly what you need."
        >
            <ProductSearchTool
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCategories.length > 0 ? (
                    filteredCategories.map((category, i) => (
                        <AnimatedDiv key={category.name} stagger={i * 80} className="">
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('product-detail'); }} className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                                <div className="overflow-hidden h-64">
                                    <img src={category.image} alt={category.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="p-6">
                                    <h3 className="font-serif text-2xl font-bold text-navy group-hover:text-green-dark transition-colors">{category.name}</h3>
                                    <p className="mt-2 text-brown-dark h-12">{category.description}</p>
                                    <span className="mt-4 inline-block font-semibold text-navy group-hover:underline">View Category &rarr;</span>
                                </div>
                            </a>
                        </AnimatedDiv>
                    ))
                ) : (
                    <div className="md:col-span-2 lg:col-span-3 text-center py-12">
                         <AnimatedDiv className="">
                             <p className="text-xl text-brown-dark">No products found matching your criteria.</p>
                             <p className="mt-2 text-stone">Try adjusting your search or filters.</p>
                         </AnimatedDiv>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
};


const ProductDetailPage = ({ onNavigate }) => {
    const [mainImage, setMainImage] = useState(sampleProduct.images[0]);

    return (
        <div className="bg-cream py-24 lg:py-32">
            <div className="container mx-auto px-6">
                <AnimatedDiv className="mb-8">
                    <button onClick={() => onNavigate('products')} className="inline-flex items-center text-brown-dark hover:text-navy font-semibold transition-colors">
                        <ChevronLeftIcon />
                        Back to All Products
                    </button>
                </AnimatedDiv>
                
                <div className="grid lg:grid-cols-2 gap-12">
                    <AnimatedDiv className="">
                        <div className="aspect-square bg-white rounded-lg shadow-lg overflow-hidden mb-4 border border-stone/10">
                            <img src={mainImage} alt={sampleProduct.name} className="w-full h-full object-cover transition-all duration-300" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {sampleProduct.images.map((img, idx) => (
                                <button key={idx} onClick={() => setMainImage(img)} className={`aspect-square rounded-md overflow-hidden ring-2 transition-all duration-300 ${mainImage === img ? 'ring-navy ring-offset-2 shadow-lg' : 'ring-transparent hover:ring-navy/50'}`}>
                                    <img src={img} alt={`${sampleProduct.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </AnimatedDiv>
                    
                    <AnimatedDiv stagger={100} className="">
                        <h1 className="text-4xl md:text-5xl font-bold font-serif text-navy">{sampleProduct.name}</h1>
                        <p className="mt-4 text-lg text-brown-dark leading-relaxed">{sampleProduct.description}</p>
                        
                        <div className="mt-8 border-t border-stone/30 pt-8">
                            <h3 className="font-serif text-2xl font-bold text-navy mb-4">Product Details</h3>
                            <div className="space-y-4 text-base">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-1">
                                    <strong className="text-brown-dark font-semibold">Ingredients:</strong>
                                    <p className="text-brown-dark md:col-span-2">{sampleProduct.ingredients.join(', ')}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-1">
                                    <strong className="text-brown-dark font-semibold">Shelf Life:</strong>
                                    <p className="text-brown-dark md:col-span-2">{sampleProduct.shelfLife}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-1">
                                    <strong className="text-brown-dark font-semibold">Packaging:</strong>
                                    <p className="text-brown-dark md:col-span-2">{sampleProduct.packagingSize}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-1">
                                    <strong className="text-brown-dark font-semibold">Min. Order (MOQ):</strong>
                                    <p className="text-brown-dark md:col-span-2">{sampleProduct.moq}</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-1">
                                    <strong className="text-brown-dark font-semibold">Usage Ideas:</strong>
                                    <p className="text-brown-dark md:col-span-2">{sampleProduct.usageSuggestions}</p>
                                </div>
                            </div>
                        </div>

                         <div className="mt-10">
                            <button onClick={() => onNavigate('contact')} className="bg-navy text-white px-10 py-4 rounded-full font-bold hover:bg-opacity-90 transition-transform duration-300 hover:scale-105 inline-block hover:shadow-lg">Inquire About Product</button>
                        </div>
                    </AnimatedDiv>
                </div>
            </div>
        </div>
    );
};

const AboutPage = () => (
    <PageWrapper
        title="Our Story"
        subtitle="Rooted in tradition, driven by innovation. Learn what makes Bloom Bakehouse a trusted partner in the bakery industry."
    >
        <div className="space-y-16 lg:space-y-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimatedDiv className="">
                    <img src="https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" alt="Artisan baker kneading dough" className="rounded-lg shadow-xl" />
                </AnimatedDiv>
                <AnimatedDiv stagger={100} className="">
                    <h2 className="font-serif text-3xl font-bold text-navy mb-4">History & Milestones</h2>
                    <p className="text-brown-dark leading-relaxed">
                        Founded in 1998, Bloom Bakehouse began as a small family-owned bakery with a passion for authentic European baking techniques. Over the decades, we've grown into a leading B2B supplier, investing in state-of-the-art freezing technology while never losing sight of the craft that defines us. Our journey is one of passion, precision, and partnership.
                    </p>
                </AnimatedDiv>
            </div>
            
             <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimatedDiv className="md:order-2">
                    <img src="https://images.pexels.com/photos/30478771/pexels-photo-30478771.jpeg?_gl=1*1wwj2j1*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMzMxNCRqNDckbDAkaDA." />
                </AnimatedDiv>
                <AnimatedDiv stagger={100} className="md:order-1">
                    <h2 className="font-serif text-3xl font-bold text-navy mb-4">Vision, Mission & Values</h2>
                    <p className="text-brown-dark leading-relaxed mb-4">
                        <strong>Vision:</strong> To be the world's most trusted partner for premium frozen bakery solutions.
                    </p>
                     <p className="text-brown-dark leading-relaxed mb-4">
                        <strong>Mission:</strong> To empower culinary professionals with exceptional, consistent, and innovative bakery products that inspire creativity and delight customers.
                    </p>
                    <p className="text-brown-dark leading-relaxed">
                        <strong>Values:</strong> Quality without compromise, customer-centric partnership, continuous innovation, and unwavering integrity.
                    </p>
                </AnimatedDiv>
            </div>

            <AnimatedDiv className="text-center bg-stone/10 p-12 rounded-lg">
                <h2 className="font-serif text-3xl font-bold text-navy mb-6">Our Certifications</h2>
                <p className="text-brown-dark max-w-2xl mx-auto mb-8">We adhere to the strictest international food safety and quality standards, ensuring peace of mind for you and your customers.</p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
                     <div className="text-center">
                        <CertificationIFSIcon />
                        <p className="font-semibold text-brown-dark mt-2">IFS Certified</p>
                        <a href="#" className="text-sm text-navy hover:underline">Download PDF</a>
                    </div>
                     <div className="text-center">
                        <CertificationHACCPIcon />
                        <p className="font-semibold text-brown-dark mt-2">HACCP Compliant</p>
                        <a href="#" className="text-sm text-navy hover:underline">Download PDF</a>
                    </div>
                </div>
            </AnimatedDiv>
        </div>
    </PageWrapper>
);

const ServicesPage = () => {
    const services = [
        {
            title: "Bulk Manufacturing",
            description: "Our high-capacity production facility is equipped to handle large-volume orders with unmatched consistency and quality. We leverage automated processes and strict quality control to ensure every product meets your exact specifications, on time, every time.",
            image: "https://images.pexels.com/photos/972838/pexels-photo-972838.jpeg?_gl=1*1lbhqjy*_ga*MTM5NjIzNzE3MC4xNzIyNDkyNzYw*_ga_8JE65Q40S6*czE3NTUwMDEzNTYkbzExNSRnMSR0MTc1NTAwMTQwNCRqMTIkbDAkaDA.",
            details: [
                "State-of-the-art automated production lines.",
                "Strict quality control at every stage.",
                "Scalable solutions for national and international clients.",
                "Efficient and reliable order fulfillment."
            ]
        }
    ];

    const CheckIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-navy mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );

    return (
        <PageWrapper
            title="Our Core Capability"
            subtitle="Our state-of-the-art facility is ready to handle your large-scale manufacturing needs with precision and quality."
        >
            <div className="space-y-20 lg:space-y-28">
                {services.map((service, index) => (
                    <div key={service.title} className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                        {/* Image Column */}
                        <AnimatedDiv className={index % 2 !== 0 ? 'md:order-2' : ''}>
                             <div className="group relative overflow-hidden rounded-lg shadow-xl h-96">
                                <img 
                                    src={service.image} 
                                    alt={service.title} 
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
                            </div>
                        </AnimatedDiv>
                        {/* Text Column */}
                        <AnimatedDiv stagger={100} className={index % 2 !== 0 ? 'md:order-1' : ''}>
                            <h2 className="font-serif text-3xl font-bold text-navy mb-4">{service.title}</h2>
                            <p className="text-brown-dark leading-relaxed mb-6">{service.description}</p>
                            <ul className="space-y-3">
                                {service.details.map((detail, i) => (
                                    <li key={i} className="flex items-start">
                                        <CheckIcon />
                                        <span className="text-brown-dark">{detail}</span>
                                    </li>
                                ))}
                            </ul>
                        </AnimatedDiv>
                    </div>
                ))}
            </div>

            {/* Testimonial Section */}
            <AnimatedDiv className="relative text-center p-12 rounded-lg overflow-hidden mt-20 lg:mt-28">
                <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}></div>
                <div className="absolute inset-0 bg-brown-dark/70 backdrop-blur-sm"></div>
                <div className="relative text-white">
                    <h2 className="font-serif text-3xl font-bold mb-4">Client Success Stories</h2>
                    <p className="max-w-3xl mx-auto italic text-lg text-cream/90">
                        "Partnering with Bloom Bakehouse transformed our breakfast offering. The quality of their frozen viennoiseries is exceptional, and our guests constantly rave about the freshness. Their reliability has been a game-changer for our hotel chain."
                    </p>
                    <p className="mt-4 font-semibold text-cream">- Head Chef, Grand Vista Hotels</p>
                </div>
            </AnimatedDiv>
        </PageWrapper>
    );
};


const TeamPage = () => (
    <PageWrapper
        title="Meet Our Leadership"
        subtitle="A team of passionate experts dedicated to the art and science of baking."
    >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
                <AnimatedDiv key={member.name} stagger={i * 100} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                    <img src={member.image} alt={`Portrait of ${member.name}`} className="w-32 h-32 rounded-full mx-auto mb-4 object-cover ring-4 ring-stone/20" />
                    <h3 className="font-serif text-xl font-bold text-navy">{member.name}</h3>
                    <p className="text-green-dark font-semibold mb-2">{member.title}</p>
                    <p className="text-sm text-brown-dark leading-relaxed">{member.bio}</p>
                </AnimatedDiv>
            ))}
        </div>
    </PageWrapper>
);

const CareersPage = () => (
    <PageWrapper
        title="Join Our Team"
        subtitle="Help us shape the future of baking. Explore rewarding career opportunities at Bloom Bakehouse."
    >
        <div className="max-w-4xl mx-auto space-y-12">
            <AnimatedDiv className="text-center">
                <h2 className="font-serif text-3xl font-bold text-navy mb-4">Our Culture</h2>
                <p className="text-brown-dark leading-relaxed">We are a team of collaborators, innovators, and artisans. We foster an environment of respect, continuous learning, and a shared passion for creating exceptional products. If you are driven by quality and excellence, you'll feel right at home.</p>
            </AnimatedDiv>
            <AnimatedDiv className="">
                 <h2 className="font-serif text-3xl font-bold text-navy mb-6 text-center">Current Openings</h2>
                 <div className="space-y-4">
                    {jobOpenings.map((job, i) => (
                        <AnimatedDiv key={job.title} stagger={i * 100} className="bg-white p-6 rounded-lg shadow-sm border border-stone/20">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-center">
                                <div>
                                    <h3 className="text-xl font-bold text-navy">{job.title}</h3>
                                    <p className="text-green-dark font-semibold">{job.location} &bull; {job.type}</p>
                                </div>
                                <button className="bg-navy text-white px-5 py-2 rounded-md font-semibold hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5 mt-4 sm:mt-0">Apply Now</button>
                            </div>
                            <p className="mt-4 text-brown-dark">{job.description}</p>
                        </AnimatedDiv>
                    ))}
                 </div>
            </AnimatedDiv>
            <AnimatedDiv className="bg-stone/10 p-8 rounded-lg text-center">
                 <h3 className="text-xl font-bold text-navy">Don't see a role for you?</h3>
                 <p className="mt-2 text-brown-dark">We are always looking for talented individuals. Send your resume to <a href="mailto:careers@bloombakehouse.com" className="text-navy font-semibold hover:underline">careers@bloombakehouse.com</a>.</p>
            </AnimatedDiv>
        </div>
    </PageWrapper>
);

const ContactPage = () => (
    <PageWrapper
        title="Get in Touch"
        subtitle="We're here to help. Reach out to our team for sales inquiries, quotes, or general questions."
    >
        <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Info & Form */}
            <div className="space-y-12">
                <AnimatedDiv>
                    <h3 className="font-serif text-2xl font-bold text-navy mb-4">Our Location & Hours</h3>
                    <address className="not-italic text-brown-dark leading-relaxed mb-4">
                        Bloom Bakehouse HQ<br/>
                        123 Bakery Lane<br/>
                        Food City, FC 12345<br/>
                    </address>
                    <p className="text-brown-dark"><strong>Sales:</strong> <a href="mailto:sales@bloombakehouse.com" className="hover:underline">sales@bloombakehouse.com</a></p>
                    <p className="text-brown-dark"><strong>Phone:</strong> <a href="tel:+1234567890" className="hover:underline">+1 (234) 567-890</a></p>
                    <p className="mt-2 text-brown-dark"><strong>Hours:</strong> Mon-Fri, 9am - 5pm</p>
                </AnimatedDiv>
                
                <AnimatedDiv stagger={100} className="bg-white p-8 rounded-lg shadow-lg">
                    <h3 className="font-serif text-2xl font-bold text-navy mb-6">Send us a Message</h3>
                    <form className="space-y-5">
                        <div className="grid sm:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-semibold text-brown-dark mb-1">Full Name</label>
                                <input type="text" id="name" name="name" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                            </div>
                             <div>
                                <label htmlFor="company" className="block text-sm font-semibold text-brown-dark mb-1">Company Name</label>
                                <input type="text" id="company" name="company" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                            </div>
                        </div>
                         <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-brown-dark mb-1">Email Address</label>
                            <input type="email" id="email" name="email" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                        </div>
                        <div>
                            <label htmlFor="inquiry-type" className="block text-sm font-semibold text-brown-dark mb-1">Inquiry Type</label>
                            <select id="inquiry-type" name="inquiry-type" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50">
                                <option>General Question</option>
                                <option>Bulk/Export Inquiry</option>
                                <option>Partnership</option>
                            </select>
                        </div>
                         <div>
                            <label htmlFor="message" className="block text-sm font-semibold text-brown-dark mb-1">Message</label>
                            <textarea id="message" name="message" rows={5} className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-navy text-white px-8 py-3 rounded-md font-bold hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5 hover:shadow-lg">Submit Inquiry</button>
                        </div>
                    </form>
                </AnimatedDiv>
            </div>
            
            {/* Right Column: Map */}
            <AnimatedDiv stagger={150} className="lg:sticky lg:top-32 h-96 lg:h-[calc(100vh-10rem)] w-full">
                <div className="w-full h-full rounded-lg overflow-hidden shadow-xl border-4 border-white">
                     <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2155331614743!2d-73.98785368459365!3d40.75734897932692!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6434227%3A0x1d32a004b7be6a6!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1678886504953!5m2!1sen!2sus" 
                        width="100%" 
                        height="100%" 
                        style={{border:0}} 
                        allowFullScreen={true}
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Map of Location"
                        >
                    </iframe>
                </div>
            </AnimatedDiv>
        </div>
    </PageWrapper>
);

const CataloguePage = () => (
     <PageWrapper
        title="Product Catalogue"
        subtitle="Browse our complete collection of premium bakery products in our comprehensive catalogue."
    >
        <div className="max-w-4xl mx-auto space-y-16">
            <AnimatedDiv className="bg-white p-12 rounded-lg shadow-xl text-center">
                 <h2 className="font-serif text-3xl font-bold text-navy mb-4">Download Instantly</h2>
                 <p className="text-brown-dark mb-8">Get the latest version of our product catalogue in PDF format, complete with product details, specifications, and ordering information.</p>
                 <a href="/bloom-bakehouse-catalogue-2024.pdf" download className="inline-flex items-center justify-center bg-navy text-white px-10 py-4 rounded-full font-bold hover:bg-opacity-90 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                    <DownloadIcon />
                    Download 2024 Catalogue (PDF)
                 </a>
            </AnimatedDiv>
            
            <AnimatedDiv stagger={100} className="bg-stone/10 p-12 rounded-lg">
                <h2 className="font-serif text-3xl font-bold text-navy mb-6 text-center">Request a Physical Copy</h2>
                 <form className="max-w-lg mx-auto space-y-5">
                     <div>
                        <label htmlFor="physical-name" className="block text-sm font-semibold text-brown-dark mb-1">Full Name</label>
                        <input type="text" id="physical-name" name="name" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white" />
                    </div>
                     <div>
                        <label htmlFor="physical-company" className="block text-sm font-semibold text-brown-dark mb-1">Company Name</label>
                        <input type="text" id="physical-company" name="company" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white" />
                    </div>
                     <div>
                        <label htmlFor="physical-address" className="block text-sm font-semibold text-brown-dark mb-1">Full Mailing Address</label>
                        <textarea id="physical-address" name="address" rows={4} placeholder="Street Address, City, State, Postal Code, Country" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white"></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full bg-navy text-white px-8 py-3 rounded-md font-bold hover:bg-opacity-90 transition-colors transform hover:-translate-y-0.5 hover:shadow-lg">Request Copy</button>
                    </div>
                 </form>
            </AnimatedDiv>
        </div>
    </PageWrapper>
);

const IndustrialVisitPage = () => {
    const visitBenefits = [
        { title: "See Our Process", description: "Witness our blend of traditional techniques and modern technology firsthand.", icon: "🔬" },
        { title: "Meet the Experts", description: "Connect with our operations and product development teams.", icon: "👩‍🍳" },
        { title: "Taste the Difference", description: "Sample freshly baked products straight from our state-of-the-art ovens.", icon: "🥐" },
        { title: "Discuss Your Needs", description: "A perfect opportunity for a face-to-face consultation to find your perfect solution.", icon: "💬" }
    ];

    const galleryImages = [
        "https://images.pexels.com/photos/2251213/pexels-photo-2251213.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/7459426/pexels-photo-7459426.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
        "https://images.pexels.com/photos/8573216/pexels-photo-8573216.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ];

    return (
        <PageWrapper
            title="Experience Our Craftsmanship Firsthand"
            subtitle="We invite our B2B partners to schedule a visit to our state-of-the-art facility to see how quality and passion come together."
        >
            <div className="grid lg:grid-cols-5 gap-12">
                <div className="lg:col-span-3">
                    <AnimatedDiv className="mb-12">
                        <h2 className="font-serif text-3xl font-bold text-navy mb-6">Why Visit Us?</h2>
                        <div className="grid md:grid-cols-2 gap-6">
                            {visitBenefits.map((benefit, i) => (
                                <div key={benefit.title} className="flex items-start gap-4">
                                    <div className="text-3xl mt-1">{benefit.icon}</div>
                                    <div>
                                        <h3 className="font-bold text-lg text-brown-dark">{benefit.title}</h3>
                                        <p className="text-brown-dark/90">{benefit.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </AnimatedDiv>
                    <AnimatedDiv stagger={100} className="">
                        <h2 className="font-serif text-3xl font-bold text-navy mb-6">Our Facility in Action</h2>
                        <div className="grid grid-cols-3 gap-4">
                            {galleryImages.map((img, i) => (
                                <div key={i} className="aspect-w-1 aspect-h-1 rounded-lg overflow-hidden shadow-lg">
                                    <img src={img} alt={`Facility view ${i+1}`} className="w-full h-full object-cover"/>
                                </div>
                            ))}
                        </div>
                    </AnimatedDiv>
                </div>
                <AnimatedDiv stagger={200} className="lg:col-span-2 bg-white p-8 rounded-lg shadow-lg">
                    <h3 className="font-serif text-2xl font-bold text-navy mb-6">Schedule a Visit</h3>
                    <form className="space-y-5">
                         <div>
                            <label htmlFor="visit-name" className="block text-sm font-semibold text-brown-dark mb-1">Full Name</label>
                            <input type="text" id="visit-name" name="name" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                        </div>
                         <div>
                            <label htmlFor="visit-company" className="block text-sm font-semibold text-brown-dark mb-1">Company Name</label>
                            <input type="text" id="visit-company" name="company" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                        </div>
                        <div>
                            <label htmlFor="visit-email" className="block text-sm font-semibold text-brown-dark mb-1">Email Address</label>
                            <input type="email" id="visit-email" name="email" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                        </div>
                         <div>
                            <label htmlFor="visit-date" className="block text-sm font-semibold text-brown-dark mb-1">Preferred Date</label>
                            <input type="date" id="visit-date" name="date" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50" />
                        </div>
                         <div>
                            <label htmlFor="visit-message" className="block text-sm font-semibold text-brown-dark mb-1">Message</label>
                            <textarea id="visit-message" name="message" rows={4} placeholder="Any specific interests or questions?" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-cream/50"></textarea>
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-navy text-white px-8 py-3 rounded-md font-bold hover:bg-opacity-90 transition-all transform hover:-translate-y-0.5 hover:shadow-lg">Request Visit</button>
                        </div>
                    </form>
                </AnimatedDiv>
            </div>
        </PageWrapper>
    );
};

const ChefClassesPage = () => {
    const classes = [
        {
            title: "The Art of Viennoiserie",
            description: "A deep dive into perfecting the bake for our signature croissants and danishes. Learn lamination theory, proofing science, and finishing techniques.",
            image: "https://images.pexels.com/photos/1126359/pexels-photo-1126359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            title: "Plating Desserts with Signature Tart Shells",
            description: "Transform our versatile tart shells into stunning, profitable dessert creations. This session covers flavor pairings, modern plating, and garnish skills.",
            image: "https://images.pexels.com/photos/140831/pexels-photo-140831.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        },
        {
            title: "Savory Sensations: Beyond the Basics",
            description: "Explore innovative applications for our savory product line, from gourmet sausage rolls to unique canapés perfect for event catering.",
            image: "https://images.pexels.com/photos/1095550/pexels-photo-1095550.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
        }
    ];

    return (
        <PageWrapper
            title="Elevate Your Craft: Exclusive Chef Demos"
            subtitle="Join us for intimate, hands-on sessions designed to inspire creativity and showcase the versatility of our products."
        >
            <div className="max-w-5xl mx-auto space-y-16">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {classes.map((session, i) => (
                        <AnimatedDiv key={session.title} stagger={i * 100} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
                            <div className="overflow-hidden h-56">
                                <img src={session.image} alt={session.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="font-serif text-2xl font-bold text-navy">{session.title}</h3>
                                <p className="mt-3 text-brown-dark flex-grow">{session.description}</p>
                                <button className="mt-6 font-semibold text-navy self-start">Learn More &rarr;</button>
                            </div>
                        </AnimatedDiv>
                    ))}
                </div>
                <AnimatedDiv stagger={100} className="bg-stone/10 p-12 rounded-lg">
                    <h2 className="font-serif text-3xl font-bold text-navy mb-6 text-center">Interested in Future Classes?</h2>
                    <p className="text-brown-dark text-center max-w-2xl mx-auto mb-8">Sign up to be the first to know about new demonstration sessions, workshops, and exclusive culinary events.</p>
                     <form className="max-w-lg mx-auto space-y-5">
                         <div className="grid sm:grid-cols-2 gap-5">
                             <div>
                                <label htmlFor="class-name" className="block text-sm font-semibold text-brown-dark mb-1">Full Name</label>
                                <input type="text" id="class-name" name="name" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white" />
                            </div>
                             <div>
                                <label htmlFor="class-company" className="block text-sm font-semibold text-brown-dark mb-1">Company Name</label>
                                <input type="text" id="class-company" name="company" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white" />
                            </div>
                        </div>
                         <div>
                            <label htmlFor="class-email" className="block text-sm font-semibold text-brown-dark mb-1">Email Address</label>
                            <input type="email" id="class-email" name="email" className="w-full px-4 py-2 rounded-md border border-stone/30 focus:ring-2 focus:ring-navy transition bg-white" />
                        </div>
                        <div>
                            <button type="submit" className="w-full bg-navy text-white px-8 py-3 rounded-md font-bold hover:bg-opacity-90 transition-colors transform hover:-translate-y-0.5 hover:shadow-lg">Notify Me</button>
                        </div>
                     </form>
                </AnimatedDiv>
            </div>
        </PageWrapper>
    );
};

// --- MAIN APP COMPONENT ---
const App = () => {
    const [currentPage, setCurrentPage] = useState('home');
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        // Initial fade-in for the whole app
        setIsMounted(true);
    }, []);

    const handleNavigate = (page) => {
        if (page === currentPage || isTransitioning) return;

        setIsTransitioning(true);
        setTimeout(() => {
            setCurrentPage(page);
            window.scrollTo(0, 0);
            // Let content render, then fade in
            setTimeout(() => setIsTransitioning(false), 50);
        }, 250); // This should match the fade-out duration
    };

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <HomePage onNavigate={handleNavigate} />;
            case 'products':
                return <ProductsPage onNavigate={handleNavigate} />;
            case 'product-detail':
                return <ProductDetailPage onNavigate={handleNavigate} />;
            case 'about':
                return <AboutPage />;
            case 'services':
                return <ServicesPage />;
            case 'team':
                return <TeamPage />;
            case 'careers':
                return <CareersPage />;
            case 'contact':
                return <ContactPage />;
            case 'catalogue':
                return <CataloguePage />;
            case 'industrial-visit':
                return <IndustrialVisitPage />;
            case 'chef-classes':
                return <ChefClassesPage />;
            default:
                return <HomePage onNavigate={handleNavigate} />;
        }
    };

    return (
        <div className={`bg-cream font-sans transition-opacity duration-500 ${isMounted ? 'opacity-100' : 'opacity-0'}`}>
            <Header onNavigate={handleNavigate} currentPage={currentPage} />
            <main className={`transition-opacity duration-250 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
                {renderPage()}
            </main>
            <Footer onNavigate={handleNavigate} />
        </div>
    );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}