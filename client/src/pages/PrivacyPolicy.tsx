/**
 * Privacy Policy Page
 * 
 * Comprehensive privacy policy explaining data collection, usage, and user rights
 */

import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function PrivacyPolicy() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Alert Banner */}
      <div className="bg-danger py-2 px-4">
        <div className="hazard-stripe-thin h-2" />
      </div>

      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="container py-8">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-warning hover:text-warning/80 transition-colors mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-display text-sm">Back to Home</span>
          </motion.button>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display text-warning"
          >
            PRIVACY POLICY
          </motion.h1>
        </div>
      </div>

      {/* Content */}
      <div className="container py-12 md:py-16">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ staggerChildren: 0.1 } as any}
          className="max-w-4xl mx-auto prose prose-invert"
        >
          <motion.div variants={fadeInUp} className="mb-8">
            <p className="text-muted-foreground mb-4">
              <strong>Last Updated:</strong> January 16, 2026
            </p>
            <p className="text-foreground/80 leading-relaxed">
              This Privacy Policy explains how the Public Safety Warning website ("we," "us," "our," or "Site") 
              collects, uses, discloses, and safeguards your information when you visit our website.
            </p>
          </motion.div>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">1. INFORMATION WE COLLECT</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <h3 className="text-lg font-display text-caution mb-3">Automatically Collected Information</h3>
              <p className="text-foreground/80 mb-4">
                When you visit our Site, we automatically collect certain information about your device and visit, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>IP address and device identifiers</li>
                <li>Browser type and version</li>
                <li>Operating system</li>
                <li>Pages visited and time spent on each page</li>
                <li>Referring website URL</li>
                <li>Geographic location (general)</li>
              </ul>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">2. HOW WE USE YOUR INFORMATION</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">We use collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>To maintain and improve the Site's functionality and performance</li>
                <li>To analyze user behavior and preferences</li>
                <li>To detect and prevent fraudulent activity or abuse</li>
                <li>To comply with legal obligations</li>
                <li>To provide public safety information and warnings</li>
                <li>To generate aggregate statistics and reports</li>
              </ul>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">3. COOKIES AND TRACKING TECHNOLOGIES</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                Our Site uses analytics cookies to track visitor behavior and improve user experience. These cookies do not 
                personally identify you but allow us to understand how visitors interact with the Site.
              </p>
              <p className="text-foreground/80">
                You can control cookie settings through your browser preferences. Disabling cookies may affect Site functionality.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">4. THIRD-PARTY SERVICES</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                Our Site may use third-party services for analytics and hosting, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>Analytics platforms (Umami Analytics)</li>
                <li>Content delivery networks</li>
                <li>Hosting providers</li>
              </ul>
              <p className="text-foreground/80 mt-4">
                These third parties have their own privacy policies and may collect information about your visit.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">5. DATA SECURITY</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                We implement reasonable security measures to protect your information from unauthorized access, alteration, 
                disclosure, or destruction. However, no method of transmission over the internet is 100% secure. We cannot 
                guarantee absolute security.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">6. YOUR RIGHTS</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                Depending on your location, you may have certain rights regarding your information:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>Right to access your personal information</li>
                <li>Right to request deletion of your data</li>
                <li>Right to opt-out of analytics tracking</li>
                <li>Right to data portability</li>
              </ul>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">7. CHILDREN'S PRIVACY</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                Our Site is not directed to children under the age of 13. We do not knowingly collect personal information 
                from children under 13. If we become aware that we have collected such information, we will take steps to 
                delete it promptly.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">8. CHANGES TO THIS POLICY</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                We may update this Privacy Policy from time to time. Changes will be effective when posted to the Site. 
                Your continued use of the Site following the posting of revised Privacy Policy means you accept and agree 
                to the changes.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">9. CONTACT US</h2>
            <div className="danger-card p-6 rounded-lg">
              <p className="text-foreground/80 mb-4">
                If you have questions about this Privacy Policy or our privacy practices, please contact us at:
              </p>
              <div className="bg-background/50 p-4 rounded border border-border text-foreground/80 text-sm font-mono">
                <p>Public Safety Warning</p>
                <p>Broward County, Florida</p>
                <p className="mt-2">For inquiries: contact@publicsafetywarning.local</p>
              </div>
            </div>
          </motion.section>

          <motion.div variants={fadeInUp} className="mt-12 pt-8 border-t border-border">
            <p className="text-muted-foreground text-sm text-center">
              This Privacy Policy is provided for informational purposes and does not constitute legal advice.
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-6 bg-card border-t border-border mt-12">
        <div className="container text-center">
          <p className="text-muted-foreground text-sm">
            © 2026 Public Safety Warning. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
