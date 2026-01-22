import { CiLocationOn } from 'react-icons/ci';
import { FaShoppingBag, FaUserAlt } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount, setIsDrawerOpen } = useCart();

  return (
    <header className="px-[5%]">
      <div className="bg-[#81C408] flex flex-wrap justify-between gap-2 py-[14px] text-white text-sm rounded-[230px_100px] px-[32px]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <CiLocationOn aria-hidden="true" />
            <span>123 Green Street, New Delhi</span>
          </span>
          <a href="mailto:support@fruitables.example" className="inline-flex items-center gap-1 hover:underline">
            <MdEmail aria-hidden="true" />
            <span>EMAIL US</span>
          </a>
        </div>
        <div className="flex gap-4">
          <a href="#catalog" className="hover:text-yellow-200">
            Privacy Policy
          </a>
          <a href="#catalog" className="hover:text-yellow-200">
            Terms of Use
          </a>
          <a href="#catalog" className="hover:text-yellow-200">
            Returns
          </a>
        </div>
      </div>

      <div className="py-[18px] flex flex-wrap justify-between items-center gap-4 sticky top-0 z-10 bg-white">
        <div>
          <a href="#top" className="text-[2.2em] font-bold text-[#81C408]">
            Fruitables
          </a>
        </div>

        <nav aria-label="Primary navigation" className="flex flex-wrap gap-5 text-sm font-medium">
          <a href="#top" className="hover:text-[#81C408]">
            Home
          </a>
          <a href="#catalog" className="hover:text-[#81C408]">
            Shop
          </a>
          <a href="#offers" className="hover:text-[#81C408]">
            Offers
          </a>
          <a href="#testimonials" className="hover:text-[#81C408]">
            Reviews
          </a>
          <a href="#footer" className="hover:text-[#81C408]">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            aria-label={`Open shopping basket with ${itemCount} items`}
            className="relative inline-flex items-center gap-2 rounded-full border border-[#81C408] px-3 py-1.5 text-[#81C408] hover:bg-[#81C408] hover:text-white"
          >
            <FaShoppingBag size={18} aria-hidden="true" />
            <span className="text-xs font-bold">{itemCount}</span>
          </button>
          <span className="text-[#81C408]" aria-hidden="true">
            <FaUserAlt size={22} />
          </span>
        </div>
      </div>
    </header>
  );
}
