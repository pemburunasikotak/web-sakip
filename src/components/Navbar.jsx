import { useState, useRef, useEffect } from "react";
import logo from "../aset/logoaset.png";
import { NavLink } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(null);
  const dropdownRef = useRef(null);

  const aboutMenu = [
    { href: "#about-sambutan", label: "Sambutan" },
    { href: "#about-visi-misi", label: "Visi & Misi" },
    { href: "#about-struktur", label: "Struktur Organisasi" },
  ];

  const layananMenu = [
    { href: "#services-sewa-aset", label: "Layanan Sewa Aset" },
    { href: "#services-sewa-pelatihan", label: "Layanan Sewa Pelatihan" },
    { href: "#services-tenaga", label: "Layanan Tenaga Ahli" },
    { href: "#services-pengujian", label: "Layanan Pengujian Laboratorium" },
    { href: "#services-bisnis", label: "Layanan Bisnis Jasa dan Produksi" },
    { href: "#services-layanan-bahasa", label: "Layanan Bahasa" },
    { href: "#services-politeknik", label: "Layanan Poliklinik" },
    {
      href: "#services-layanan-jasa",
      label: "Layanan Jasa Produksi Laboratorium",
    },
    { href: "#services-informasi-tarif", label: "Informasi Tarif" },
  ];

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-blue-900 text-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-6 py-3 flex flex-col md:flex-row justify-between items-center">
        {/* Baris pertama: Logo dan Menu */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link to="/" className="flex items-center space-x-2">
            <img
              src={logo}
              alt="Logo Sakip PPNS"
              className="h-12 w-12 object-contain"
            />
            <span className="text-white font-bold text-xl">SAKIP PPNS</span>
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white"
          >
            ☰
          </button>
        </div>

        {/* Baris pertama: Menu Utama */}
        <div
          className="hidden md:flex space-x-8 text-white font-semibold items-center relative"
          ref={dropdownRef}
        >
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `hover:text-blue-400 ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Beranda
          </NavLink>

          <div className="relative">
            <button
              onClick={() =>
                setIsDropdownOpen(isDropdownOpen === "about" ? null : "about")
              }
              className="hover:text-blue-400 flex items-center focus:outline-none"
            >
              Rencana Induk Pengembangan ▾
            </button>
            {isDropdownOpen === "about" && (
              <div className="absolute left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg py-2 z-50">
                {aboutMenu.map((item) => (
                  <HashLink
                    key={item.href}
                    smooth
                    to={`/about${item.href}`} 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    {item.label}
                  </HashLink>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() =>
                setIsDropdownOpen(
                  isDropdownOpen === "layanan" ? null : "layanan"
                )
              }
              className="hover:text-blue-400 flex items-center focus:outline-none"
            >
              Layanan ▾
            </button>
            {isDropdownOpen === "layanan" && (
              <div className="absolute left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg py-2 z-50">
                {layananMenu.map((item) => (
                  <HashLink
                    key={item.href}
                    smooth
                    to={`/services${item.href}`} 
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    {item.label}
                  </HashLink>
                ))}
              </div>
            )}
          </div>

          <NavLink
            to="/innovation"
            className={({ isActive }) =>
              `hover:text-blue-400 ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Produk Inovasi
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `hover:text-blue-400 ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Kontak Kami
          </NavLink>
        </div>
      </div>

      {/* Baris kedua: Informasi Kontak */}
      {/* <div className="bg-blue-800 text-white py-2 md:flex justify-between items-center container mx-auto px-6 hidden">
        <div className="flex space-x-6 text-sm">
          <span>Jl. Teknik Kimia, Kampus ITS Sukolilo Surabaya, Jawa Timur</span>
          <span>humas@ppns.ac.id</span>
          <span>031-5947186 (08.00-16.00 WIB)</span>
        </div>
      </div> */}

      {isOpen && (
        <div className="md:hidden bg-blue-900 text-white px-4 py-2 space-y-2">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `block ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Beranda
          </NavLink>

          <details className="block">
            <summary className="cursor-pointer py-2">Tentang Kami</summary>
            <div className="pl-4">
              {aboutMenu.map((item) => (
                <NavLink
                  key={item.href}
                  to={`/about${item.href}`}
                  className={({ isActive }) =>
                    `block py-1 ${isActive ? "text-blue-400 font-bold" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </details>

          <details className="block">
            <summary className="cursor-pointer py-2">Layanan</summary>
            <div className="pl-4">
              {layananMenu.map((item) => (
                <NavLink
                  key={item.href}
                  to={`/services${item.href}`}
                  className={({ isActive }) =>
                    `block py-1 ${isActive ? "text-blue-400 font-bold" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </details>

          <NavLink
            to="/innovation"
            className={({ isActive }) =>
              `block ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Produk Inovasi
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `block ${isActive ? "border-b-2 border-blue-400 pb-1" : ""}`
            }
          >
            Kontak Kami
          </NavLink>
        </div>
      )}
    </nav>
  );
}
