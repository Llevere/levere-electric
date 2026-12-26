import type { Icon } from "@phosphor-icons/react";

export type ServiceCardType = {
  title: string;
  description: string;
  /** Internal page describing the service (passes link equity, crawlable). */
  learnHref: string;
  /** External quote request (Jobber). */
  href: string;
  Icon: Icon;
};
