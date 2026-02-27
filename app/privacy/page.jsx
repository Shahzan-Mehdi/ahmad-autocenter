'use client';

import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-light">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-dark to-gray-800 text-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold">Privacy Policy</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <div className="card">
            <p className="text-gray-600 mb-6">
              <strong>Last Updated:</strong> February 13, 2026
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">1. Introduction</h2>
              <p className="text-gray-700 mb-4">
                Ahmed Autoparts ("we", "our", or "us") operates the Ahmed Autoparts website. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our website and the choices you have associated with that data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">2. Information Collection</h2>
              <p className="text-gray-700 mb-4">We collect several different types of information:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>Personal identification information (name, email address, phone number)</li>
                <li>Non-personal identification information (browser type, pages visited, time spent)</li>
                <li>Cookies and tracking data</li>
                <li>Information from contact forms</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">3. Use of Information</h2>
              <p className="text-gray-700 mb-4">We use the information we collect for various purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-700">
                <li>To process orders and send related information</li>
                <li>To provide customer support</li>
                <li>To improve our website and services</li>
                <li>To send promotional emails (with consent)</li>
                <li>To comply with legal obligations</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">4. Security of Data</h2>
              <p className="text-gray-700 mb-4">
                The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your personal data, we cannot guarantee its absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">5. Your Rights</h2>
              <p className="text-gray-700 mb-4">
                You have the right to request access to, correction of, or deletion of your personal information. You can contact us at info@ahmedautocenter.com with such requests.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-dark mb-4">6. Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="font-semibold">Ahmad Autocenter</p>
                <p>Email: info@ahmedautocenter.com</p>
                <p>Phone: +91 9559739678</p>
                <p>Address: 5MV2+CJ3 Hallaur, Domariyaganj, Uttar Pradesh 272189, India</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
