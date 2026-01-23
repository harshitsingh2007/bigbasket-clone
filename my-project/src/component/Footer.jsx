import { useId, useState } from 'react';
import { FaFacebook, FaTwitter, FaYoutube } from 'react-icons/fa';
import { FaLinkedin } from 'react-icons/fa6';

export default function Footer() {
  const emailId = useId();
  const [email, setEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (!email.includes('@')) {
      setSubscribedMsg('Please enter a valid email address.');
      return;
    }
    setSubscribedMsg('Subscribed to weekly produce updates.');
    setEmail('');
  };

  return (
    <footer className="bg-[#45595B] pt-[3em] text-white">
      <div className="px-[10%]">
        <div className="flex flex-wrap justify-between items-center gap-4 border-b-2 border-b-yellow-500 pb-[14px]">
          <div>
            <h2 className="text-[2em] font-bold text-[#81C408]">Fruitables</h2>
            <p className="text-yellow-400 text-[16px]">Fresh organic groceries</p>
          </div>

          <form onSubmit={handleSubscribe} className="flex flex-wrap items-center gap-2">
            <label htmlFor={emailId} className="sr-only">
              Subscribe to newsletter
            </label>
            <input
              id={emailId}
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email for weekly deals"
              className="rounded-full bg-white px-4 py-2 text-sm text-slate-900"
              required
            />
            <button
              type="submit"
              className="rounded-full bg-[#81C408] px-4 py-2 text-sm font-semibold text-white hover:bg-[#6da706]"
            >
              Subscribe
            </button>
          </form>

          <div className="flex gap-4 text-yellow-400" aria-label="Social links">
            <FaTwitter size={22} aria-hidden="true" />
            <FaFacebook size={22} aria-hidden="true" />
            <FaYoutube size={22} aria-hidden="true" />
            <FaLinkedin size={22} aria-hidden="true" />
          </div>
        </div>

        {subscribedMsg ? (
          <p role="status" className="mt-2 text-xs text-yellow-300">
            {subscribedMsg}
          </p>
        ) : null}

        <div className="grid grid-cols-1 gap-6 pt-[24px] pb-[32px] sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-lg font-semibold">Why People Like Us</h3>
            <p className="pt-2 text-sm leading-relaxed text-[#A2A89B]">
              Farm-direct seasonal fruits, crisp vegetables, and same-day doorstep delivery.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Shop Info</h3>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-[#A2A89B]">
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
              <li>Return Policy</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Account</h3>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-[#A2A89B]">
              <li>My Account</li>
              <li>Shopping Basket</li>
              <li>Wishlist</li>
              <li>Order History</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Contact</h3>
            <ul className="mt-2 flex flex-col gap-1.5 text-sm text-[#A2A89B]">
              <li>Address: 123 Green Street</li>
              <li>Email: support@fruitables.example</li>
              <li>Hours: Daily 7am – 10pm</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
