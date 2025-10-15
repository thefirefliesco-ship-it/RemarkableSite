import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedin, FaFacebookF, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { toast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you soon.",
      });
      form.reset();
    },
    onError: (error) => {
      console.error("Contact form error:", error);
      toast({
        title: "Error sending message",
        description: "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: ContactFormData) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-5xl md:text-6xl font-bold mb-8 text-gradient"
            data-testid="contact-title"
          >
            Get In Touch
          </h2>
          <p
            className="text-lg text-black max-w-2xl mx-auto font-medium"
            data-testid="contact-description"
          >
            Ready to create something remarkable? Let's discuss your next event
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              data-testid="contact-info"
            >
              <h3 className="text-3xl font-bold mb-8 text-gradient">Let's Connect</h3>
              <div className="space-y-6">
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mr-4" style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}>
                    <Mail className="text-white" size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-bold text-black">Email</p>
                    <p className="text-gray-600 font-medium">hello@remarkableentertainments.com</p>
                  </div>
                </motion.div>
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mr-4" style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}>
                    <Phone className="text-white" size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-bold text-black">Phone</p>
                    <p className="text-gray-600 font-medium">+1 (555) 123-4567</p>
                  </div>
                </motion.div>
                <motion.div
                  className="flex items-center"
                  whileHover={{ x: 5 }}
                >
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mr-4" style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}>
                    <MapPin className="text-white" size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-bold text-black">Office</p>
                    <p className="text-gray-600 font-medium">123 Innovation District, Tech City</p>
                  </div>
                </motion.div>
              </div>

              {/* Social Media */}
              <div className="mt-10">
                <h4 className="text-xl font-bold mb-6 text-black">Follow Us</h4>
                <div className="flex space-x-4">
                  <motion.a
                    href="#"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    data-testid="social-linkedin"
                  >
                    <FaLinkedin className="text-white" size={20} />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    data-testid="social-facebook"
                  >
                    <FaFacebookF className="text-white" size={20} />
                  </motion.a>
                  <motion.a
                    href="#"
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-colors"
                    style={{ background: 'linear-gradient(135deg, #597cff, #4700c2)' }}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                    data-testid="social-instagram"
                  >
                    <FaInstagram className="text-white" size={20} />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              className="card-glass p-10 rounded-3xl"
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              data-testid="contact-form-container"
            >
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold mb-2 text-black">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your Name"
                    className="bg-white/50 border-gray-300 text-black placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                    {...form.register("name")}
                    data-testid="input-name"
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-500 text-sm mt-1 font-medium" data-testid="error-name">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2 text-black">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="bg-white/50 border-gray-300 text-black placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                    {...form.register("email")}
                    data-testid="input-email"
                  />
                  {form.formState.errors.email && (
                    <p className="text-red-500 text-sm mt-1 font-medium" data-testid="error-email">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-bold mb-2 text-black">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    placeholder="Event Planning Inquiry"
                    className="bg-white/50 border-gray-300 text-black placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500"
                    {...form.register("subject")}
                    data-testid="input-subject"
                  />
                  {form.formState.errors.subject && (
                    <p className="text-red-500 text-sm mt-1 font-medium" data-testid="error-subject">
                      {form.formState.errors.subject.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold mb-2 text-black">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your event..."
                    className="bg-white/50 border-gray-300 text-black placeholder-gray-400 focus:border-blue-500 focus:ring-blue-500 resize-none"
                    {...form.register("message")}
                    data-testid="input-message"
                  />
                  {form.formState.errors.message && (
                    <p className="text-red-500 text-sm mt-1 font-medium" data-testid="error-message">
                      {form.formState.errors.message.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="btn-gradient w-full text-lg"
                  data-testid="button-submit"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
