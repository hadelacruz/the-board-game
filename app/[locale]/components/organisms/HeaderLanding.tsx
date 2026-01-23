import Logo from '@atoms/shared/Logo';
import NaviLinks from '@molecules/NaviLinks';
import MobileMenu from '@molecules/MobileMenu';
import ButtonPrimary from '@atoms/ButtonPrimary';

export default function HeaderLanding() {
  return (
    <header className="bg-background fixed top-0 right-0 left-0 z-50 flex h-20 items-center justify-between px-3 pt-4 pb-4 sm:h-25 sm:px-10">
      <Logo redirectTo={'/'} />
      <div className="flex items-center gap-2">
        <NaviLinks />
        <ButtonPrimary />
        <MobileMenu />
      </div>
    </header>
  );
}
