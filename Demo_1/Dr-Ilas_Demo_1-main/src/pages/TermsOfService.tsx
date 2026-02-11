import { motion } from "framer-motion";
import { Scale, FileText, AlertCircle, Shield, Ban, Gavel } from "lucide-react";
import Layout from "@/components/Layout";

const TermsOfService = () => {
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
                                <Scale className="w-8 h-8 text-primary" />
                            </div>
                            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold mb-6">
                                Terms of Service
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
                                    Welcome to Dr. Ila's Ayurveda. These Terms of Service ("Terms") govern your access to and use of our website, services, and any related content.
                                    By accessing or using our services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please do not use our services.
                                </p>
                            </div>

                            {/* Section 1: Acceptance of Terms */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <FileText className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        1. Acceptance of Terms
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    By accessing this website and using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
                                    These Terms apply to all visitors, users, and others who access or use our services.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to this page.
                                    Your continued use of our services after any modifications constitutes acceptance of the updated Terms.
                                </p>
                            </div>

                            {/* Section 2: Use of Services */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    2. Use of Services
                                </h2>

                                <h3 className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
                                    2.1 Eligibility
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    You must be at least 18 years old to use our services. By using our services, you represent and warrant that you meet this age requirement.
                                    If you are using our services on behalf of a minor, you assume full responsibility for their use.
                                </p>

                                <h3 className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
                                    2.2 Permitted Use
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    You may use our website and services for lawful purposes only. You agree not to:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Violate any applicable laws or regulations</li>
                                    <li>Infringe upon the intellectual property rights of others</li>
                                    <li>Transmit any harmful, offensive, or inappropriate content</li>
                                    <li>Attempt to gain unauthorized access to our systems or networks</li>
                                    <li>Interfere with or disrupt the operation of our website or services</li>
                                    <li>Use automated systems (bots, scrapers) without our written permission</li>
                                    <li>Impersonate any person or entity</li>
                                </ul>

                                <h3 className="font-heading text-xl font-semibold text-foreground mt-6 mb-3">
                                    2.3 Account Responsibility
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    If you create an account with us, you are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                                    You agree to notify us immediately of any unauthorized use of your account.
                                </p>
                            </div>

                            {/* Section 3: Medical Disclaimer */}
                            <div className="glass rounded-2xl p-8 mb-8 border-2 border-primary/20">
                                <div className="flex items-center gap-3 mb-4">
                                    <AlertCircle className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        3. Medical Disclaimer
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    <strong className="text-foreground">IMPORTANT:</strong> The information provided on this website is for educational and informational purposes only and is not intended as medical advice, diagnosis, or treatment.
                                </p>
                                <ul className="text-muted-foreground space-y-2 mt-4">
                                    <li>Always consult with a qualified healthcare professional before starting any treatment or making health-related decisions</li>
                                    <li>Do not disregard professional medical advice or delay seeking it because of information on this website</li>
                                    <li>Individual results may vary; we do not guarantee specific outcomes</li>
                                    <li>Our Dosha Quiz and online assessments are educational tools, not diagnostic instruments</li>
                                    <li>In case of a medical emergency, contact emergency services immediately</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    By using our services, you acknowledge that Ayurvedic treatments are complementary and should be used in conjunction with, not as a replacement for, conventional medical care when appropriate.
                                </p>
                            </div>

                            {/* Section 4: Intellectual Property */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Shield className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        4. Intellectual Property Rights
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    All content on this website, including but not limited to text, graphics, logos, images, videos, software, and design elements, is the property of Dr. Ila's Ayurveda or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    You may not:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Reproduce, distribute, modify, or create derivative works from our content without written permission</li>
                                    <li>Use our trademarks, logos, or brand elements without authorization</li>
                                    <li>Remove or alter any copyright, trademark, or proprietary notices</li>
                                    <li>Use our content for commercial purposes without a license</li>
                                </ul>
                            </div>

                            {/* Section 5: User Content */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    5. User-Generated Content
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    If you submit content to our website (e.g., testimonials, reviews, comments), you grant us a non-exclusive, royalty-free, perpetual, worldwide license to use, reproduce, modify, and display such content for business purposes.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    You represent and warrant that:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>You own or have the right to submit the content</li>
                                    <li>The content does not violate any third-party rights</li>
                                    <li>The content is accurate and not misleading</li>
                                    <li>The content does not contain harmful, offensive, or illegal material</li>
                                </ul>
                            </div>

                            {/* Section 6: Payments and Refunds */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    6. Payments and Refunds
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    If you purchase services or products from us, you agree to provide accurate payment information and authorize us to charge the applicable fees.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    <strong className="text-foreground">Refund Policy:</strong>
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Consultation fees are generally non-refundable once the consultation has been conducted</li>
                                    <li>Product refunds may be available within a specified period if products are unopened and in original condition</li>
                                    <li>Refund requests must be submitted in writing to our contact email</li>
                                    <li>We reserve the right to deny refunds in cases of misuse or violation of these Terms</li>
                                </ul>
                            </div>

                            {/* Section 7: Limitation of Liability */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Ban className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        7. Limitation of Liability
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    To the fullest extent permitted by law, Dr. Ila's Ayurveda, its owners, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Your use or inability to use our services</li>
                                    <li>Any errors, omissions, or inaccuracies in our content</li>
                                    <li>Unauthorized access to your personal information</li>
                                    <li>Any third-party content or conduct</li>
                                    <li>Any health outcomes or treatment results</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    Our total liability for any claims arising from your use of our services shall not exceed the amount you paid to us in the 12 months preceding the claim.
                                </p>
                            </div>

                            {/* Section 8: Indemnification */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    8. Indemnification
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    You agree to indemnify, defend, and hold harmless Dr. Ila's Ayurveda and its affiliates from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Your violation of these Terms</li>
                                    <li>Your violation of any third-party rights</li>
                                    <li>Your use or misuse of our services</li>
                                    <li>Any content you submit to our website</li>
                                </ul>
                            </div>

                            {/* Section 9: Third-Party Links */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    9. Third-Party Links and Services
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    Our website may contain links to third-party websites or services (e.g., WhatsApp, payment processors). We do not endorse, control, or assume responsibility for the content, privacy policies, or practices of any third-party sites or services.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    You acknowledge and agree that we shall not be liable for any damage or loss caused by your use of third-party websites or services.
                                </p>
                            </div>

                            {/* Section 10: Termination */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    10. Termination
                                </h2>

                                <p className="text-muted-foreground leading-relaxed">
                                    We reserve the right to suspend or terminate your access to our services at any time, without notice, for any reason, including but not limited to:
                                </p>
                                <ul className="text-muted-foreground space-y-2">
                                    <li>Violation of these Terms</li>
                                    <li>Fraudulent, abusive, or illegal activity</li>
                                    <li>Requests from law enforcement or government agencies</li>
                                    <li>Discontinuation of services</li>
                                </ul>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    Upon termination, your right to use our services will immediately cease. Provisions that by their nature should survive termination (e.g., intellectual property, limitation of liability) will remain in effect.
                                </p>
                            </div>

                            {/* Section 11: Governing Law */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <Gavel className="w-6 h-6 text-primary" />
                                    <h2 className="font-heading text-2xl font-bold text-foreground m-0">
                                        11. Governing Law and Dispute Resolution
                                    </h2>
                                </div>

                                <p className="text-muted-foreground leading-relaxed">
                                    These Terms shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
                                </p>
                                <p className="text-muted-foreground leading-relaxed mt-4">
                                    Any disputes arising from these Terms or your use of our services shall be resolved through:
                                </p>
                                <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                                    <li>Good faith negotiations between the parties</li>
                                    <li>Mediation, if negotiations fail</li>
                                    <li>Arbitration or litigation in the courts of Gujarat, India, as a last resort</li>
                                </ol>
                            </div>

                            {/* Section 12: Miscellaneous */}
                            <div className="glass rounded-2xl p-8 mb-8">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    12. Miscellaneous
                                </h2>

                                <h3 className="font-heading text-lg font-semibold text-foreground mt-4 mb-2">
                                    Severability
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions will remain in full force and effect.
                                </p>

                                <h3 className="font-heading text-lg font-semibold text-foreground mt-4 mb-2">
                                    Waiver
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Our failure to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision.
                                </p>

                                <h3 className="font-heading text-lg font-semibold text-foreground mt-4 mb-2">
                                    Entire Agreement
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    These Terms, together with our Privacy Policy, constitute the entire agreement between you and Dr. Ila's Ayurveda regarding your use of our services.
                                </p>

                                <h3 className="font-heading text-lg font-semibold text-foreground mt-4 mb-2">
                                    Assignment
                                </h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    You may not assign or transfer these Terms without our prior written consent. We may assign these Terms without restriction.
                                </p>
                            </div>

                            {/* Contact Information */}
                            <div className="glass-strong rounded-2xl p-8 shadow-elevated">
                                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                                    13. Contact Information
                                </h2>

                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    If you have any questions or concerns about these Terms of Service, please contact us:
                                </p>
                                <div className="space-y-2 text-muted-foreground">
                                    <p><strong className="text-foreground">Dr. Ila's Ayurveda</strong></p>
                                    <p>Email: <a href="mailto:drshree4u@gmail.com" className="text-primary hover:underline">drshree4u@gmail.com</a></p>
                                    <p>Phone: <a href="tel:7016748704" className="text-primary hover:underline">+91 7016748704</a></p>
                                    <p>WhatsApp: <a href="https://wa.me/917016748704" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">+91 7016748704</a></p>
                                    <p>Location: Gujarat, India</p>
                                </div>
                            </div>

                            {/* Acknowledgment */}
                            <div className="glass rounded-2xl p-6 mt-8 bg-primary/5 border-2 border-primary/20">
                                <p className="text-muted-foreground text-sm leading-relaxed text-center">
                                    By using our website and services, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default TermsOfService;
