import HeaderLanding from '@organisms/HeaderLanding';
import MainLanding from '@organisms/MainLanding';
import Footer from '@organisms/shared/Footer';

export default function LandingPage() {
  return (
    <div className="bg-background flex min-h-screen flex-col">
      <HeaderLanding />
      <MainLanding />
      <Footer />
    </div>
  );
}
