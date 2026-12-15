import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ReactNode } from "react";
import { Icons } from "@/lib/icons";
import CredlyIcon from "@/components/CredlyIcon";

type IconRenderer = (className?: string) => ReactNode;

const socialIconRenderers: Record<string, IconRenderer> = {
  mail: (className) => <FontAwesomeIcon icon={Icons.Mail} className={className} />,
  github: (className) => <FontAwesomeIcon icon={Icons.Github} className={className} />,
  linkedin: (className) => <FontAwesomeIcon icon={Icons.Linkedin} className={className} />,
  credly: (className) => <CredlyIcon className={className} />,
};

export function renderSocialIcon(
  name: string,
  className?: string,
  fallback?: IconDefinition,
): ReactNode {
  const renderIcon = socialIconRenderers[name];

  if (renderIcon) {
    return renderIcon(className);
  }

  return fallback ? <FontAwesomeIcon icon={fallback} className={className} /> : null;
}
