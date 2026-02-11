import { Link } from "react-router-dom";
import leafPattern from "@/assets/leaf-pattern.jpg";

export function TermsPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-cream via-background to-sage-light/30">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `url(${leafPattern})`, backgroundSize: '300px' }}
        />
        
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Terms of Service
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              Last updated: January 1, 2024
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div className="space-y-8">
              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  1. Acceptance of Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  By accessing and using the Dr. Ila's Ayurveda website and services, you accept 
                  and agree to be bound by the terms and provisions of this agreement. If you do 
                  not agree to these terms, please do not use our services.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  2. Medical Disclaimer
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The information provided on this website is for general informational purposes 
                  only and should not be considered as medical advice. Always consult with a 
                  qualified healthcare professional before:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Starting any new treatment or therapy</li>
                  <li>Discontinuing any current medication</li>
                  <li>Making decisions about your health based on information from this site</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  3. Services
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Dr. Ila's Ayurveda provides Ayurvedic healthcare services including consultations, 
                  treatments, and therapies. The effectiveness of treatments may vary from person 
                  to person. We do not guarantee specific results from any treatment.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  4. Appointments and Cancellations
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Appointment policies:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Appointments should be booked in advance</li>
                  <li>Cancellations should be made at least 24 hours in advance</li>
                  <li>Repeated no-shows may result in service restrictions</li>
                  <li>Emergency cases will be accommodated as possible</li>
                </ul>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  5. Payment Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Payment is due at the time of service unless otherwise arranged. We accept cash, 
                  credit/debit cards, and UPI payments. Treatment packages may require advance 
                  payment. Refunds are subject to our refund policy.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  6. Intellectual Property
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  All content on this website, including text, graphics, logos, images, and 
                  software, is the property of Dr. Ila's Ayurveda and protected by copyright 
                  laws. You may not reproduce, distribute, or create derivative works without 
                  our written permission.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  7. Limitation of Liability
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Dr. Ila's Ayurveda shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages resulting from your use of or inability to 
                  use our services. Our liability is limited to the amount paid for the specific 
                  service in question.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  8. Changes to Terms
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these terms at any time. Changes will be posted 
                  on this page with an updated revision date. Your continued use of our services 
                  after changes constitutes acceptance of the new terms.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  9. Governing Law
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  These terms shall be governed by and construed in accordance with the laws of 
                  India. Any disputes shall be subject to the exclusive jurisdiction of the 
                  courts in Gujarat, India.
                </p>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-4">
                  10. Contact Information
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  For any questions regarding these terms, please contact us:
                </p>
                <div className="mt-4 p-4 bg-cream rounded-xl">
                  <p className="text-foreground font-medium">Dr. Ila's Ayurveda</p>
                  <p className="text-muted-foreground">Email: drshree4u@gmail.com</p>
                  <p className="text-muted-foreground">Phone: +91 7016748704</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
