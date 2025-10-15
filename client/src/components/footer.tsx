import { motion } from "framer-motion";
import { FaLinkedin, FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-16" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gradient">Remarkable Entertainments</h3>
            <p className="text-gray-600 font-medium leading-relaxed">
              Creating extraordinary experiences through innovative technology and creative excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-6 text-black">Services</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-mice"
                >
                  MICE
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-brand"
                >
                  Brand Experience
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-entertainment"
                >
                  Entertainment Events
                </button>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-6 text-black">Company</h4>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("work")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-work"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-6 text-black">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <motion.a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.2 }}
                data-testid="footer-social-linkedin"
              >
                <FaLinkedin size={24} />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.2 }}
                data-testid="footer-social-facebook"
              >
                <FaFacebookF size={24} />
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-600 hover:text-blue-600 transition-colors"
                whileHover={{ scale: 1.2 }}
                data-testid="footer-social-instagram"
              >
                <FaInstagram size={24} />
              </motion.a>
            </div>
            <p className="text-gray-600 font-medium">hello@remarkableentertainments.com</p>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-200 mt-12 pt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-600 font-medium" data-testid="footer-copyright">
            &copy; 2024 Remarkable Entertainments. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
