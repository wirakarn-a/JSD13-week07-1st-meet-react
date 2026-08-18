export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 border-t border-slate-800 text-slate-400 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        
        {/* Brand / Copyright Info */}
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-200">
            © 1990, 1991 Nintendo Co., Ltd.
          </p>
          <p className="text-xs text-slate-500">
            All rights reserved. Super Mario and Nintendo are registered trademarks.
          </p>
        </div>

        {/* Responsive Footer Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-red-400 transition-colors">Support</a>
          <a href="#" className="hover:text-red-400 transition-colors">Contact</a>
        </div>

      </div>
    </footer>
  );
}