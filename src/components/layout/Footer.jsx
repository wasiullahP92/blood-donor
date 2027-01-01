import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, Heart, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { BLOOD_GROUPS } from '../../data/mockDonors';

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DC2626] text-white shadow-sm">
                <Droplet className="h-5 w-5 fill-current" />
              </span>
              <span className="font-[var(--font-display)] text-lg font-extrabold text-white">
                Life<span className="text-[#EF4444]">Drop</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-400">
              A voluntary blood donor availability directory connecting communities across
              Pakistan. LifeDrop is not a medical or emergency service—in an emergency,
              also contact your nearest hospital or blood bank.
            </p>
          </div>

          {/* Directory Links */}
          <div>
            <h3 className="mb-3.5 text-sm font-bold text-white">{t('footerPlatform')}</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  {t('navHome')}
                </Link>
              </li>
              <li>
                <Link to="/donors" className="transition-colors hover:text-white">
                  {t('navFindDonors')}
                </Link>
              </li>
              <li>
                <Link to="/requests" className="transition-colors hover:text-white">
                  {t('navRequests')}
                </Link>
              </li>
              <li>
                <Link to="/become-donor" className="transition-colors hover:text-white">
                  {t('navBecomeDonor')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  {t('navAbout')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Blood Groups */}
          <div>
            <h3 className="mb-3.5 text-sm font-bold text-white">{t('bloodGroupsLabel')}</h3>
            <div className="flex flex-wrap gap-2">
              {BLOOD_GROUPS.map((group) => (
                <Link
                  key={group}
                  to={`/donors?group=${encodeURIComponent(group)}`}
                  className="inline-flex min-h-8 items-center rounded-lg border border-gray-700 bg-gray-800/70 px-3 py-1 text-xs font-semibold text-gray-200 transition-colors hover:border-[#DC2626] hover:bg-[#DC2626] hover:text-white"
                >
                  {group}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal & Trust */}
          <div>
            <h3 className="mb-3.5 text-sm font-bold text-white">{t('footerTrust')}</h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#EF4444]" />
                <a
                  href="mailto:hello@lifedrop.org"
                  className="transition-colors hover:text-white"
                >
                  hello@lifedrop.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#EF4444]" />
                <span>Pakistan Donor Network</span>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-white">
                  {t('footerPrivacy')}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition-colors hover:text-white">
                  {t('footerTerms')}
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <ShieldCheck className="h-4 w-4 text-[#EF4444]" />
                  <span>{t('footerLogin')}</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-800 pt-6 text-xs text-gray-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} LifeDrop Directory. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Built with <Heart className="h-3.5 w-3.5 fill-[#DC2626] text-[#DC2626]" /> for
            voluntary blood donor communities
          </p>
        </div>
      </div>
    </footer>
  );
}
