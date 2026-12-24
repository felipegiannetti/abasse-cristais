import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { NewsletterModal } from '@/components/NewsletterModal';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-area">
      <div className="aurora" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <NewsletterModal />
    </div>
  );
}
