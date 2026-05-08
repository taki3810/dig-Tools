import { Globe, Mail, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-950 px-5 py-14 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <h2 className="text-2xl font-black">DigiTools</h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
            Premium digital tools for creators, professionals, and businesses.
            Work smarter with our suite of powerful tools.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Product</h3>
          <p className="mt-3 text-sm text-gray-400">Features</p>
          <p className="mt-2 text-sm text-gray-400">Pricing</p>
          <p className="mt-2 text-sm text-gray-400">Templates</p>
          <p className="mt-2 text-sm text-gray-400">Integrations</p>
        </div>

        <div>
          <h3 className="font-bold">Company</h3>
          <p className="mt-3 text-sm text-gray-400">About</p>
          <p className="mt-2 text-sm text-gray-400">Blog</p>
          <p className="mt-2 text-sm text-gray-400">Careers</p>
          <p className="mt-2 text-sm text-gray-400">Press</p>
        </div>

        <div>
          <h3 className="font-bold">Resources</h3>
          <p className="mt-3 text-sm text-gray-400">Documentation</p>
          <p className="mt-2 text-sm text-gray-400">Help Center</p>
          <p className="mt-2 text-sm text-gray-400">Community</p>
          <p className="mt-2 text-sm text-gray-400">Contact</p>
        </div>

        <div>
          <h3 className="font-bold">Social Links</h3>

          <div className="mt-4 flex gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-950">
              <Globe size={17} />
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-950">
              <Mail size={17} />
            </span>

            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-950">
              <MessageCircle size={17} />
            </span>
          </div>

          <p className="mt-5 text-sm text-gray-400">support@digitools.com</p>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col justify-between gap-4 border-t border-gray-800 pt-6 text-sm text-gray-500 md:flex-row">
        <p>© 2026 DigiTools. All rights reserved.</p>
        <p>Privacy Policy · Terms of Service · Cookies</p>
      </div>
    </footer>
  );
}