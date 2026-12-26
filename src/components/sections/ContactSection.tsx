import { site } from "@/data/site";
import { ContactForm } from "@/components/contact/ContactForm";

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="flex min-h-[calc(100svh-var(--contact-header-offset))] scroll-mt-[var(--header-height,var(--project-header-fallback))] items-center bg-primary py-16 text-primary-foreground"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <h2
          tabIndex={-1}
          className="font-display text-6xl font-extralight tracking-tight md:text-8xl"
        >
          {site.contact.title}
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="space-y-8 md:col-span-4">
            <div>
              <div className="small-label">Email</div>
              <a
                href={`mailto:${site.contact.email}`}
                className="mt-2 block text-2xl font-light hover:underline"
              >
                {site.contact.email}
              </a>
            </div>
            <div>
              <div className="small-label">Phone</div>
              <a
                href={site.contact.phoneHref}
                className="mt-2 block text-2xl font-light hover:underline"
              >
                {site.contact.phone}
              </a>
            </div>
          </div>
          <div className="md:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </footer>
  );
}
