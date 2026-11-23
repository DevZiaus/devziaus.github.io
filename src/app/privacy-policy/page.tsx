import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = { title: 'Privacy Policy | DevZiaus', description: 'How DevZiaus collects and uses information on devziaus.tech.' };

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:py-20">
      <Link href="/" className="btn btn-ghost !min-h-10 !rounded-xl !px-4 text-sm">
        <ArrowLeft size={16} aria-hidden />
        Back to home
      </Link>
      <h1 className="section-title mt-8 font-display font-extrabold">Privacy Policy</h1>
      <p className="mt-3 text-muted">Privacy Policy for Dev Ziaus</p>
      <div className="card legal mt-8 p-6 sm:p-10">
        <p>At DevZiaus, accessible from https://devziaus.tech, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by DevZiaus and how we use it.</p>
        <p>If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us.</p>
        <p>For instructions on how to request deletion of your personal data, please read our <Link href="/data-deletion">Data Deletion Instructions</Link>.</p>

        <h2>Log Files</h2>
        <p>DevZiaus follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this and a part of hosting services’ analytics. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable. The purpose of the information is for analyzing trends, administering the site, tracking users’ movement on the website, and gathering demographic information.</p>

        <h2>Cookies and Web Beacons</h2>
        <p>Like any other website, DevZiaus uses ‘cookies’. These cookies are used to store information including visitors’ preferences, and the pages on the website that the visitor accessed or visited. The information is used to optimize the users’ experience by customizing our web page content based on visitors’ browser type and/or other information.</p>
        <p>You can choose to disable cookies through your individual browser options. More detailed information about cookie management is available on the respective websites of each web browser.</p>

        <h2>Children’s Information</h2>
        <p>Another part of our priority is adding protection for children while using the internet. We encourage parents and guardians to observe, participate in, and/or monitor and guide their online activity.</p>
        <p>Dev Ziaus does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you think that your child provided this kind of information on our website, we strongly encourage you to contact us immediately and we will do our best efforts to promptly remove such information from our records.</p>

        <h2>Online Privacy Policy Only</h2>
        <p>This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in Dev Ziaus. This policy is not applicable to any information collected offline or via channels other than this website.</p>

        <h2>Consent</h2>
        <p>By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.</p>
      </div>
    </div>
  );
}
