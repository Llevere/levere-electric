import Link from "next/link";
import { JOBBER } from "@/lib/site";

type Props = {
  href?: string;
  label?: string;
  /** "sm" is the compact size used in the navbar. */
  size?: "sm" | "md";
  /** Stretch to the container on phones (the default) or always hug the text. */
  fullWidthOnMobile?: boolean;
};

export default function BookNowButton({
  href = JOBBER.general,
  label = "Request a quote",
  size = "md",
  fullWidthOnMobile = true,
}: Props) {
  const external = href.startsWith("http");
  return (
    <Link
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn btn-primary ${size === "sm" ? "btn-sm" : ""} ${
        fullWidthOnMobile ? "w-full md:w-fit" : ""
      }`}
    >
      {label}
    </Link>
  );
}
