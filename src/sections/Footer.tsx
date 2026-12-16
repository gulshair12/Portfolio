import { profile } from "../data/portfolio";

const Footer = () => {
  return (
    <footer className="py-8 sm:py-10 border-t border-[#E5E5E5]">
      <div className="container-shell">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-[#6B6B6B]">
          <p>
            <span className="text-[#171717]">{profile.name}</span>
            <span className="mx-2 text-[#D4D4D4]" aria-hidden="true">
              /
            </span>
            <span>{profile.role}</span>
          </p>
          <p>
            <span className="sr-only">Copyright </span>
            <span aria-hidden="true">© </span>
            {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
