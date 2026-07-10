import Link from "next/link";

export default function Footer() {
  return (
        <footer
        id="contact"
        className="bg-black text-white mt-20"
        >
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-black tracking-[4px]">
              STYLEHUB
            </h2>

            <p className="text-gray-400 mt-6">
              Premium fashion for Men & Women.
              Discover the latest trends and
              luxury collections.
            </p>

          </div>

          {/* Shop */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Shop
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link href="/men">
                  Men Collection
                </Link>
              </li>

              <li>
                <Link href="/women">
                  Women Collection
                </Link>
              </li>

              <li>
                <Link href="/new-arrivals">
                  New Arrivals
                </Link>
              </li>

            </ul>

          </div>

          {/* Customer Service */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Customer Care
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>Track Order</li>

              <li>Returns & Refunds</li>

              <li>Shipping Policy</li>

              <li>Privacy Policy</li>

              <li>Terms & Conditions</li>

            </ul>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold mb-6">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>📧 support@stylehub.com</li>

              <li>📞 +91 9876543210</li>

              <li>📍 Surat, Gujarat, India</li>

            </ul>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-16 pt-8">

          <div className="flex flex-col md:flex-row justify-between items-center">

            <p className="text-gray-500">
              © 2026 STYLEHUB. All Rights Reserved.
            </p>

            <div className="flex gap-6 mt-4 md:mt-0">

              <a href="#">
                Instagram
              </a>

              <a href="#">
                Facebook
              </a>

              <a href="#">
                Twitter
              </a>

              <a href="#">
                YouTube
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}