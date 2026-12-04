import Link from "next/link";
import ArrowIcon from "@/components/ArrowIcon";
import Image from 'next/image';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main section-wrap">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" href="/" aria-label="Sundaram Mutual home">
            <Image
            src="/blog/30_Years_logo.svg"
            alt="Sundaram Mutual Logo"
            width={220}
            height={80}
            priority
            className="img-fluid"
          />
          </Link>
          <p>
            Explore smart perspectives on business, investing and the future
            of financial decisions.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <div>
            <span className="footer-heading">Explore</span>
            <Link href="/blog">All articles</Link>
            <Link href="/#articles">Latest insights</Link>
            <Link href="/#tools">Financial tools</Link>
          </div>
          <div>
            <span className="footer-heading">Company</span>
            <Link href="/#top">About us</Link>
            <Link href="mailto:hello@sundarammutual.com">Contact</Link>
            <Link href="/#top">Privacy policy</Link>
          </div>
          <div>
            <span className="footer-heading">Stay connected</span>
            <Link href="mailto:hello@sundarammutual.com">
              Get in touch <span aria-hidden="true"><ArrowIcon direction="up-right" /></span>
            </Link>
            <Link href="/blog">Read our latest</Link>
          </div>
        </nav>
      </div>
      <div className="footer-bottom section-wrap">
        <span>© {new Date().getFullYear()} Sundaram Mutual. All rights reserved.</span>
        <span>Building better financial futures, together.</span>
      </div>
    </footer>
  );
}
