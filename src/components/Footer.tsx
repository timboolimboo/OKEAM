import Link from "next/link";
import { Logo } from "@/components/Logo";
import { NewsletterForm } from "@/components/NewsletterForm";
import { contact, legalLinks, navLinks, social } from "@/content/site";

export function Footer() {
  return (
    <footer className="on-brand bg-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" aria-label="OKEAM home" className="inline-flex rounded-full">
            <Logo variant="white" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            OKEAM rescues and rehabilitates sea turtles on Madeira, then takes them back to the ocean.
          </p>
        </div>
        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wide">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/support" className="underline-offset-4 hover:underline">
                Get involved
              </Link>
            </li>
            <li>
              <Link href="/adopt#faq" className="underline-offset-4 hover:underline">
                Good to know
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-sm font-semibold tracking-wide">Contact</h2>
          <address className="mt-4 space-y-1 text-sm not-italic leading-relaxed">
            <Link href="/contact" className="underline-offset-4 hover:underline">
              Write to the station
            </Link>
            {contact.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <span className="block text-xs">{contact.addressNote}</span>
            <span className="mt-3 block">
              <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:underline">
                {contact.email}
              </a>
              <span className="mt-0.5 block text-xs">{contact.emailNote}</span>
            </span>
            <span className="mt-2 block">
              {contact.phone}
              <span className="mt-0.5 block text-xs">{contact.phoneNote}</span>
            </span>
          </address>
        </div>
        <NewsletterForm />
      </div>
      <div className="border-t border-white/25">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} OKEAM. Registered NGO on Madeira.</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="underline-offset-4 hover:underline">
                {link.label}
              </Link>
            ))}
            <a href={social.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
              {social.handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
