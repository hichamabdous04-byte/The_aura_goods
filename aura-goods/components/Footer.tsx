'use client';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-gray-600">
          <p className="font-playfair text-lg mb-2">The Aura Goods</p>
          <p className="text-sm">
            &copy; {year} The Aura Goods — Tous droits réservés / جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
