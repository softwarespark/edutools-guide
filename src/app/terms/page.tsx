import Link from 'next/link';

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-red-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-white/90">
            Last updated: April 21, 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-700 mb-6">
              By accessing or using the EduTools Guide website ("the Site"), you agree to be bound by these Terms of Service ("Terms") and our Privacy Policy. If you disagree with any part of these terms, you may not access or use our website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">2. Description of Service</h2>
            <p className="text-gray-700 mb-4">
              EduTools Guide provides educational resources, tutorials, guides, and online tools to help learners. Our services include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Educational articles and guides</li>
              <li>Tutorials on various topics</li>
              <li>Interactive online tools and calculators</li>
              <li>Resource recommendations</li>
              <li>Newsletter and updates</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">3. User Responsibilities</h2>
            <p className="text-gray-700 mb-4">You agree to:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Use the website only for lawful purposes</li>
              <li>Not attempt to gain unauthorized access to our systems</li>
              <li>Not interfere with the proper working of the website</li>
              <li>Not use automated systems to access the website without permission</li>
              <li>Not reproduce, duplicate, or copy any content without authorization</li>
              <li>Provide accurate information when submitting content or contacting us</li>
              <li>Maintain the confidentiality of your account credentials (if applicable)</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">4. Intellectual Property Rights</h2>
            <p className="text-gray-700 mb-4">
              All content on this website, including but not limited to articles, tutorials, guides, tools, graphics, logos, and software, is the property of EduTools Guide and is protected by copyright and intellectual property laws.
            </p>
            <p className="text-gray-700 mb-4">
              You may:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Access and view content for personal, non-commercial use</li>
              <li>Share links to our content on social media</li>
              <li>Print or download content for personal use only</li>
            </ul>
            <p className="text-gray-700 mb-4">
              You may NOT:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Reproduce, distribute, or sell our content without permission</li>
              <li>Create derivative works based on our content</li>
              <li>Use our content for commercial purposes</li>
              <li>Remove any copyright notices or proprietary markings</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">5. User-Generated Content</h2>
            <p className="text-gray-700 mb-4">
              If you submit content to our website (comments, articles, tools, etc.), you grant us a non-exclusive, royalty-free, perpetual license to use, reproduce, modify, and display that content on our website.
            </p>
            <p className="text-gray-700 mb-4">
              You represent and warrant that:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>You own or have the necessary rights to the content you submit</li>
              <li>The content does not violate any third-party rights</li>
              <li>The content is accurate and not misleading</li>
              <li>The content does not contain harmful or malicious code</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">6. Donations and Payments</h2>
            <p className="text-gray-700 mb-4">
              We accept voluntary donations to support our website. By making a donation:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>You acknowledge that donations are voluntary and non-refundable</li>
              <li>You confirm that you have the authority to use the payment method</li>
              <li>You understand that donations support free content creation</li>
              <li>No goods or services are provided in exchange for donations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">7. Disclaimer of Warranties</h2>
            <p className="text-gray-700 mb-4">
              THE WEBSITE AND ALL CONTENT ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Implied warranties of merchantability</li>
              <li>Implied warranties of fitness for a particular purpose</li>
              <li>Implied warranties of non-infringement</li>
              <li>Warranties of accuracy or completeness</li>
              <li>Warranties that the website will be uninterrupted or error-free</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">8. Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, EDUTOOLS GUIDE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Loss of profits, data, or business opportunities</li>
              <li>Personal injury or property damage</li>
              <li>Errors or omissions in website content</li>
              <li>Unauthorized access to your information</li>
              <li>Any other damages relating to your use of the website</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">9. Third-Party Links</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to third-party websites or services that are not owned or controlled by EduTools Guide. We have no control over and assume no responsibility for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>The content, privacy policies, or practices of third-party sites</li>
              <li>Any damages or losses caused by third-party services</li>
              <li>The accuracy or availability of external resources</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">10. Termination</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to terminate or suspend your access to our website immediately, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">11. Changes to Terms</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the new Terms on this page and updating the "Last updated" date. Your continued use of the website after changes constitutes acceptance of the new Terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">12. Governing Law</h2>
            <p className="text-gray-700 mb-4">
              These Terms shall be governed by and construed in accordance with the laws of the Philippines, without regard to its conflict of law provisions.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">13. Contact Information</h2>
            <p className="text-gray-700 mb-4">
              For questions about these Terms of Service, please contact us:
            </p>
            <ul className="list-none text-gray-700 mb-4 space-y-2">
              <li>📧 Email: admin@edutoolsguide.com</li>
              <li>📱 Gcash: 0994 161 0852</li>
            </ul>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                By using EduTools Guide, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </p>
            </div>
          </div>
        </div>

        {/* Back Links */}
        <div className="mt-8 flex gap-4">
          <Link
            href="/"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            ← Back to Home
          </Link>
          <span className="text-gray-400">•</span>
          <Link
            href="/privacy"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Privacy Policy
          </Link>
          <span className="text-gray-400">•</span>
          <Link
            href="/disclaimer"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Disclaimer
          </Link>
        </div>
      </div>
    </div>
  );
}
