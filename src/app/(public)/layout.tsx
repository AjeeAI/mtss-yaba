import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      
      {/* flex-grow ensures the footer is pushed to the bottom on shorter pages */}
      <main className="flex-grow flex flex-col relative z-10">
        {children}
      </main>
      
      <Footer />
    </>
  );
}