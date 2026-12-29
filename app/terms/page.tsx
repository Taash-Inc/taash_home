import LegalPage, { A, List, Mail, P, Sub, type LegalSection } from '@/components/LegalPage';
import { pageMetadata } from '@/lib/page-metadata';
import type { Metadata } from 'next';

export const metadata: Metadata = pageMetadata({
  title: 'Terms of Service',
  // An uptime check looks for "Terms and Conditions for using Taash", the page's old name: keep
  // those words here until the check changes.
  description: 'Terms and Conditions for using Taash financial management services.',
  path: '/terms',
});

const SHORT_VERSION = [
  'Taash helps you keep your records and estimate your personal income tax in Nigeria. You file the return and pay the tax yourself.',
  'Our figures are estimates, not tax advice. Check them before you file.',
  'Free costs nothing. The Tax Pack is ₦5,000 for one tax year. The Tax Pass is ₦2,000 a month or ₦18,000 a year.',
  'Autopay is off unless you choose it, and you can turn it off at any time.',
  'A Pass bought on an iPhone renews until you turn it off with Apple.',
  "If you change your mind, you can ask for your money back within 14 days of paying, as long as you haven't used what only that plan gives you.",
  'If you link a bank, Taash can read it. It can never move your money.',
];

const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'About these Terms',
    body: (
      <>
        <P>
          These are the Terms of Service for using Taash: the app and this website.
          “Taash”, “we” and “us” mean Taash Technologies Inc., a company
          registered in Delaware, United States.
        </P>
        <P>
          By making an account or using Taash, you agree to these Terms. If you don&apos;t agree, please
          don&apos;t use Taash. Our <A href='/privacy'>Privacy Policy</A> says what we do with your data.
        </P>
      </>
    ),
  },
  {
    id: 'who-can-use-taash',
    title: 'Who can use Taash',
    body: (
      <>
        <P>
          Taash is for people in Nigeria who earn a salary, work for themselves, create, or run a small
          business. You don&apos;t need a registered business.
        </P>
        <P>You must be at least 18, and legally able to enter into an agreement.</P>
      </>
    ),
  },
  {
    id: 'what-taash-does',
    title: "What Taash does, and what it doesn't",
    body: (
      <>
        <P>Taash:</P>
        <List
          items={[
            'records your income and expenses',
            'reads your receipts',
            'works out an estimate of your personal income tax',
            'makes the papers for your return.',
          ]}
        />
        <P>
          <strong>You file the return and pay the tax yourself.</strong> Taash doesn&apos;t:
        </P>
        <List
          items={[
            'file your return or pay your tax for you',
            'act as a tax authority, or for one',
            'issue tax clearance certificates, tax receipts or assessment notices. Only a tax authority can.',
            'give tax, legal or accounting advice.',
          ]}
        />
        <P>
          For anything unusual, such as income from abroad or a dispute with a tax office, talk to a tax
          professional.
        </P>
      </>
    ),
  },
  {
    id: 'your-part',
    title: 'Your part',
    body: (
      <List
        items={[
          'Give true and complete information.',
          'Check what Taash reads, sorts or suggests, and correct it where it is wrong.',
          'File your return and pay your tax on time.',
          'Keep your sign-in details and your phone safe.',
        ]}
      />
    ),
  },
  {
    id: 'estimates-and-ai',
    title: 'Estimates and AI',
    body: (
      <>
        <P>
          Your estimate is worked out from what is in your account and the Nigeria Tax Act 2025. It can be
          wrong if something is missing, entered wrongly, or if the rules change.
        </P>
        <P>
          Some features use AI: Google&apos;s Gemini. It can make mistakes. What it gives you are
          suggestions, and you decide what to do with them. Each plan has a monthly limit on AI questions.
        </P>
        <P>
          You can stop Taash sharing your data with the AI at any time: Settings, then “Personalize AI
          with my data”. The <A href='/privacy#ai'>Privacy Policy</A> says what the AI is given.
        </P>
      </>
    ),
  },
  {
    id: 'plans-and-prices',
    title: 'Plans and prices',
    body: (
      <>
        <Sub>Free</Sub>
        <P>Your records, your estimate and one linked bank, at no cost.</P>
        <Sub>The Tax Pack: ₦5,000</Sub>
        <P>
          One payment for one tax year&apos;s papers: your return line by line, and its two PDFs. It
          doesn&apos;t renew.
        </P>
        <Sub>The Tax Pass: ₦2,000 a month, or ₦18,000 a year</Sub>
        <P>
          The full app for a month or a year, from the day you pay. If you already have a Pass, more time adds
          on from the day it ends. Moving from a month to a year is different: the year starts that day, and
          the price of that month comes off. On an iPhone, Apple gives back the days left of the month instead.
        </P>
        <List
          items={[
            'A year includes one tax return: the next one due.',
            "If you pay by the month, a return comes with your 12th monthly payment. Skipping a month doesn't start the count again. A month we refunded doesn't count.",
            'When a Pass ends, Taash stops reading your bank that day, and disconnects it 30 days later. Your records, receipts and returns stay.',
          ]}
        />
        <Sub>About prices</Sub>
        <P>
          These are the full prices you pay. Prices can change: the price shown before you pay is the price
          of that payment. If something you already paid for comes off a new plan, you see that before you
          pay too. An offer can have its own terms, shown with it.
        </P>
        <Sub>Coins</Sub>
        <P>
          If you earned TaashCoins in the past, the app still shows your balance. Coins can&apos;t be
          earned, bought or spent.
        </P>
      </>
    ),
  },
  {
    id: 'paying',
    title: 'Paying',
    body: (
      <>
        <P>
          Paystack handles payments. You give your card details to Paystack, and we never see your full
          card number.
        </P>
        <P>
          On an iPhone, the Pass is sold by Apple, under Apple&apos;s rules and at the price Apple shows you.
          That price, and the lengths on sale, can differ from the ones above.
        </P>
        <P>
          A Pass bought through Apple renews by itself, each month or each year, until you turn it off. On
          your iPhone, open Settings, tap your name, then Subscriptions.
        </P>
      </>
    ),
  },
  {
    id: 'autopay',
    title: 'Autopay',
    body: (
      <>
        <P>
          Autopay renews your Pass from a saved card. It is off unless you choose it. It is for cards saved
          with Paystack, not for a Pass bought through Apple.
        </P>
        <List
          items={[
            'Before you turn it on, we show you how much it takes and when.',
            'We remind you three days before a monthly payment, and thirty days before a yearly one.',
            'You can turn it off at any time. Your Pass then runs to its last day.',
            'It never takes more than the amount you agreed to. If our price goes up, you pay the old one until you say yes to the new one.',
            'If your card is refused, we try again on each of the next three days, and your Pass stays on for those days. If it still fails, autopay turns off.',
            'Saving or changing a card can take ₦50 to check it. We send it back.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'refunds',
    title: 'Refunds',
    body: (
      <>
        <Sub>Always refunded</Sub>
        <P>
          A double charge, a payment that didn&apos;t deliver what you paid for, or our mistake. Contact
          support in the app and tell us which payment.
        </P>
        <Sub>If you change your mind</Sub>
        <P>
          Ask within 14 days of paying, in Profile, then Your plan, then Request a refund. We refund you if
          you haven&apos;t used anything only that plan gives you.
        </P>
        <P>For the Tax Pack, that means you haven&apos;t:</P>
        <List
          items={[
            'opened a part of your return, or made its PDFs',
            'brought in the full year from your bank',
            'opened more than the first fix from your money check-up.',
          ]}
        />
        <P>For the Tax Pass, it means all of those, and that you haven&apos;t:</P>
        <List
          items={[
            'asked more AI questions, or asked for more AI checks, than Free allows',
            'linked a second bank',
            "saved receipts that Free wouldn't keep.",
          ]}
        />
        <P>
          Things Taash does by itself don&apos;t count. If you moved up from the Pack to the Pass, opening
          your return or making its PDFs doesn&apos;t count either, and you ask for the refund on the Pass.
        </P>
        <List
          items={[
            'You can have one change-of-mind refund in any 12 months, across the Pack and the Pass.',
            'If you paid for the Pass more than once, the last payment is the one refunded.',
            'Your Pass pauses while a person checks your request.',
          ]}
        />
        <Sub>Bought through Apple</Sub>
        <P>Apple decides refunds for anything bought through Apple. Ask Apple for it.</P>
        <P>None of this takes away a right to a refund that the law gives you.</P>
      </>
    ),
  },
  {
    id: 'your-bank',
    title: 'Linking your bank',
    body: (
      <>
        <P>
          Linking a bank is your choice. Taash reads your bank through Mono. It can never move your money.
        </P>
        <List
          items={[
            "You sign in to your bank in Mono's window. Taash never sees your bank password.",
            'Free links one bank, and you can change it once every 30 days. The Pass links up to five.',
            'On Free and the Tax Pack, Taash reads your bank once, when you link it. The Tax Pack also brings in its full tax year from one bank, once.',
            'On Free and the Tax Pack, Taash disconnects your bank 30 days after you link it. What it brought in stays.',
            'On Free and the Tax Pack, if you unlink a bank and link the same one again, it brings in new records once every 30 days at most.',
            'With the Tax Pass, Taash reads your bank once a week.',
            'When a Pass ends, Taash stops reading your bank that day, and disconnects it 30 days later. What it brought in stays.',
            'You can disconnect a bank at any time. What it already brought in stays in your records.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'your-records',
    title: 'Your records and receipts',
    body: (
      <>
        <P>
          What you put in Taash is yours. You let us store it and work on it so that Taash can do its job
          for you.
        </P>
        <P>
          Free backs up the receipts of expenses you mark as deductible or for your business. Other
          receipts stay on your phone only. The Pass backs up every receipt.
        </P>
      </>
    ),
  },
  {
    id: 'closing-your-account',
    title: 'Closing your account',
    body: (
      <>
        <P>
          You can delete your account at any time in Settings, then Privacy &amp; Security, then Delete my
          account. It can&apos;t be undone, so save anything you want to keep first.
        </P>
        <P>
          Deleting your account doesn&apos;t stop Apple&apos;s payments. Turn them off with Apple first.
        </P>
        <P>
          If you paid for a Pass that hasn&apos;t ended, it comes back if you sign up again with the same
          email. The <A href='/privacy#how-long'>Privacy Policy</A> says what we keep to do that. A Tax Pack you
          bought on its own doesn&apos;t come back. If no Pass is running, payments you made toward a return end
          too.
        </P>
        <P>
          We may suspend or close an account if these Terms are broken, if we suspect fraud, or if the law
          requires it.
        </P>
      </>
    ),
  },
  {
    id: 'liability',
    title: 'What we are not liable for',
    body: (
      <>
        <P>To the extent permitted by law, Taash is not liable for:</P>
        <List
          items={[
            'losses from a wrong AI suggestion',
            'penalties from an improper tax filing',
            'delays in making a document',
            'errors in the information you entered.',
          ]}
        />
      </>
    ),
  },
  {
    id: 'ownership',
    title: 'Who owns Taash',
    body: (
      <P>
        The content, design, code and tools in Taash belong to Taash Technologies Inc. You may not copy them
        without our permission.
      </P>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing law',
    body: (
      <P>
        These Terms are governed by the laws of the State of Delaware, United States. Where services apply in
        Nigeria, supplementary interpretation may apply under local tax regulations and the Nigeria Data
        Protection Act 2023.
      </P>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to these Terms',
    body: (
      <P>
        We may change these Terms. Each version has its own number and date, at the top of this page. When a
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
        <Mail to='legal@taash.tax' />
      </P>
    ),
  },
];

const CHANGES = [
  'Rewritten in plain words, for Taash as it is now.',
  'Salary earners are included, and nobody needs a registered business.',
  'Taash no longer sells coins. The plans are Free, the Tax Pack and the Tax Pass.',
  'Clear rules for refunds and autopay replace “case-by-case review”.',
  'Features Taash doesn\'t have are gone, such as a network of accountants and company invoices.',
  'When Terms change in a way you need to agree to, the app now asks you.',
  'You can have one change-of-mind refund in any 12 months. It was one for each tax year.',
  'This page is called Terms of Service, as it is in the app.',
  "It says that a Pass bought on an iPhone renews until you turn it off with Apple, what happens when you move from a month to a year there, and that deleting your account doesn't stop Apple's payments.",
  'It says when a bank is disconnected on Free and the Tax Pack, and what doesn\'t come back if you delete your account.',
];

export default function TermsPage() {
  return (
    <LegalPage title='Terms of Service' shortVersion={SHORT_VERSION} sections={SECTIONS} changes={CHANGES} />
  );
}
