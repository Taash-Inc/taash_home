import LegalPage, { A, Bullets, List, Mail, P, Sub, type LegalSection } from '@/components/LegalPage';
import { pageMetadata } from '@/lib/page-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMetadata({
  title: 'Privacy Policy',
  // An uptime check looks for "how we collect, use, and protect your personal information": keep
  // those words.
  description: 'Privacy Policy for Taash - Learn how we collect, use, and protect your personal information.',
  path: '/privacy',
});

const PRIVACY_EMAIL = 'privacy@taash.tax';

const SHORT_VERSION = [
  'Taash keeps what you put in it. It reads your bank or your Gmail only if you connect them, and it can never move your money.',
  "Some features share your transactions, income and tax details with Google's AI. One switch in Settings stops that.",
  "We don't sell your personal data.",
  'Your records are stored in the United States.',
  'You can export your records, correct them, or delete your account in the app.',
  'When you delete your account, your records go. We keep a few things, such as payment records, and this page lists them.',
];

/** What the AI is given with the switch on. One line each, so a change to one is a change here. */
const AI_IS_GIVEN = (
  <Bullets>
    <li>
      <strong>When you ask a question:</strong> your question, your earlier messages in that chat, your
      kind of work, the tax office for your state, your totals of income and spending, your newest
      transactions, a list of your saved receipts, and what is on the page you asked from.
    </li>
    <li>
      <strong>With that question, your tax details:</strong> your reliefs, your tax estimate, the figures it is
      worked out from, and tax already taken from your pay or income.
    </li>
    <li>
      <strong>When you ask from a help page about receipts from email:</strong> the receipts Taash found
      there, and the names of senders you blocked.
    </li>
    <li>
      <strong>To suggest a category, or whether an expense may be deductible:</strong> the shop or the
      description, the items on the receipt, your kind of work, and the category you chose for that shop
      before.
    </li>
    <li>
      <strong>To sort transactions from your bank:</strong> the bank&apos;s description of each one.
    </li>
    <li>
      <strong>To read a receipt your phone isn&apos;t sure of:</strong> the text on it, which can include a
      name printed there. If the total still can&apos;t be read, a photo of the receipt or a part of it, with
      printed phone numbers, addresses and ID numbers covered first. Handwriting isn&apos;t covered.
    </li>
    <li>
      <strong>To read a receipt from your email:</strong> the words of that email around its total.
    </li>
  </Bullets>
);

const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'About this policy',
    body: (
      <>
        <P>
          This policy says how we collect, use, and protect your personal information, in the Taash app and
          on this website. “Taash”, “we” and “us” mean Taash Technologies Inc.,
          a company registered in Delaware, United States.
        </P>
        <P>
          Taash is for people in Nigeria who earn a salary, work for themselves, create, or run a small
          business. The law that protects your data there is the Nigeria Data Protection Act 2023.
        </P>
        <P>
          Questions about your data: <Mail to={PRIVACY_EMAIL} />
        </P>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    body: (
      <>
        <Sub>What you give us</Sub>
        <List
          items={[
            'Your name and email. If you add them: your phone number, state, kind of work and Tax ID.',
            'Your income, expenses, receipts and their photos.',
            'What your tax estimate and return need, such as payslip figures, pension, rent, your home address, and who your employer or landlord is.',
            'What you write to us when you ask for help.',
          ]}
        />
        <Sub>If you link a bank</Sub>
        <P>
          The bank&apos;s name, the name on the account, the last four digits of its number, its type and
          balance, and its transactions. You sign in to your bank in Mono&apos;s window, so we never see your
          bank password.
        </P>
        <P>
          With the Tax Pass, Taash reads your bank once a week. On Free and the Tax Pack, it reads it when you
          link it, and doesn&apos;t keep reading it. The <A href='/terms#your-bank'>Terms</A> have the full
          rules.
        </P>
        <Sub>If you connect Gmail, or forward receipts to your Taash address</Sub>
        <P>
          Taash looks in Gmail for emails that look like receipts, invoices and orders, and skips the rest.
          For each receipt it keeps the shop, the date, the amount and a copy. It can read your email but
          can&apos;t send, change or delete it.
        </P>
        <Sub>If you pay</Sub>
        <P>
          What you paid for, how much, when, and the payment&apos;s reference. If you save a card: its type,
          its last four digits, and a code from Paystack that lets us charge it for what you agreed to. We
          never see the full card number.
        </P>
        <P>
          For a Pass bought on an iPhone, Apple tells us what you bought, the price, your App Store&apos;s
          country and whether it renews. Apple gets a random code that stands for your account, so that the
          payment reaches it.
        </P>
        <Sub>From your phone</Sub>
        <P>
          Which version of the app you use, on which kind of phone, and what we need to send it
          notifications. We also get{' '}
          <A href='#usage-and-crashes'>usage counts and crash reports</A>.
        </P>
      </>
    ),
  },
  {
    id: 'why',
    title: 'Why we use it, and what lets us',
    body: (
      <>
        <P>The law asks us to have a reason for each use:</P>
        <Bullets>
          <li>
            <strong>To give you the service you signed up for:</strong> your account, records, estimate and
            papers, reminders, payments, refunds, and help when you ask for it.
          </li>
          <li>
            <strong>Because you said yes:</strong> reading your bank, reading your Gmail, a replay of your
            screen when something goes wrong, and emails about the waiting list. You can take back a yes at
            any time.
          </li>
          <li>
            <strong>Because we have a fair reason, which the law calls a legitimate interest:</strong> AI
            suggestions, finding and fixing problems, learning which screens work, stopping misuse, and
            keeping records of payments and of what was agreed. You can object, and you can turn off the AI
            and the usage counts yourself.
          </li>
          <li>
            <strong>Because a law requires it,</strong> where one does.
          </li>
        </Bullets>
        <P>
          Taash makes estimates and suggestions. It doesn&apos;t make a decision about you that has a legal
          effect.
        </P>
      </>
    ),
  },
  {
    id: 'who',
    title: 'Who handles it for us',
    body: (
      <>
        <P>These companies handle data so that the app can work:</P>
        <Bullets>
          <li>
            <strong>Google (Firebase and Google Cloud):</strong> your account, records and files,
            notifications, usage counts and crash reports.
          </li>
          <li>
            <strong>Google (Gemini):</strong> the AI. See <A href='#ai'>what the AI gets</A>.
          </li>
          <li>
            <strong>Google (sign-in and Gmail):</strong> only if you use them.
          </li>
          <li>
            <strong>Apple:</strong> if you sign in with Apple, or buy on an iPhone.
          </li>
          <li>
            <strong>Mono:</strong> your bank, if you link one. It gets your name and email from us.
          </li>
          <li>
            <strong>Paystack:</strong> payments and saved cards.
          </li>
          <li>
            <strong>Postmark:</strong> emails from the app, and receipts you forward to your Taash address.
          </li>
          <li>
            <strong>Google (email):</strong> the app&apos;s welcome email, and its other emails when Postmark is
            switched off.
          </li>
          <li>
            <strong>Sentry:</strong> reports of what went wrong, how fast the app is, and replays from people
            who said yes.
          </li>
          <li>
            <strong>Slack:</strong> tells our team that a support message came in. It gets a reference
            number, the app version, the kind of phone and the last screen, not your name or your message.
          </li>
        </Bullets>
        <P>
          The part on <A href='#website'>this website</A> names the companies that handle its data.
        </P>
        <Sub>What our team sees</Sub>
        <P>The tools our team works with show:</P>
        <List
          items={[
            "Your name, email, plan, payments, how much you use the AI, when you joined and last used Taash, and which banks and Gmail you've connected, to help you and to run Taash.",
            'What you send to support. A copy also goes to our support email inbox.',
            "To check that receipts from email are matched well: a receipt's shop, amount and day, and the bank payment it was matched to, with account and phone numbers taken out. Never the words of the email. We do this only for people who agreed to test it with us.",
          ]}
        />
        <P>
          We don&apos;t sell your personal data. We may have to hand over data when a law or a court requires
          it.
        </P>
      </>
    ),
  },
  {
    id: 'where',
    title: 'Where it is kept',
    body: (
      <P>
        Your account, records and files are stored in the United States. What goes to Sentry is stored in the
        European Union. So using Taash means that your data leaves Nigeria. The other companies on this page
        may also handle data outside Nigeria.
      </P>
    ),
  },
  {
    id: 'ai',
    title: 'What the AI gets',
    body: (
      <>
        <P>
          Taash uses Google&apos;s Gemini. One switch decides whether it gets your data: Settings, then
          “Personalize AI with my data”. It is on when you open an account. The app tells you what is
          shared before it first sends any of it.
        </P>
        <Sub>With the switch on</Sub>
        <P>Taash shares your transactions, income and tax details with the AI. This is what goes, and when:</P>
        {AI_IS_GIVEN}
        <P>
          A transfer to or from someone is different. With a question, a suggestion or sorting, the AI gets
          its amount and category if it has one, and not its description, which often names the other person.
        </P>
        <P>
          Account numbers, phone numbers and email addresses are taken out of text before it is sent.
        </P>
        <Sub>With the switch off</Sub>
        <P>
          None of that is sent, and nothing from a receipt or from a PDF you choose. You can still ask the AI
          a general question. Then it gets the words you type, with account numbers, phone numbers and email
          addresses taken out, and none of your records.
        </P>
        <P>
          The AI only suggests. It never marks an expense as deductible by itself.
        </P>
      </>
    ),
  },
  {
    id: 'usage-and-crashes',
    title: 'Usage counts, crash reports and replays',
    body: (
      <>
        <P>
          <strong>Usage counts</strong> tell us which screens work and which don&apos;t. They never include
          amounts, names or receipts. To turn them off: Settings, then Privacy &amp; Security, then “Share
          usage data”.
        </P>
        <P>
          <strong>Crash and problem reports</strong> tell us what broke. We build them to hold codes, not your
          words or figures.
        </P>
        <P>Both are tied to your account&apos;s ID, not to your name or email.</P>
        <P>
          Our server keeps a line for each request the app sends: the time, which part of Taash it asked for,
          the app&apos;s version, your internet address and your account&apos;s ID. It never holds an amount, a
          name or a receipt. We use it to find out what went wrong. The lines are deleted after 90 days.
        </P>
        <Sub>“Help fix problems”</Sub>
        <P>This is your choice, and it is off unless you say yes. If you do:</P>
        <List
          items={[
            'When something goes wrong, Taash sends a replay of your screen from the 30 seconds before it, and keeps recording until you close the app.',
            "Words, figures and pictures are covered. Linking a bank and reading an email aren't recorded.",
            'Only our team sees it, in Sentry. It is deleted after 30 days.',
            'You can turn it off at any time in Settings, then Privacy & Security.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'on-your-phone',
    title: 'What stays on your phone',
    body: (
      <List
        items={[
          'Your face and fingerprint. Your phone checks them, and Taash only hears yes or no.',
          'The first reading of a receipt. Your phone turns the photo into text itself.',
          'Your AI chats, for 30 days or until you start a new one. Our servers keep neither your questions nor the answers.',
          "Receipt photos that the Free plan doesn't back up.",
          "Copies of receipt photos you've added or opened lately, so they open at once. Each goes after about 30 days without being opened, or when you sign out.",
          "A receipt you read and didn't save, for 7 days or until you sign out. One you keep for later stays 30 days, even if you sign out. To clear everything, choose Remove everything when you log out.",
        ]}
      />
    ),
  },
  {
    id: 'how-long',
    title: 'How long we keep it',
    body: (
      <>
        <Sub>While your account is open</Sub>
        <P>We keep your account and your records. Some things go sooner:</P>
        <List
          items={[
            'a receipt found in your email that you never decide on: 60 days',
            'a receipt from your email that you skip: 30 days after you skip it',
            'a question you choose to send us from a help page, kept without your name: 90 days',
            'a replay: 30 days.',
          ]}
        />
        <P>
          We also count how well receipts are read. Those counts name nobody, and are kept for 13 months.
        </P>
        <P>
          If you disconnect a bank, Taash stops reading it. When a Tax Pass ends, Taash stops reading your bank
          that day, and disconnects it 30 days later. Either way, what it already brought in stays in your
          records. If you disconnect Gmail, you choose whether the receipts it added stay.
        </P>
        <P>
          On Free and the Tax Pack, Taash disconnects your bank 30 days after you link it. What it brought in
          stays.
        </P>
        <Sub>When you delete your account</Sub>
        <P>
          <strong>Deleted:</strong> your profile, transactions, receipts and their photos, tax records, linked
          banks, saved cards, connected Gmail, and your messages to support in the app. We also ask Mono to
          unlink your banks, Paystack to stop your saved cards, and Google to end our access to your Gmail.
        </P>
        <P>
          Deleting your account doesn&apos;t stop Apple&apos;s payments. Turn them off with Apple first.
        </P>
        <P>
          <strong>Kept:</strong>
        </P>
        <Bullets>
          <li>
            Records of your payments and refunds.
          </li>
          <li>
            Proof of what you agreed to about your bank, Gmail and autopay, and when.
          </li>
          <li>
            That the account existed, by its ID, and when it was deleted. If a payment, a card or a bank link still has to be closed, also what we need to close it.
          </li>
          <li>
            If your Tax Pass hasn&apos;t ended, what we need so that it comes back if you do. To do that we
            keep a coded copy of your email, the payment and how many payments you&apos;ve made. They are kept
            until the days you paid for are over. For a Pass bought on an iPhone, we also keep what Apple last
            told us about its renewal: whether it renews, when, and the price.
          </li>
          <li>
            If you had a change-of-mind refund, a coded copy of your email with it, so that the limit of one in any 12 months holds.
          </li>
          <li>
            If you used a discount, a coded copy of your email with it, so that one given once isn&apos;t given again.
          </li>
          <li>
            A coded copy of your Taash receipt address, if you had one, so that nobody else is ever given it.
          </li>
          <li>
            If you joined the waiting list, a coded copy of that email, so that you still get the price you were
            promised if you come back.
          </li>
          <li>
            The copy of any support message in our support email inbox.
          </li>
          <li>
            Usage counts and problem reports that were already sent. They carry the old account&apos;s ID, not your name.
          </li>
          <li>
            The server&apos;s lines about requests you already sent, for up to 90 days.
          </li>
        </Bullets>
        <Sub>What other companies keep</Sub>
        <P>
          Usage counts, crash and problem reports, emails and Slack messages are kept by the companies that
          handle them, for the time set in their own settings.
        </P>
        <Sub>Backups</Sub>
        <P>
          Backups are kept for up to 35 days, then deleted. So what you delete can stay in a backup for up to
          35 days.
        </P>
      </>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights, and how to use them',
    body: (
      <>
        <Sub>In the app</Sub>
        <List
          items={[
            'Get a copy: Settings, then Export transactions. You choose a year and get a CSV file.',
            'Correct something: open the record, or Personal Information in Settings, and change it.',
            'Stop the AI getting your data: Settings, then “Personalize AI with my data”.',
            'Stop usage counts or replays: Settings, then Privacy & Security.',
            'Disconnect your bank or Gmail: Settings.',
            'Delete your account: Settings, then Privacy & Security, then Delete my account.',
          ]}
        />
        <Sub>By email</Sub>
        <P>
          Under the Nigeria Data Protection Act 2023 you can also ask us for a copy of all the data we hold
          about you, ask us to correct, delete or limit the use of it, object to how we use it, and take back a
          yes. Write to <Mail to={PRIVACY_EMAIL} />.
        </P>
        <P>
          If you are unhappy with what we do, you can complain to the{' '}
          <A href='https://ndpc.gov.ng'>Nigeria Data Protection Commission</A>.
        </P>
        <Sub>Keeping it safe</Sub>
        <P>
          Data is encrypted on its way to us and where it is stored. You can lock the app with your face or
          fingerprint.
        </P>
        <P>
          If a breach is likely to put you at risk, the law gives us 72 hours to tell the Commission. If the
          risk to you is high, we must tell you straight away.
        </P>
      </>
    ),
  },
  {
    id: 'website',
    title: 'This website and the waiting list',
    body: (
      <>
        <Sub>If you join the waiting list</Sub>
        <P>
          We keep your name, your email, your kind of work if you give it, and which advert or link brought
          you. We use them to email you about Taash. The app also keeps a coded copy of your email, so that it can
          give you the price you were promised.
        </P>
        <Bullets>
          <li>
            <strong>Supabase</strong> stores the list.
          </li>
          <li>
            <strong>OneSignal</strong> sends the emails.
          </li>
          <li>
            <strong>Slack</strong> tells our team that you joined, with your name, email and kind of work.
          </li>
          <li>
            <strong>Cloudflare</strong> checks that you are a person and not a bot. If the check doesn&apos;t
            finish, we keep a separate record of your sign-up, with a coded copy of your internet address, for
            our team to approve.
          </li>
        </Bullets>
        <Sub>Your email choices</Sub>
        <P>
          Every email has a link to your own preferences page. There you can get fewer emails, stop them all,
          or leave the waiting list. Leaving deletes your details from the list, its backup copy, the
          separate record of a sign-up whose check didn&apos;t finish, and OneSignal. It doesn&apos;t delete the
          message in Slack, or the app&apos;s coded copy of your email if it was already made. To have those
          deleted, write to <Mail to={PRIVACY_EMAIL} />.
        </P>
        <Sub>If you only visit</Sub>
        <Bullets>
          <li>
            <strong>Vercel</strong> runs the website, and counts visits and how fast pages load.
          </li>
          <li>
            If a page breaks, your browser sends us a short report, with emails, long numbers and links cleaned out. It goes to Vercel and Slack.
          </li>
          <li>
            We set no cookies. Your browser itself remembers that you joined and your first name, and, until you close the tab, which advert or link brought you.
          </li>
          <li>
            What you type in the tax calculator stays in your browser.
          </li>
        </Bullets>
      </>
    ),
  },
  {
    id: 'age',
    title: 'Age',
    body: <P>Taash is for people who are at least 18.</P>,
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <P>
        We may change this policy. Each version has its own number and date, at the top of this page. When a
        change is one you need to agree to again, the app asks you before you carry on.
      </P>
    ),
  },
  {
    id: 'contact',
    title: 'Contact',
    body: (
      <P>
        Taash Technologies Inc.
        <br />
        <Mail to={PRIVACY_EMAIL} />
      </P>
    ),
  },
];

const CHANGES = [
  'Rewritten in plain words, for Taash as it is now.',
  'It names each company that handles your data, and says what for.',
  'It says what the AI gets, and how to stop it.',
  'It says how long things are kept, what stays after you delete your account, and that backups are kept for up to 35 days.',
  'It explains “Help fix problems”, the waiting list and the email preferences page.',
  'The line about regular security reviews is gone.',
  'It says that we keep a coded copy of a waiting-list email, for the price you were promised.',
  'It says what our server keeps about each request the app sends, what we keep about a Tax Pass bought on an iPhone, and whose receipts we check.',
  'It says that your phone keeps copies of receipt photos for about 30 days.',
  'The limit on change-of-mind refunds is one in any 12 months.',
  'It says more about what our team sees, what the AI gets, what stays on your phone, and payments through Apple.',
  "It says when a bank is disconnected on Free and the Tax Pack, and that deleting your account doesn't stop Apple's payments.",
  'It says that we keep a coded copy of your email with a discount you used.',
];

export default function PrivacyPage() {
  return (
    <LegalPage title='Privacy Policy' shortVersion={SHORT_VERSION} sections={SECTIONS} changes={CHANGES} />
  );
}
