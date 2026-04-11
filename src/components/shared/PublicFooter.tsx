import Image from "next/image";
import Link from "next/link";

const PublicFooter = () => {
  return (
    <footer className="bg-[#1a1a2e] text-white py-6 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-sm">
        <div className="flex items-center gap-2">
          Powered by{" "}
          <Link href="/" className="flex items-center gap-2">
            <Image
              alt="akij logo"
              src="/akij-logo.png"
              width={100}
              height={100}
              className="h-10 w-auto"
            />
          </Link>
        </div>

        <div className="flex items-center gap-8 mt-4 md:mt-0">
          <div className="flex items-center gap-2">
            <span>Helpline</span>
            <span className="font-medium">+88 011020202505</span>
          </div>
          <div className="flex items-center gap-2">
            <span>✉️</span>
            <a href="mailto:support@akij.work" className="hover:text-blue-400">
              support@akij.work
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
