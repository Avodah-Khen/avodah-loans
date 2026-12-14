// Content for the footer's Company and Legal pages, rendered by pages/Info.jsx.
// {email}, {phone} and {city} are filled from the site contact settings.
// LEGAL PAGES (legal: true) ARE DRAFTS: have them reviewed by a lawyer before launch. In development
// they show a "draft" banner; replace the text here once approved.

export const SITE_PAGES = {
  about: {
    title: "About AvodahLoans",
    intro: "We help you find the right loan from India’s banks and NBFCs — compared side by side, explained simply, and free for you.",
    sections: [
      { h: "What we do", p: "AvodahLoans is a loan comparison and facilitation platform. You tell us what you need once; we show matching offers from our lending partners with their rates, EMIs and eligibility, and help you apply." },
      { h: "What we are not", p: "We are not a bank or a lender. Every loan is sanctioned and disbursed by the lender you choose, under that lender’s terms and RBI regulations." },
      { h: "How we earn", p: "Our service is free for borrowers. Lending partners pay us when a loan they approve is disbursed — this never changes the rate or fees you are offered." },
      { h: "What we stand for", list: ["Transparent comparisons — indicative rates, clearly labelled", "Your data used only to find and process your loan", "Help from a real advisor, from search to disbursal"] },
    ],
    links: [["Compare banks & lenders", "/lenders"], ["Search a loan", "/search"]],
  },
  terms: {
    title: "Terms & Conditions",
    legal: true,
    intro: "These terms govern your use of the AvodahLoans website and services. By using the site you agree to them.",
    sections: [
      { h: "1. Our role", p: "AvodahLoans is a loan facilitation platform, not a lender. Loan offers, approvals, interest rates, fees and terms are decided by the lending partner and are subject to their credit assessment." },
      { h: "2. Information on the site", p: "Rates, EMIs, eligibility and other figures are indicative and may change without notice. They are not an offer of credit. Always check the final loan agreement before signing." },
      { h: "3. Your account", p: "You must give accurate information and keep your login secure. You are responsible for activity on your account. Tell us at {email} if you suspect misuse." },
      { h: "4. Your consent", p: "When you apply, you authorise us to share your details with the lender(s) you choose, and authorise those lenders to check your credit information, as described in our Privacy Policy." },
      { h: "5. Fees", p: "Our service is free for borrowers. Lender charges such as processing fees are set and collected by the lender and shown before you accept an offer." },
      { h: "6. Acceptable use", p: "Do not misuse the site, submit false information, attempt unauthorised access, or use automated tools to scrape it." },
      { h: "7. Liability", p: "We work to keep the site accurate and available but cannot guarantee it. To the extent the law allows, we are not liable for lending decisions made by partners or for losses arising from use of indicative information." },
      { h: "8. Changes and governing law", p: "We may update these terms; the latest version is always on this page. These terms are governed by the laws of India, with courts at {city} having jurisdiction." },
    ],
    links: [["Privacy Policy", "/privacy"], ["Grievance Redressal", "/grievance"]],
  },
  privacy: {
    title: "Privacy Policy",
    legal: true,
    intro: "How AvodahLoans collects, uses and protects your personal data, in line with India’s Digital Personal Data Protection Act, 2023.",
    sections: [
      { h: "What we collect", list: ["Contact details: name, mobile number, email", "Loan details you enter: amount, tenure, loan type, pincode", "Profile and employment details, income, and PAN when you provide them", "Documents you upload for an application", "Technical data such as device, browser and usage, to keep the site secure"] },
      { h: "Why we use it", list: ["To show offers and check indicative eligibility", "To process applications you choose to make with a lender", "To contact you about your request (calls, SMS, email)", "To prevent fraud and meet legal obligations"] },
      { h: "Who we share it with", p: "Only the lending partner(s) you choose to apply with, credit bureaus when you consent to a credit check, and service providers who help us run the platform under confidentiality obligations. We do not sell your personal data." },
      { h: "How long we keep it", p: "Only as long as needed for the purpose you gave it for, or as the law requires. You can clear your activity from your dashboard at any time." },
      { h: "Your rights", p: "You can ask to access, correct or erase your data, or withdraw consent, by writing to {email}. Withdrawing consent does not affect applications already submitted to a lender." },
      { h: "Security", p: "We use encryption in transit, access controls and regular reviews to protect your data. No system is perfectly secure — tell us at {email} if you notice anything wrong." },
    ],
    links: [["Terms & Conditions", "/terms"], ["Grievance Redressal", "/grievance"]],
  },
  disclaimer: {
    title: "Disclaimer",
    legal: true,
    intro: "Please read this before relying on any information on AvodahLoans.",
    sections: [
      { h: "Not a lender", p: "AvodahLoans does not lend money. All loans are offered, approved and disbursed by our lending partners at their sole discretion." },
      { h: "Indicative figures", p: "Interest rates, EMIs, eligibility, maximum amounts and fees shown are indicative, based on information from lenders and the details you enter. Your actual terms depend on the lender’s assessment." },
      { h: "Not financial advice", p: "Our tools and guides are for information. Consider your own circumstances, and seek professional advice if needed, before taking a loan." },
      { h: "Third-party information", p: "Lender names and logos belong to their respective owners and are used only to identify the lender’s products." },
    ],
    links: [["Terms & Conditions", "/terms"]],
  },
  grievance: {
    title: "Grievance Redressal",
    legal: true,
    intro: "We want every concern resolved quickly and fairly. Here’s how to raise a complaint and what happens next.",
    sections: [
      { h: "Step 1 — Contact us", p: "Call {phone} or email {email} with your name, registered mobile number, application reference (if any) and a short description. You can also request a callback from Support & Help." },
      { h: "Step 2 — Grievance Officer", p: "If you are not satisfied within 7 days, write to our Grievance Officer at {email} with “Grievance” in the subject. We acknowledge every complaint within 2 working days and aim to resolve it within 30 days." },
      { h: "Complaints about a loan", p: "Questions about sanction, disbursal, interest, EMIs or recovery are handled by the lender. We will help you reach the lender’s grievance officer, whose details are in your loan documents." },
      { h: "If it’s still unresolved", p: "If a lender does not resolve your complaint within 30 days, or you are not satisfied with the reply, you can complain to the RBI under the Reserve Bank – Integrated Ombudsman Scheme at cms.rbi.org.in." },
    ],
    links: [["Support & Help", "/support"], ["Terms & Conditions", "/terms"]],
  },
};
