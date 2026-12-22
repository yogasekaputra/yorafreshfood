import { Instagram, Facebook } from "lucide-react";
import links from "./data/socialLinks.json";
import stores from "./marketplaces.json";

const icons = {
  Instagram: <Instagram size={21} />,
  TikTok: (
    <path
      fill="currentColor"
      stroke="none"
      d="M13 2h3.5a5.5 5.5 0 0 0 5 5.2v3.6a9 9 0 0 1-5-1.6v6.4a6.7 6.7 0 1 1-7.6-6.7v3.7a3.1 3.1 0 1 0 4.1 3Z"
    />
  ),
  WhatsApp: (
    <>
      <path d="M3 21l1.4-4.5a9.2 9.2 0 1 1 3.3 3.3Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8.3 6.9c-.5 0-1.6 1.1-1.6 2.5 0 2.9 4.4 7.5 8 7.5 1.6 0 2.8-1 2.8-2.4 0-.4-2.6-1.6-3-1.6-.5 0-1.1 1.4-1.5 1.3-1.2-.3-3-2-3.6-3.2-.2-.5 1.1-1.1 1-1.6L9.3 7c-.1-.2-.7-.1-1-.1Z"
      />
    </>
  ),
  Shopee: (
    <>
      <path d="M3.5 7.5h17l-.8 12a2 2 0 0 1-2 1.8H6.3a2 2 0 0 1-2-1.8Z M8 7V6a4 4 0 0 1 8 0v1" />
      <path d="M14.5 11.2c-3.8-2.1-7 1.5-2.6 2.9 5.3 1.7 1.8 5.7-2.6 3.2" />
    </>
  ),
  Tokopedia: (
    <>
      <path d="M3 6.5Q8 6 12 9q4-3 9-2.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5ZM7.5 7a4.5 4.5 0 0 1 9 0" />
      <circle cx="8.2" cy="13" r="3.2" />
      <circle cx="15.8" cy="13" r="3.2" />
      <path d="M8 13h.3m7.4 0h.3m-5.3 4 1.3 1.5 1.3-1.5" />
    </>
  ),
  Facebook: <Facebook size={20} fill="currentColor" strokeWidth={1} />,
};
export function FooterSocials() {
  return (
    <ul className="footer-socials" aria-label="Media sosial dan marketplace">
      {Object.entries(icons).map(([name, icon]) => {
        const url = name === "Shopee" ? stores.Shopee : links[name];
        const mark =
          name === "Instagram" || name === "Facebook" ? (
            icon
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {icon}
            </svg>
          );
        return (
          <li key={name}>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                title={name}
                aria-label={name}
              >
                {mark}
              </a>
            ) : (
              <span role="img" aria-label={name} title={name}>
                {mark}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
