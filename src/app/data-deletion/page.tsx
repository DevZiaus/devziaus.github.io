import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = { title: 'Data Deletion Instructions | DevZiaus', description: 'How to request deletion of your personal data held by DevZiaus.' };

export default function DataDeletion() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
      <Link href="/" className="btn btn-ghost !min-h-10 !rounded-xl !px-4 text-sm">
        <ArrowLeft size={16} aria-hidden />
        Back to home
      </Link>
      <h1 className="section-title mt-8 font-display font-extrabold">Data Deletion Instructions</h1>
      <div className="card legal mt-8 p-6 sm:p-10">
        <p><strong>Last updated:</strong> October 25, 2026</p>
        <p><strong>Business name:</strong> DevZiaus<br /><strong>Website:</strong> <a href="https://devziaus.tech">https://devziaus.tech</a><br /><strong>Contact email:</strong> <a href="mailto:contact@devziaus.tech">contact@devziaus.tech</a></p>
        <p>This page provides the official data deletion instructions for DevZiaus (“we”, “us”, or “our”). It explains how you can request the deletion of personal data we collect through our website at <a href="https://devziaus.tech">https://devziaus.tech</a>, our mobile applications, and any related services (collectively, the “Services”), including data we receive when you connect a Facebook, Instagram, or other Meta account to our Services.</p>
        <p>If you are looking for information about what we collect and how we use it, please read our <Link href="/privacy-policy">Privacy Policy</Link>.</p>

        <h2>1. Who can request deletion</h2>
        <p>You may request the deletion of your personal data if you have interacted with our Services — for example, by submitting our contact form, creating an account in one of our applications, or contacting us for support. Parents or guardians may submit a request on behalf of a child under the age of 13.</p>

        <h2>2. Data covered by your request</h2>
        <p>Depending on how you use our Services, the personal data we may hold includes:</p>
        <ul>
          <li>Contact details you submit through our contact form, such as your name, email address, phone number, and message.</li>
          <li>Account or profile information, if an application requires you to create an account.</li>
          <li>Support requests and other communications you send to us.</li>
          <li>App usage and device information that can be linked to you.</li>
          <li>Any other personal information you voluntarily provide to us.</li>
        </ul>
        <p>Anonymous or aggregated information that can no longer be used to identify you is not personal data and is not covered by a deletion request.</p>

        <h2>3. Data received from Meta (Facebook and Instagram)</h2>
        <p>This page applies to all DevZiaus applications and integrations that use Meta Platform data. Some of our applications and services allow you to sign in or interact using Facebook, Instagram, Messenger, or other Meta products, including through Facebook Login. When you connect your Meta account to our Services, we may receive information that you choose to share, such as your name, email address, profile picture, and Meta user ID. The exact information depends on the permissions you approve when you connect your account.</p>
        <p>You can request deletion of this data using the instructions in section 4. You can also remove our application’s access to your Facebook or Instagram account at any time through your Meta account settings (for Facebook, go to <strong>Settings &amp; privacy &gt; Settings &gt; Apps and websites</strong>). Removing access stops future data collection, but it does not by itself delete data we have already received. To delete that data, please submit a deletion request using the steps below. To request deletion of data held by Meta itself, please use Meta’s own privacy and deletion tools.</p>

        <h2>4. How to request deletion</h2>
        <ol>
          <li>Send an email to <a href="mailto:contact@devziaus.tech?subject=Data%20Deletion%20Request">contact@devziaus.tech</a> with the subject line <strong>“Data Deletion Request”</strong>.</li>
          <li>Include your full name, the email address or phone number associated with your data, the name of the website, application, or service you used, and any other details that can help us locate your data.</li>
          <li>Send the request from the email address associated with your data whenever possible. If we cannot verify your identity from the information provided, we may ask for additional details before processing the request. This protects your data from unauthorized deletion.</li>
          <li>Alternatively, you can use the <Link href="/#contact">contact form</Link> on our website and mention “Data Deletion Request” in your message.</li>
        </ol>

        <h2>5. What happens after you submit a request</h2>
        <ul>
          <li>We acknowledge receipt of your request within 5 business days.</li>
          <li>We verify your identity if additional information is needed.</li>
          <li>We delete the personal data covered by your request from our active systems within 30 days.</li>
          <li>We send you a confirmation by email once the deletion is complete.</li>
          <li>Residual copies held in backups are overwritten or deleted as part of our regular backup cycle, normally within 90 days.</li>
        </ul>

        <h2>6. Data we may keep</h2>
        <p>We may retain limited information when required by law or when necessary for legitimate purposes, including:</p>
        <ul>
          <li>Records we must keep to comply with legal, tax, or accounting obligations.</li>
          <li>Information needed to resolve disputes, prevent fraud or abuse, or enforce our agreements.</li>
          <li>A record of your deletion request and our response to it.</li>
        </ul>
        <p>Any retained data is limited to what is necessary and is deleted when it is no longer needed.</p>

        <h2>7. Third-party services</h2>
        <p>Some data may be processed by third-party providers, such as hosting providers and email service providers. Where required, we will forward your deletion request to the relevant providers. You can also exercise your privacy choices directly with those providers.</p>

        <h2>8. Children’s privacy</h2>
        <p>Our Services are not directed to children under the age of 13, and we do not knowingly collect personal data from children. If you believe that a child has provided personal data to us, please contact us and we will delete it promptly.</p>

        <h2>9. Contact us</h2>
        <p>If you have questions about this page or need help with a deletion request, contact us at <a href="mailto:contact@devziaus.tech">contact@devziaus.tech</a>. We aim to respond within 5 business days.</p>
      </div>
    </div>
  );
}
