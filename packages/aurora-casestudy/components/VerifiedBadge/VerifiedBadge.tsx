import { useTranslation } from 'react-i18next';
import { cx } from '../../helpers/cx';

export interface VerifiedBadgeProps {
  className?: string;
}

/** The badge of a verified provider: a seal with a check mark. */
export default function VerifiedBadge({ className }: VerifiedBadgeProps) {
  const { t } = useTranslation();
  const label = t('casestudy.verified');

  return (
    <svg
      className={cx('verified-badge', className)}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      role="img"
      aria-label={label}
    >
      <title>{label}</title>
      <path
        d="M12 2.5l2.4 1.8 3-.1.9 2.9 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.9-3-.1L12 21.5l-2.4-1.8-3 .1-.9-2.9-2.4-1.8.9-2.9-.9-2.9 2.4-1.8.9-2.9 3 .1z"
        fill="var(--verified-badge-fill, transparent)"
        stroke="var(--verified-badge-stroke, #07461c)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12.2l2.3 2.3 4.7-4.8"
        fill="none"
        stroke="var(--verified-badge-stroke, #07461c)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
