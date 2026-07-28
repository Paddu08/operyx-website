"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";
import { Check, Copy, ExternalLink } from "lucide-react";

export function AddressActions() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(siteConfig.address.full);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <Button asChild variant="secondary" size="sm">
        <a href={siteConfig.address.mapsDirections} target="_blank" rel="noopener noreferrer">
          <ExternalLink className="h-3.5 w-3.5" />
          Get Directions
        </a>
      </Button>
      <Button variant="outline" size="sm" onClick={copy} type="button">
        {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? "Copied" : "Copy Address"}
      </Button>
    </div>
  );
}
