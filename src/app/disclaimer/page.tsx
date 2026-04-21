import Link from 'next/link';

export default function Disclaimer() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-red-500 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Disclaimer</h1>
          <p className="text-xl text-white/90">
            Last updated: April 21, 2026
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">General Disclaimer</h2>
            <p className="text-gray-700 mb-6">
              The information provided on EduTools Guide ("the Site") is for general informational and educational purposes only. All content on this website is provided in good faith; however, we make no representation or warranty of any kind, express or implied, regarding the accuracy, adequacy, validity, reliability, availability, or completeness of any information on the Site.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">No Professional Advice</h2>
            <p className="text-gray-700 mb-4">
              The content on this website does not constitute professional advice of any kind, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Legal advice</li>
              <li>Financial or investment advice</li>
              <li>Technical or engineering advice</li>
              <li>Medical or health advice</li>
              <li>Educational or career advice</li>
            </ul>
            <p className="text-gray-700 mb-4">
              Always seek the advice of qualified professionals for your specific needs. Do not disregard professional advice or delay seeking it because of information you read on this website.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Cookie-Related Content Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              Our website includes content about cookies and browser management. Please note:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Information about cookies is provided for educational purposes only</li>
              <li>We do not encourage or support any unauthorized access to paid services or platforms</li>
              <li>Sharing or using cookies to access services without proper authorization may violate terms of service and applicable laws</li>
              <li>Users are solely responsible for ensuring their actions comply with all applicable laws and platform terms of service</li>
              <li>We strongly recommend using only authorized methods to access educational platforms and services</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Third-Party Content and Links</h2>
            <p className="text-gray-700 mb-4">
              Our website may contain links to third-party websites, products, and services. We do not:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Endorse or guarantee the quality of third-party products or services</li>
              <li>Have control over third-party content or privacy practices</li>
              <li>Assume responsibility for third-party actions or policies</li>
              <li>Guarantee the availability or accuracy of external resources</li>
            </ul>
            <p className="text-gray-700 mb-4">
              We may earn commissions from affiliate links. This does not affect our editorial integrity or the information we provide. We always disclose when content contains affiliate links.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Online Tools Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              The online tools provided on this website (calculators, generators, converters, etc.) are:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Provided for convenience and educational purposes only</li>
              <li>Not guaranteed to be accurate or error-free</li>
              <li>Not intended to replace professional tools or calculations</li>
              <li>Provided "as is" without warranty of any kind</li>
            </ul>
            <p className="text-gray-700 mb-4">
              Always verify important calculations and results independently. We are not responsible for any errors or decisions made based on the output of our tools.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">External Services and Platforms</h2>
            <p className="text-gray-700 mb-4">
              When we discuss or reference external educational platforms and services:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Our reviews and comparisons are based on publicly available information</li>
              <li>Pricing and features may change without notice</li>
              <li>We are not affiliated with or endorsed by any mentioned platforms unless explicitly stated</li>
              <li>Users should verify all information directly with the service provider</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Limitation of Liability</h2>
            <p className="text-gray-700 mb-4">
              Under no circumstances shall EduTools Guide, its owners, operators, or contributors be liable for any direct, indirect, incidental, consequential, special, or exemplary damages arising out of or in connection with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Your use of or inability to use the website</li>
              <li>Any errors or omissions in the content</li>
              <li>Any unauthorized access to or use of our servers</li>
              <li>Any interruption or cessation of transmission to or from the website</li>
              <li>Any bugs, viruses, or similar harmful code transmitted through the website</li>
              <li>Any actions taken based on information provided on the website</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Affiliate Disclosure</h2>
            <p className="text-gray-700 mb-4">
              Some links on our website may be affiliate links. This means that if you click on the link and make a purchase, we may receive a small commission at no additional cost to you. These commissions help us maintain and improve the website. We only recommend products and services we believe may be valuable to our readers.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Changes to This Disclaimer</h2>
            <p className="text-gray-700 mb-4">
              We reserve the right to modify this disclaimer at any time. Changes will be effective immediately upon posting on this page with an updated revision date. We encourage you to review this page periodically for any changes.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4 mt-8">Contact Us</h2>
            <p className="text-gray-700 mb-4">
              If you have any questions about this Disclaimer, please contact us:
            </p>
            <ul className="list-none text-gray-700 mb-4 space-y-2">
              <li>📧 Email: admin@edutoolsguide.com</li>
              <li>📱 Gcash: 0994 161 0852</li>
            </ul>

            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                By using EduTools Guide, you acknowledge that you have read and understood this Disclaimer and agree to be bound by its terms.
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
            href="/terms"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  );
}
