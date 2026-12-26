import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

interface ResumeLinkProps {
  mobile?: boolean;
}

export function ResumeLink({ mobile = false }: ResumeLinkProps) {
  if (mobile)
    return (
      <Button asChild variant="outline" size="sm" className="mr-2 min-h-11 text-primary-text">
        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Résumé (opens in a new window)"
        >
          Résumé
        </a>
      </Button>
    );
  return (
    <Button
      asChild
      variant="outline"
      size="sm"
      className="group min-h-11 uppercase tracking-widest text-primary-text"
    >
      <a
        href={site.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Résumé (opens in a new window)"
      >
        Résumé
        <ExternalLink
          aria-hidden="true"
          className="-ml-2 !h-3.5 !w-0 opacity-0 transition-all duration-200 group-hover:ml-0 group-hover:!w-3.5 group-hover:opacity-100 group-focus-visible:ml-0 group-focus-visible:!w-3.5 group-focus-visible:opacity-100"
        />
      </a>
    </Button>
  );
}
