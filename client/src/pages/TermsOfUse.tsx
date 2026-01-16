/**
 * Terms of Use Page
 * 
 * Legal terms governing the use of the Public Safety Warning website
 */

import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function TermsOfUse() {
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
            TERMS OF USE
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
              These Terms of Use ("Terms") govern your access to and use of the Public Safety Warning website 
              ("Site"). By accessing and using this Site, you accept and agree to be bound by these Terms. 
              If you do not agree to abide by the above, please do not use this service.
            </p>
          </motion.div>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">1. USE LICENSE</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                Permission is granted to temporarily download one copy of the materials (information or software) 
                on the Public Safety Warning Site for personal, non-commercial transitory viewing only. This is the 
                grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the Site</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
                <li>Violate any applicable laws or regulations</li>
              </ul>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">2. DISCLAIMER</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                The materials on the Public Safety Warning Site are provided on an 'as is' basis. The Site makes no 
                warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without 
                limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or 
                non-infringement of intellectual property or other violation of rights.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">3. LIMITATIONS</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                In no event shall the Public Safety Warning or its suppliers be liable for any damages (including, without 
                limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or 
                inability to use the materials on the Site, even if the Site or an authorized representative has been notified 
                orally or in writing of the possibility of such damage.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">4. ACCURACY OF MATERIALS</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                The materials appearing on the Public Safety Warning Site could include technical, typographical, or 
                photographic errors. The Site does not warrant that any of the materials on the Site are accurate, complete, 
                or current. The Site may make changes to the materials contained on the Site at any time without notice.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">5. MATERIALS AND CONTENT</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                The Site does not control material posted by users or third parties. The Site makes no claim or representation 
                regarding, and accepts no responsibility for, the quality, accuracy, nature, or reliability of material 
                communicated by users or third parties through the Site.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">6. LINKS</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                The Site has not reviewed all of the sites linked to its Site and is not responsible for the contents of any 
                such linked site. The inclusion of any link does not imply endorsement by the Site of the site. Use of any 
                such linked website is at the user's own risk.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">7. MODIFICATIONS</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                The Site may revise these Terms of Use for the Site at any time without notice. By using this Site, you are 
                agreeing to be bound by the then current version of these Terms of Use.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">8. GOVERNING LAW</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80">
                These Terms and Conditions are governed by and construed in accordance with the laws of the State of Florida, 
                and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">9. PROHIBITED CONDUCT</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                You agree not to engage in any of the following prohibited activities:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80 ml-2">
                <li>Harassing or causing distress or inconvenience to any person</li>
                <li>Obscene or abusive language or conduct</li>
                <li>Disrupting the normal flow of dialogue within the Site</li>
                <li>Attempting to gain unauthorized access to the Site or its systems</li>
                <li>Transmitting viruses or malicious code</li>
                <li>Spamming or sending unsolicited messages</li>
              </ul>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">10. DISCLAIMER REGARDING ALLEGATIONS</h2>
            <div className="danger-card p-6 rounded-lg">
              <p className="text-foreground/80 mb-4">
                The allegations presented on this Site are based on reported information and public records. All individuals 
                are presumed innocent until proven guilty in a court of law. This Site does not constitute legal advice or 
                a judgment of guilt.
              </p>
              <p className="text-foreground/80">
                Users are encouraged to conduct their own independent research and consult with legal professionals regarding 
                any matters related to the content presented on this Site.
              </p>
            </div>
          </motion.section>

          <motion.section variants={fadeInUp} className="mb-8">
            <h2 className="text-2xl font-display text-warning mb-4">11. CONTACT INFORMATION</h2>
            <div className="bg-card p-6 rounded-lg border border-border">
              <p className="text-foreground/80 mb-4">
                If you have any questions about these Terms of Use, please contact us at:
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
              These Terms of Use are provided for informational purposes and do not constitute legal advice.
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
