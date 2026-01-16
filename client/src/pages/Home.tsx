/**
 * Public Safety Warning Page - Emergency Broadcast Style
 * 
 * Design Philosophy: Emergency Alert System / Public Warning aesthetic
 * - High-visibility warning colors (yellow, red, orange) against dark background
 * - Official/institutional visual language for credibility
 * - Hazard stripe borders and warning iconography
 * - Bold, commanding typography (Oswald headlines, Inter body)
 * - Structured allegation cards for clear presentation
 */

import { AlertTriangle, Shield, Scale, FileWarning, Users, MapPin, Building, ExternalLink, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const pulseScale = {
  initial: { scale: 1 },
  animate: { 
    scale: [1, 1.02, 1],
    transition: { duration: 2, repeat: Infinity }
  }
};

export default function Home() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);

  const allegations = [
    {
      id: "insider-trading",
      title: "Insider Trading",
      icon: "/images/insider-trading-icon.png",
      severity: "CRITICAL",
      summary: "Alleged involvement in insider trading activities",
      details: "Allegations suggest involvement in insider trading practices, potentially using privileged information obtained through legal proceedings and client relationships to gain unfair financial advantages in securities transactions."
    },
    {
      id: "corruption",
      title: "Corruption",
      icon: "/images/corruption-icon.png",
      severity: "CRITICAL",
      summary: "Alleged corrupt practices and abuse of legal system",
      details: "Reports indicate a pattern of alleged corrupt practices including manipulation of legal proceedings, improper influence over case outcomes, and exploitation of professional relationships for personal gain within the Broward County legal system."
    },
    {
      id: "theft-conversion",
      title: "Theft & Conversion of Property",
      icon: "/images/theft-conversion-icon.png",
      severity: "HIGH",
      summary: "Alleged theft and unlawful conversion of opponents' property",
      details: "Allegations of unlawfully taking or converting property belonging to opposing parties in legal disputes. This includes claims of misappropriating assets, funds, or property that rightfully belong to others during the course of legal representation or litigation."
    },
    {
      id: "abuse-power",
      title: "Abuse of Power & Influence",
      icon: "/images/abuse-power-icon.png",
      severity: "HIGH",
      summary: "Pattern of pulling strings, favors, and bending rules",
      details: "A documented pattern of behavior suggesting an attitude of being above the law. Allegations include leveraging professional connections to bend rules, calling in favors to influence outcomes, and manipulating the legal system through improper channels to benefit himself and harm opponents."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Scan line effect overlay */}
      <div className="scanline fixed inset-0 pointer-events-none z-50" />
      
      {/* Top Alert Banner - Sticky */}
      <motion.div 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-40 bg-danger"
      >
        <div className="hazard-stripe-thin h-2" />
        <div className="py-2 px-4 flex items-center justify-center gap-3">
          <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
          <span className="font-display text-white text-sm md:text-base tracking-wider">
            PUBLIC SAFETY WARNING — BROWARD COUNTY, FLORIDA
          </span>
          <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
        </div>
        <div className="hazard-stripe-thin h-2" />
      </motion.div>

      {/* Hero Section */}
      <section className="relative">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src="/images/hero-warning-banner.png" 
            alt="Warning" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>
        
        <div className="relative container py-16 md:py-24">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            {/* Warning Badge */}
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="alert-badge bg-danger text-white pulse-danger inline-flex items-center gap-2">
                <Shield className="w-4 h-4" />
                OFFICIAL PUBLIC WARNING
              </span>
            </motion.div>

            {/* Main Title */}
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-display text-warning mb-4 leading-tight"
            >
              JAMES GOVIN
            </motion.h1>
            
            <motion.div variants={fadeInUp} className="mb-6">
              <span className="font-display text-xl md:text-2xl text-foreground/90 tracking-wide">
                ATTORNEY AT LAW
              </span>
            </motion.div>

            {/* Location Badge */}
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-8">
              <MapPin className="w-5 h-5 text-caution" />
              <span className="font-mono text-sm md:text-base text-foreground/80">
                BROWARD COUNTY, FLORIDA
              </span>
            </motion.div>

            {/* Warning Triangle Icon */}
            <motion.div 
              variants={pulseScale}
              initial="initial"
              animate="animate"
              className="mb-8"
            >
              <div className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 border-4 border-warning rounded-full pulse-warning">
                <AlertTriangle className="w-12 h-12 md:w-16 md:h-16 text-warning" />
              </div>
            </motion.div>

            {/* Summary Statement */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-foreground/90 max-w-3xl mx-auto leading-relaxed"
            >
              This public safety warning alerts the community to serious allegations against 
              attorney James Govin, including <span className="text-danger font-semibold">insider trading</span>, 
              <span className="text-danger font-semibold"> corruption</span>, 
              <span className="text-caution font-semibold"> theft and conversion of property</span>, and 
              <span className="text-caution font-semibold"> abuse of power and influence</span>.
            </motion.p>
          </motion.div>
        </div>
        
        {/* Hazard Stripe Divider */}
        <div className="hazard-stripe h-4" />
      </section>

      {/* Subject Information Section */}
      <section className="py-12 md:py-16 bg-card">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-8">
              <FileWarning className="w-6 h-6 text-warning" />
              <h2 className="text-2xl md:text-3xl font-display text-warning">
                SUBJECT INFORMATION
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="warning-card p-6 rounded-lg">
                <h3 className="font-display text-lg text-warning mb-4">IDENTIFICATION</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">FULL NAME</dt>
                    <dd className="text-foreground font-semibold">James W. Govin</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">PROFESSION</dt>
                    <dd className="text-foreground">Attorney at Law</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">BAR STATUS</dt>
                    <dd className="text-foreground">Florida Bar Member</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">BAR NUMBER</dt>
                    <dd className="text-foreground font-mono">41099</dd>
                  </div>
                </dl>
              </div>

              <div className="warning-card p-6 rounded-lg">
                <h3 className="font-display text-lg text-warning mb-4">PRACTICE INFORMATION</h3>
                <dl className="space-y-3">
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">LAW FIRM</dt>
                    <dd className="text-foreground">Hermann & Govin</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">LOCATION</dt>
                    <dd className="text-foreground">Plantation, FL (Broward County)</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs text-muted-foreground">PRACTICE AREAS</dt>
                    <dd className="text-foreground text-sm">Real Property, Probate, Trusts, Business, Community Association Law</dd>
                  </div>
                </dl>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Allegations Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-4">
              <Scale className="w-6 h-6 text-danger" />
              <h2 className="text-2xl md:text-3xl font-display text-danger">
                ALLEGATIONS
              </h2>
            </div>
            
            <p className="text-muted-foreground mb-8 max-w-3xl">
              The following allegations have been reported regarding the conduct of James Govin. 
              These matters are presented for public awareness and safety.
            </p>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              {allegations.map((allegation) => (
                <motion.div
                  key={allegation.id}
                  variants={fadeInUp}
                  className={`${allegation.severity === 'CRITICAL' ? 'danger-card' : 'warning-card'} rounded-lg overflow-hidden`}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 rounded-lg overflow-hidden bg-background/50 flex-shrink-0">
                        <img 
                          src={allegation.icon} 
                          alt={allegation.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`alert-badge text-xs ${allegation.severity === 'CRITICAL' ? 'bg-danger/20 text-danger border-danger' : 'bg-warning/20 text-warning border-warning'}`}>
                            {allegation.severity}
                          </span>
                        </div>
                        <h3 className="font-display text-lg text-foreground">
                          {allegation.title}
                        </h3>
                      </div>
                    </div>
                    
                    <p className="text-foreground/80 text-sm mb-4">
                      {allegation.summary}
                    </p>

                    <button
                      onClick={() => setExpandedCard(expandedCard === allegation.id ? null : allegation.id)}
                      className="flex items-center gap-2 text-warning hover:text-warning/80 transition-colors text-sm font-medium"
                    >
                      <span>{expandedCard === allegation.id ? 'Hide Details' : 'View Details'}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${expandedCard === allegation.id ? 'rotate-180' : ''}`} />
                    </button>

                    {expandedCard === allegation.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-border"
                      >
                        <p className="text-foreground/70 text-sm leading-relaxed">
                          {allegation.details}
                        </p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Hazard Stripe Divider */}
      <div className="hazard-stripe h-4" />

      {/* Pattern of Behavior Section */}
      <section className="py-12 md:py-16 bg-card">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-6 h-6 text-caution" />
              <h2 className="text-2xl md:text-3xl font-display text-caution">
                PATTERN OF BEHAVIOR
              </h2>
            </div>

            <div className="danger-card p-6 md:p-8 rounded-lg">
              <div className="flex items-start gap-4 mb-6">
                <AlertTriangle className="w-8 h-8 text-danger flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-display text-xl text-danger mb-2">
                    "ABOVE THE LAW" ATTITUDE
                  </h3>
                  <p className="text-foreground/80 leading-relaxed">
                    Reports indicate that James Govin operates with an attitude suggesting he believes 
                    he can get away with anything by pulling strings, calling in favors, and bending 
                    the rules. This alleged pattern of behavior represents a serious concern for anyone 
                    who may find themselves on the opposing side of his legal actions.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-background/50 p-4 rounded-lg border border-danger/30">
                  <div className="font-display text-danger text-sm mb-2">PULLING STRINGS</div>
                  <p className="text-foreground/70 text-sm">
                    Alleged use of connections and influence to manipulate outcomes
                  </p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-danger/30">
                  <div className="font-display text-danger text-sm mb-2">CALLING IN FAVORS</div>
                  <p className="text-foreground/70 text-sm">
                    Reported exploitation of professional relationships for personal gain
                  </p>
                </div>
                <div className="bg-background/50 p-4 rounded-lg border border-danger/30">
                  <div className="font-display text-danger text-sm mb-2">BENDING RULES</div>
                  <p className="text-foreground/70 text-sm">
                    Alleged disregard for ethical and legal boundaries
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Public Notice Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-6">
              <Building className="w-6 h-6 text-warning" />
              <h2 className="text-2xl md:text-3xl font-display text-warning">
                PUBLIC NOTICE
              </h2>
            </div>

            <div className="warning-card p-6 md:p-8 rounded-lg">
              <p className="text-foreground/90 leading-relaxed mb-6">
                This warning is issued to inform members of the public, particularly those in 
                Broward County, Florida, and surrounding areas, about the alleged conduct of 
                attorney James Govin. Individuals who may be considering legal representation 
                or who find themselves in legal disputes involving this attorney are encouraged 
                to exercise caution and due diligence.
              </p>

              <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 mb-6">
                <h4 className="font-display text-warning text-sm mb-2">RECOMMENDED ACTIONS</h4>
                <ul className="text-foreground/80 text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-warning">•</span>
                    <span>Document all interactions and communications thoroughly</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-warning">•</span>
                    <span>Seek independent legal counsel when dealing with this attorney</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-warning">•</span>
                    <span>Report any suspected misconduct to the Florida Bar Association</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-warning">•</span>
                    <span>Preserve all evidence of any alleged improper conduct</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://www.floridabar.org/directories/find-mbr/profile/?num=41099"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-warning text-background font-display text-sm px-4 py-2 rounded hover:bg-warning/90 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  FLORIDA BAR PROFILE
                </a>
                <a 
                  href="https://www.floridabar.org/public/acap/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-warning text-warning font-display text-sm px-4 py-2 rounded hover:bg-warning/10 transition-colors"
                >
                  <FileWarning className="w-4 h-4" />
                  FILE A COMPLAINT
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-8 bg-muted/30 border-t border-border">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center">
              <h3 className="font-display text-sm text-muted-foreground mb-3">DISCLAIMER</h3>
              <p className="text-muted-foreground text-xs leading-relaxed max-w-3xl mx-auto">
                The information presented on this page consists of allegations and has been compiled 
                for public awareness purposes. All individuals are presumed innocent until proven 
                guilty in a court of law. This notice is intended to inform the public and encourage 
                due diligence. Anyone with additional information regarding these matters is encouraged 
                to contact appropriate authorities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 bg-background border-t border-border">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              <span className="font-display text-sm text-warning">PUBLIC SAFETY WARNING</span>
            </div>
            <div className="flex items-center gap-6 text-xs">
              <a href="/privacy-policy" className="text-muted-foreground hover:text-warning transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-use" className="text-muted-foreground hover:text-warning transition-colors">
                Terms of Use
              </a>
            </div>
            <div className="text-muted-foreground text-xs text-center md:text-right">
              <p>Broward County, Florida</p>
              <p className="mt-1">Last Updated: January 2026</p>
            </div>
          </div>
        </div>
        <div className="hazard-stripe-thin h-2 mt-6" />
      </footer>
    </div>
  );
}
