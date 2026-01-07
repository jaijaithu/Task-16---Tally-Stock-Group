import { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

export default function Navbar({ toggleSidebar }) {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      ref={dropdownRef}
      className="bg-linear-to-r from-emerald-600 to-teal-700 text-white p-4 flex justify-between items-center sticky top-0 z-40 shadow-lg font-inter"
    >
      <div className="flex items-center space-x-4 md:space-x-6">
        <button
          onClick={toggleSidebar}
          className="md:hidden focus:outline-none cursor-pointer"
        >
          <FontAwesomeIcon icon={faBars} className="text-2xl" />
        </button>
        <h1 className="text-2xl font-extrabold tracking-wide">Tally React</h1>

        <div className="hidden md:flex items-center space-x-4">
          <DropdownButton
            label="Company"
            shortcut="K"
            isOpen={openDropdown === "company"}
            onClick={() => toggleDropdown("company")}
          >
            <DropdownSection title="COMPANY">
              <DropdownItem name="Create" />
              <DropdownItem name="Alter" />
              <DropdownItem name="Change" />
              <DropdownItem name="Select" />
              <DropdownItem name="Shut" />
            </DropdownSection>
            <DropdownSection title="ONLINE ACCESS">
              <DropdownItem name="Connect" />
              <DropdownItem name="Remote Access" />
              <DropdownItem name="Browser Access" />
            </DropdownSection>
            <DropdownSection title="CONFIGURE">
              <DropdownItem name="Features" />
              <DropdownItem name="Security" />
              <DropdownItem name="TallyVault" />
              <DropdownItem name="Online Access" />
            </DropdownSection>
          </DropdownButton>

          <DropdownButton
            label="Data"
            shortcut="Y"
            isOpen={openDropdown === "data"}
            onClick={() => toggleDropdown("data")}
          >
            <DropdownSection title="COMPANY DATA">
              <DropdownItem name="Backup" />
              <DropdownItem name="Restore" />
              <DropdownItem name="Split" />
            </DropdownSection>
            <DropdownSection title="CONFIGURE">
              <DropdownItem name="Data Path" />
            </DropdownSection>
          </DropdownButton>
        </div>
      </div>

      <div className="absolute left-1/2 transform -translate-x-1/2 hidden md:flex items-center">
        <button
          onClick={() => navigate("/dashboard")}
          className="px-5 py-2 rounded-lg bg-teal-800 hover:bg-emerald-600 transition-colors duration-200 flex items-center space-x-2 font-semibold shadow-lg"
        >
          <span className="font-bold text-emerald-200">G :</span>
          <span className="text-white">Home</span>
        </button>
      </div>

      <div className="flex items-center space-x-3">
        <div className="hidden md:flex items-center space-x-3">
          <DropdownButton
            label="Import"
            shortcut="0"
            isOpen={openDropdown === "import"}
            onClick={() => toggleDropdown("import")}
          >
            <DropdownSection title="COMPANY DATA">
              <DropdownItem name="Masters" />
              <DropdownItem name="Transactions" />
            </DropdownSection>
            <DropdownSection title="EXCEPTIONS">
              <DropdownItem name="Bank Details" />
              <DropdownItem name="Bank Statements" />
              <DropdownItem name="Manage" />
              <DropdownItem name="Configuration" />
            </DropdownSection>
          </DropdownButton>

          <DropdownButton
            label="Export"
            shortcut="E"
            isOpen={openDropdown === "export"}
            onClick={() => toggleDropdown("export")}
          >
            <DropdownSection title="COMPANY DATA">
              <DropdownItem name="Masters" />
              <DropdownItem name="Transactions" />
              <DropdownItem name="Configuration" />
            </DropdownSection>
          </DropdownButton>

          <button className="px-3 py-2 rounded-md hover:bg-teal-800 transition-colors duration-200 flex items-center space-x-1 font-semibold bg-transparent">
            <span className="font-bold text-emerald-200">P :</span>
            <span>Print</span>
          </button>
        </div>

        <div className="md:hidden relative">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white text-2xl p-2"
          >
            <BsThreeDotsVertical />
          </button>

          {mobileMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 max-h-[70vh] overflow-y-auto bg-linear-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 text-gray-900 dark:text-white shadow-xl rounded-lg z-50 border border-emerald-500/30">
              

              <DropdownButtonMobile label="K : Company">
                <DropdownSection title="COMPANY">
                  <DropdownItem name="Create" />
                  <DropdownItem name="Alter" />
                  <DropdownItem name="Change" />
                  <DropdownItem name="Select" />
                  <DropdownItem name="Shut" />
                </DropdownSection>
                <DropdownSection title="ONLINE ACCESS">
                  <DropdownItem name="Connect" />
                  <DropdownItem name="Remote Access" />
                  <DropdownItem name="Browser Access" />
                </DropdownSection>
                <DropdownSection title="CONFIGURE">
                  <DropdownItem name="Features" />
                  <DropdownItem name="Security" />
                  <DropdownItem name="TallyVault" />
                  <DropdownItem name="Online Access" />
                </DropdownSection>
              </DropdownButtonMobile>

              <DropdownButtonMobile label="Y : Data">
                <DropdownSection title="COMPANY DATA">
                  <DropdownItem name="Backup" />
                  <DropdownItem name="Restore" />
                  <DropdownItem name="Split" />
                </DropdownSection>
                <DropdownSection title="CONFIGURE">
                  <DropdownItem name="Data Path" />
                </DropdownSection>
              </DropdownButtonMobile>

              <DropdownButtonMobile
                label="G : Home"
                onClick={() => navigate("/dashboard")}
              />

              <DropdownButtonMobile label="0 : Import">
                <DropdownSection title="COMPANY DATA">
                  <DropdownItem name="Masters" />
                  <DropdownItem name="Transactions" />
                </DropdownSection>
                <DropdownSection title="EXCEPTIONS">
                  <DropdownItem name="Bank Details" />
                  <DropdownItem name="Bank Statements" />
                  <DropdownItem name="Manage" />
                  <DropdownItem name="Configuration" />
                </DropdownSection>
              </DropdownButtonMobile>

              <DropdownButtonMobile label="E : Export">
                <DropdownSection title="COMPANY DATA">
                  <DropdownItem name="Masters" />
                  <DropdownItem name="Transactions" />
                  <DropdownItem name="Configuration" />
                </DropdownSection>
              </DropdownButtonMobile>

              <DropdownButtonMobile label="P : Print" />
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function DropdownButton({ label, shortcut, children, isOpen, onClick }) {
  return (
    <div className="relative">
      <button
        onClick={onClick}
        className={`px-3 py-2 rounded-md hover:bg-teal-800 transition-colors duration-200 flex items-center space-x-1 relative z-50 ${
          isOpen ? "bg-emerald-800" : ""
        }`}
      >
        <span className="font-bold text-emerald-200">{shortcut} :</span>
        <span>{label}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-linear-to-br from-emerald-50 via-white to-teal-50 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 text-gray-900 dark:text-white shadow-xl rounded-lg z-50 border border-emerald-500/30">
          {children}
        </div>
      )}
    </div>
  );
}

function DropdownButtonMobile({ label, children, onClick }) {
  const [open, setOpen] = useState(false);
  const handleClick = () => {
    if (onClick) onClick();
    else setOpen(!open);
  };

  return (
    <div className="border-b border-slate-200 dark:border-slate-600 last:border-none">
      <button
        onClick={handleClick}
        className="w-full px-4 py-2 text-left font-medium hover:bg-emerald-100 dark:hover:bg-slate-600 transition-colors duration-150 flex justify-between items-center"
      >
        {label}
        {children && <span>{open ? "▲" : "▼"}</span>}
      </button>
      {open && <div className="pl-4">{children}</div>}
    </div>
  );
}

function DropdownSection({ title, children }) {
  return (
    <div className="border-b border-slate-200 dark:border-slate-600 last:border-none">
      <div className="px-4 py-2 text-xs font-semibold uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-slate-700">
        {title}
      </div>
      <ul className="py-1">{children}</ul>
    </div>
  );
}

function DropdownItem({ name }) {
  return (
    <li>
      <a
        href="#"
        className="block px-4 py-2 text-sm hover:bg-emerald-100 dark:hover:bg-slate-600 transition-colors duration-150"
      >
        {name}
      </a>
    </li>
  );
}
