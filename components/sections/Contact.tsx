import { FaGithub } from "react-icons/fa";
import { PixelEnvelope, PixelLinkedin } from "@/components/ui/PixelIcons";
import PixelPeek from "@/components/ui/PixelPeek";
import { SnowDrift } from "@/components/ui/PixelSnow";
import SectionTitle from "@/components/ui/SectionTitle";
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, WINTER } from "@/lib/siteConfig";

const socialLinks = [
  {
    icon: <FaGithub />,
    href: GITHUB_URL,
    label: "GitHub",
    className: "github",
  },
  {
    icon: <PixelLinkedin />,
    href: LINKEDIN_URL,
    label: "LinkedIn",
    className: "linkedin",
  },
  {
    icon: <PixelEnvelope />,
    href: `mailto:${CONTACT_EMAIL}`,
    label: "Email",
    className: "email",
  },
];

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <SectionTitle index="04" label="Contact" lead="Get in" highlight="Touch" onColor />
        <p className="contact-subtitle">
          Have a project in mind or want to collaborate? Feel free to reach out!
        </p>

        <div className="contact-info">
          <div className="info-item">
            <PixelEnvelope aria-hidden="true" />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </div>
        </div>

        <div className="social-links">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`social-icon ${social.className}`}
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>

        {/* Sits on the divider line, below the social links. */}
        <PixelPeek />
      </div>
      {/* Divider the portrait sits on. */}
      <div className="footer-line" aria-hidden="true">
        {WINTER && <SnowDrift />}
      </div>
    </div>
  );
};

export default Contact;
