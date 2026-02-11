import { motion } from "framer-motion";
import { Shield, Eye, Lock, Database, Mail, FileText } from "lucide-react";
import Layout from "@/components/Layout";

const PrivacyPolicy = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-section">
                {/* Hero Section */}
                <section className="relative py-32 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px]" />

                    <div className="container mx-auto px-4 max-w-4xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center"
                        >
                            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                                <Shield className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold mb-6">
                                Privacy Policy
                            </h1>
                            <p className="text-muted-foreground text-lg">
                                Last updated: February 9, 2026
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Content */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="prose prose-invert prose-lg max-w-none"
                        >
                            {/* Introduction */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <p className="text-muted-foreground leading-relaxed">
                                    At Dr. Ila's Ayurveda, we are committed to protecting your privacy and ensuring the security of your personal information.
                                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                                </p>
                            </div>

                            {/* Information We Collect */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Database className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        Information We Collect
                                    </h2>
                                </div>

                                <h3 className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
                                    Personal Information
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    We may collect personal information that you voluntarily provide to us when you:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Fill out contact forms or consultation request forms</li>
                                    <li>Subscribe to our newsletter or blog updates</li>
                                    <li>Book appointments or consultations</li>
                                    <li>Communicate with us via email, phone, or WhatsApp</li>
                                    <li>Take our Dosha Quiz or use interactive features</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    This information may include: name, email address, phone number, date of birth, health information, and any other information you choose to provide.
                                </p>

                                <h3 className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
                                    Automatically Collected Information
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    When you visit our website, we may automatically collect certain information about your device and browsing behavior, including:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>IP address and browser type</li>
                                    <li>Operating system and device information</li>
                                    <li>Pages visited and time spent on pages</li>
                                    <li>Referring website and exit pages</li>
                                    <li>Date and time of visits</li>
                                </ul>
                            </div>

                            {/* How We Use Your Information */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Eye className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        How We Use Your Information
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    We use the information we collect for the following purposes:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li><strong>To provide services:</strong> Process appointments, consultations, and treatment plans</li>
                                    <li><strong>To communicate:</strong> Respond to inquiries, send appointment reminders, and provide customer support</li>
                                    <li><strong>To improve our services:</strong> Analyze usage patterns and enhance user experience</li>
                                    <li><strong>To send marketing communications:</strong> Share newsletters, blog posts, and promotional offers (with your consent)</li>
                                    <li><strong>To comply with legal obligations:</strong> Maintain records as required by healthcare regulations</li>
                                    <li><strong>To protect our rights:</strong> Prevent fraud, abuse, and ensure security</li>
                                </ul>
                            </div>

                            {/* Information Sharing */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <FileText className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        Information Sharing and Disclosure
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li><strong>Service Providers:</strong> Trusted third-party service providers who assist in operating our website, conducting business, or servicing you (e.g., email service providers, payment processors)</li>
                                    <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                                    <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                                    <li><strong>With Your Consent:</strong> When you explicitly authorize us to share your information</li>
                                </ul>
                            </div>

                            {/* Data Security */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Lock className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        Data Security
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. These measures include:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Secure Socket Layer (SSL) encryption for data transmission</li>
                                    <li>Regular security assessments and updates</li>
                                    <li>Restricted access to personal information on a need-to-know basis</li>
                                    <li>Secure storage of physical and electronic records</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
                                </p>
                            </div>

                            {/* Cookies and Tracking */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    Cookies and Tracking Technologies
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    We use cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand user preferences. You can control cookie settings through your browser preferences.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    Types of cookies we use:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li><strong>Essential Cookies:</strong> Necessary for website functionality</li>
                                    <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                                    <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
                                </ul>
                            </div>

                            {/* Your Rights */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    Your Privacy Rights
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    You have the following rights regarding your personal information:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
                                    <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                                    <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                                    <li><strong>Opt-Out:</strong> Unsubscribe from marketing communications at any time</li>
                                    <li><strong>Data Portability:</strong> Request transfer of your data to another service provider</li>
                                    <li><strong>Withdraw Consent:</strong> Withdraw consent for data processing where applicable</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    To exercise these rights, please contact us using the information provided below.
                                </p>
                            </div>

                            {/* Third-Party Links */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    Third-Party Links
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    Our website may contain links to third-party websites (e.g., WhatsApp, social media platforms). We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies before providing any personal information.
                                </p>
                            </div>

                            {/* Children's Privacy */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    Children's Privacy
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.
                                </p>
                            </div>

                            {/* Changes to Policy */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    Changes to This Privacy Policy
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by posting the updated policy on this page with a new "Last Updated" date.
                                </p>
                            </div>

                            {/* Contact Information */}
                            <div className="glass-strong rounded-2xl p-8 shadow-elevated">
                                <div className="flex items-center gap-3 mb-4">
                                    <Mail className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        Contact Us
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
                                </p>
                                <div className="space-y-2 text-muted-foreground">
                                    <p><strong className="text-foreground">Dr. Ila's Ayurveda</strong></p>
                                    <p>Email: <a href="mailto:drshree4u@gmail.com" className="text-primary hover:underline">drshree4u@gmail.com</a></p>
                                    <p>Phone: <a href="tel:7016748704" className="text-primary hover:underline">+91 7016748704</a></p>
                                    <p>WhatsApp: <a href="https://wa.me/917016748704" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">+91 7016748704</a></p>
                                    <p>Location: Gujarat, India</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default PrivacyPolicy;
