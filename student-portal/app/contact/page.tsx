// app/contact/page.tsx

import PageHeader from "@/components/PageHeader";

export const metadata = {
  title: "Contact · Student Course Portal",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact"
        description="For questions about this course portal, use the contact details below."
      />
      <div className="mx-auto max-w-xl space-y-5 px-6 py-10 font-body text-sm text-ink-950">
        <p><strong>Malik Soban Rabbani</strong> · FA23-BCS-082</p>
        <p>Email: <a className="ink-link" href="mailto:soban3247@gmail.com">soban3247@gmail.com</a></p>
        <p>Phone: <a className="ink-link" href="tel:+923207155956">0320 7155956</a></p>
        <p>LinkedIn: <a className="ink-link" href="https://www.linkedin.com/in/soban3247" target="_blank" rel="noreferrer">soban3247</a></p>
      </div>
    </>
  );
}
