import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Rooms", path: "/rooms" },
  { label: "PG", path: "/pg" },
  { label: "Jobs", path: "/jobs" },
  { label: "Education", path: "/education" },
  { label: "Business", path: "/business" },
  { label: "Collab", path: "/collaboration" },
  { label: "Events", path: "/events" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-dark/90 backdrop-blur-md" : "bg-dark"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 gap-2">
        <Link to="/" className="flex items-center gap-2 min-w-0 flex-1 md:flex-none">
          <img src={logo} alt="Stories from Bengaluru" className="h-8 w-auto flex-shrink-0" />
          <span className="font-heading font-bold text-white text-base sm:text-lg truncate">Stories from Bengaluru</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm font-body font-medium transition-colors duration-200 hover:text-primary ${
                location.pathname === l.path ? "text-primary" : "text-white/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden text-white p-2 -mr-2 flex-shrink-0 relative z-[52] rounded-full border border-white/10 bg-white/5 backdrop-blur-sm transition-colors hover:bg-white/10"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="md:hidden z-[60] h-dvh w-[88vw] max-w-[22rem] border-l border-white/10 bg-dark p-0 text-white"
        >
          <SheetHeader className="border-b border-white/10 px-5 py-5 text-left">
            <div className="flex items-center gap-3 pr-8">
              <img src={logo} alt="Stories from Bengaluru" className="h-10 w-auto flex-shrink-0" />
              <div className="min-w-0">
                <SheetTitle className="truncate font-heading text-base font-bold text-white">
                  Stories from Bengaluru
                </SheetTitle>
                <SheetDescription className="mt-1 text-sm text-white/60">
                  Everything Bengaluru, one platform
                </SheetDescription>
              </div>
            </div>
          </SheetHeader>

          <div className="flex h-[calc(100dvh-96px)] flex-col px-4 pb-5 pt-4">
            <p className="px-2 pb-3 font-body text-xs font-semibold uppercase tracking-[0.24em] text-primary/80">
              Menu
            </p>

            <div className="flex-1 overflow-y-auto pr-1">
              <div className="space-y-2">
                {navLinks.map((l, index) => {
                  const isActive = location.pathname === l.path;

                  return (
                    <Link
                      key={l.path}
                      to={l.path}
                      onClick={() => setOpen(false)}
                      className={`group flex items-center justify-between rounded-2xl border px-4 py-4 transition-all duration-200 ${
                        isActive
                          ? "border-primary/40 bg-primary/10 text-primary"
                          : "border-white/10 bg-white/5 text-white hover:border-white/20 hover:bg-white/10"
                      }`}
                    >
                      <span className="font-heading text-lg font-semibold">{l.label}</span>
                      <span
                        className={`font-body text-xs font-semibold uppercase tracking-[0.24em] ${
                          isActive ? "text-primary/80" : "text-white/40 group-hover:text-white/60"
                        }`}
                      >
                        {(index + 1).toString().padStart(2, "0")}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </nav>
  );
};

export default Navbar;