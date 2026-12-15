import Link from "next/link";
import ButtonK from "../components/ui/button";

const Navbar = () => {
  const navLink =
    "text-zinc-400 hover:text-white transition-colors cursor-pointer";
  return (
    <div className="h-20 w-full flex items-center justify-between px-10">
      <section className=" flex gap-2 items-center">
        <img src="/icon.png" alt="kritiq icon" className="h-10" />
        <h3 className="tracking-wider">Kritiq</h3> <span>beta</span>
      </section>
      <section className="flex gap-10">
        <Link href="/features" className={navLink}>
          Features
        </Link>
        <Link href="/pricing" className={navLink}>
          Pricing
        </Link>
        <Link href="/blog" className={navLink}>
          Blog
        </Link>
      </section>
      <section className="flex gap-5 ">
        <Link href="/login">
          <ButtonK text="login" varient="outline"></ButtonK>
        </Link>
        <Link href="/register">
          <ButtonK text="Get Started" varient="primary"></ButtonK>
        </Link>
      </section>
    </div>
  );
};

export default Navbar;
