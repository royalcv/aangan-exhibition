import { site } from '@/data/site';
import { cn } from '@/lib/utils';

/** The WhatsApp glyph (Simple Icons, CC0). Decorative: the button's label names the action. */
export const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

type WhatsAppButtonProps = {
  size?: 'default' | 'sm';
  /** Round logo-only button, for tight spots like the footer. */
  iconOnly?: boolean;
  label?: string;
  /** Link to open instead of the plain chat, e.g. one with a message already typed in. */
  href?: string;
  /** Extra screen-reader text after the label, e.g. which edition the booking is for. */
  srDetail?: string;
  className?: string;
};

/**
 * Green WhatsApp call-to-action. The look and the animation (a soft pulse around the button and a
 * notification-style wiggle of the logo) live in index.css under .wa-btn and are switched off for
 * visitors who prefer reduced motion.
 */
const WhatsAppButton = ({
  size = 'default',
  iconOnly = false,
  label = 'WhatsApp us',
  href = site.whatsapp,
  srDetail,
  className,
}: WhatsAppButtonProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={iconOnly ? 'Message Aangan on WhatsApp (opens in a new tab)' : undefined}
    className={cn(
      'wa-btn inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold',
      iconOnly ? 'h-11 w-11' : size === 'sm' ? 'h-10 px-4 text-sm' : 'h-11 px-6 text-base',
      className,
    )}
  >
    <WhatsAppIcon className={cn('wa-logo shrink-0', size === 'sm' && !iconOnly ? 'h-5 w-5' : 'h-6 w-6')} />
    {!iconOnly && (
      <>
        {label}
        <span className="sr-only">
          {srDetail ? ` ${srDetail}` : ''} (opens in a new tab)
        </span>
      </>
    )}
  </a>
);

export default WhatsAppButton;
