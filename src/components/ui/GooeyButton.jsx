import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import styles from './GooeyButton.module.css';

/**
 * Clean, high-contrast button component (keeps legacy GooeyButton export & props API
 * across all subpages while removing distracting SVG metaball distortion).
 */
const GooeyButton = ({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  target,
  rel,
  title,
  type = 'button',
}) => {
  const variantClass =
    variant === 'primary'
      ? styles.primary
      : variant === 'ghost'
        ? styles.ghost
        : styles.outline;

  const combinedClass = `${styles.button} ${variantClass} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      <ArrowRight className={styles.arrow} size={17} strokeWidth={2.2} aria-hidden="true" />
    </>
  );

  if (href) {
    const isExternal =
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:');

    const isHashOnSamePage = href.startsWith('#');

    if (isExternal || target === '_blank' || isHashOnSamePage) {
      return (
        <a
          href={href}
          className={combinedClass}
          onClick={onClick}
          target={target}
          rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
          title={title}
        >
          {content}
        </a>
      );
    }

    return (
      <Link to={href} className={combinedClass} onClick={onClick} title={title}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={combinedClass} onClick={onClick} title={title}>
      {content}
    </button>
  );
};

export default GooeyButton;
