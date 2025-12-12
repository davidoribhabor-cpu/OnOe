import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-50 py-12">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-2xl font-bold tracking-tight mb-4 block">OnO Electric</span>
            <p className="text-slate-400 text-sm">
              Empowering Calgary homes with sustainable solar energy solutions.
            </p>
            <p className="text-slate-400 text-sm mt-2">
              <Link href="https://onoelectric.com" className="hover:text-white transition-colors">OnOElectric.Com</Link>
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="#services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="#incentives" className="hover:text-white transition-colors">Incentives</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#contact" className="hover:text-white transition-colors">Get a Quote</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-slate-400">
              <li>Calgary, Alberta</li>
              <li><Link href="mailto:ono.elect@gmail.com" className="hover:text-white transition-colors">ono.elect@gmail.com</Link></li>
              <li><Link href="tel:5872843076" className="hover:text-white transition-colors">587-284-3076</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Talk to Us</h3>
            <div className="space-y-3 text-slate-400">
              <p className="text-sm">Prefer direct contact? Reach us anytime.</p>
              <div className="flex gap-3">
                <Link href="mailto:ono.elect@gmail.com" className="px-4 py-2 rounded-lg bg-primary text-slate-950 font-semibold hover:opacity-90 transition-colors">Email</Link>
                <Link href="tel:5872843076" className="px-4 py-2 rounded-lg border border-slate-700 hover:border-primary hover:text-white transition-colors">Call</Link>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} OnO Electric. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}