import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Heart, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BLOOD_GROUPS } from '../../data/mockDonors';

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D62839] text-white">
                <Droplet className="h-4 w-4 fill-current" />
              </span>
              <span className="font-[var(--font-display)] text-lg font-extrabold text-[#202431]">
                Life<span className="text-[#D62839]">Drop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#777777]">
              A simple, accessible community directory connecting people with voluntary
              blood donors in their city.
            </p>
          </div>

          {/* Directory Links */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#202431]">Directory</h3>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li>
                <Link to="/" className="transition-colors hover:text-[#D62839]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/donors" className="transition-colors hover:text-[#D62839]">
                  Find Blood Donors
                </Link>
              </li>
              <li>
                <Link to="/become-donor" className="transition-colors hover:text-[#D62839]">
                  Register as Donor
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#D62839]">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Blood Groups */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#202431]">Blood Groups</h3>
            <div className="flex flex-wrap gap-2">
              {BLOOD_GROUPS.map((group) => (
                <Link
                  key={group}
                  to={`/donors?group=${encodeURIComponent(group)}`}
                  className="inline-flex min-h-8 items-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FB] px-3 py-1 text-xs font-semibold text-[#202431] transition-colors hover:border-[#D62839]/40 hover:bg-[#FFF1F2] hover:text-[#D62839]"
                >
                  {group}
                </Link>
              ))}
            </div>
          </div>

          {/* Community & Account */}
          <div>
            <h3 className="mb-3 text-sm font-bold text-[#202431]">Community</h3>
            <ul className="space-y-2.5 text-sm text-[#777777]">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#D62839]" />
                <span>hello@lifedrop.org</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D62839]" />
                <span>Multi-City Donor Network</span>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#D62839]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#D62839]" />
                  <span>Donor &amp; Admin Login</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#777777] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} LifeDrop Directory. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Built with <Heart className="h-3.5 w-3.5 fill-[#D62839] text-[#D62839]" /> for
            voluntary blood donor communities
          </p>
        </div>
      </div>
    </footer>
  );
}
