import { DefaultLayout } from '@/components/defaultLayout';

export default function PrivacyPolicy() {
  return (
    <DefaultLayout>
      <section className="mx-auto my-[10vh] h-fit min-h-screen max-w-7xl px-6 md:px-10">
        <h1 className="w-full text-balance text-3xl font-semibold sm:text-center sm:text-5xl">Privacy Policy</h1>
        <h2 className="mt-2 text-sm font-medium text-foreground/70 sm:mt-4 sm:text-balance sm:text-center sm:tracking-wide lg:text-xl">
          Last updated: 30.12.2026
        </h2>

        <h3 className="mt-[10vh] text-lg font-medium lg:text-2xl">Introduction:</h3>
        <p>
          Welcome to First 2 Apply&apos;s Privacy Policy. This policy outlines our practices regarding the collection,
          use, and protection of your personal information. Understanding our approach to data privacy is crucial for
          you to make informed decisions about using our services. We are committed to maintaining your trust by
          handling your personal information responsibly and transparently. This service is proudly provided by BeastX
          Industries SRL, a company based in Romania committed to delivering innovative solutions tailored to your
          career advancement needs. By using First 2 Apply, you agree to our Terms of Service, which outline the legal
          agreement between you and BeastX Industries SRL regarding your use of our service.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Information Collection:</h3>
        <p>We collect the information needed to run First 2 Apply:</p>
        <ul className="list-disc pl-6">
          <li>Account information: your email address, and your password in hashed form.</li>
          <li>
            Job search information: the job board searches you save, the jobs found by them, the status and labels you
            give to jobs, and the notes you write.
          </li>
          <li>Matching preferences: the companies you block and the instructions you write for the AI job filter.</li>
          <li>
            Page content: when a job board page can&apos;t be read correctly, we may save a copy of that page to fix the
            problem.
          </li>
          <li>
            Subscription information: your plan, its end date and your Stripe customer number. Card details are entered
            at Stripe and we never see them.
          </li>
          <li>
            Usage and technical information: the actions you take in the desktop app, its version, your operating
            system, a device identifier, and logs of requests and errors.
          </li>
          <li>Reviews and messages you send us.</li>
        </ul>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Use of Information:</h3>
        <p>
          We use this information to find jobs for you and keep them in sync between your devices, to filter jobs by
          your preferences, to send job alerts and emails about your account and our product, to handle payments, to fix
          problems, to understand how the app is used, and to measure our advertising. We do not sell your personal
          information.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Data Sharing and Disclosure:</h3>
        <p>We share information with companies that help us run First 2 Apply, only for the purposes listed here:</p>
        <ul className="list-disc pl-6">
          <li>Supabase: account login, database and servers.</li>
          <li>Vercel and Cloudflare: hosting and network traffic for our websites and services.</li>
          <li>Stripe: payments.</li>
          <li>MailerSend and MailerLite: job alerts, account emails and product emails.</li>
          <li>
            OpenRouter, and the AI model providers it uses: if you use the AI job filter, they receive your filter
            instructions and the details of the job. If you use custom job pages, they receive the content of those
            pages.
          </li>
          <li>
            Amplitude: usage of the desktop app, including your account identifier, your email address, your matching
            preferences and reviews you submit.
          </li>
          <li>Mezmo: logs, which can include your account identifier and email address.</li>
          <li>
            Google and Reddit: website analytics and advertising measurement, using cookies and similar technologies on
            our website.
          </li>
        </ul>
        <p>
          Some of these companies process data outside the European Union. We may also disclose information if the law
          requires it.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">AI Apps You Connect:</h3>
        <p>
          You can connect AI apps, such as Claude, to your First 2 Apply account. This is optional, and an app gets
          access only after you log in and approve it. A connected app can read your jobs, including their descriptions,
          status and labels, and your saved searches, and it can see your email address. It cannot read your notes, and
          it cannot change or delete anything in your account.
        </p>
        <p>
          When you use a connected app, the information it requests is sent to the company that provides it and is
          handled under that company&apos;s own privacy policy. We do not receive your conversations with the app, only
          the requests it makes to us, such as the words to search for. We log which request was made and by which
          account, but not its search words or results. To stop access, remove First 2 Apply from the app. You can also
          ask us to revoke it at contact@first2apply.com.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Data Retention:</h3>
        <p>
          We keep your account and job search information for as long as you have an account. You can ask us to delete
          your account and its data at any time by writing to contact@first2apply.com. We may keep some records for
          longer where the law requires it, such as invoices.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Data Security:</h3>
        <p>
          First 2 Apply prioritizes the security of your personal information. We use Supabase for authentication and
          its database with Row Level Security (RLS) to ensure that your data is protected. These robust security
          measures are designed to safeguard your data from unauthorized access and breaches, maintaining the
          confidentiality and integrity of your personal information while you use our service.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">User Rights:</h3>
        <p>
          As a user of First 2 Apply, you have certain rights under the General Data Protection Regulation (GDPR). These
          include the right to access, correct, delete, or restrict the processing of your personal data. You also have
          the right to object to processing and the right to data portability. We respect these rights and are committed
          to providing the necessary support to exercise them. For any requests or inquiries about your data, please
          contact us at contact@first2apply.com.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Policy Updates:</h3>
        <p>
          First 2 Apply reserves the right to update this privacy policy at any time. Changes will be made to reflect
          new practices or regulatory requirements. We will notify users of significant changes through our website or
          via direct communication. We encourage users to review this policy periodically to stay informed about how we
          are protecting the personal information we collect. Your continued use of the service after any changes
          signifies your acceptance of our updated privacy policy.
        </p>

        <h3 className="mt-[5vh] text-lg font-medium lg:text-2xl">Contact Information:</h3>
        <p>
          For any questions, concerns, or feedback regarding our privacy practices or this policy, please feel free to
          reach out to us at contact@first2apply.com. We are dedicated to addressing your inquiries promptly and
          ensuring your experience with First 2 Apply is secure and satisfactory. Your input is valuable to us as we
          strive to maintain the highest standards of privacy and service.
        </p>
      </section>
    </DefaultLayout>
  );
}
