import { t } from '../i18n';
import type { ErrorKind } from '../types';

interface Props {
  kind: ErrorKind;
  message?: string;
  onRetry?: () => void;
}

interface Copy {
  icon: string;
  title: string;
  subtitle: string;
}

const COPY = (): Record<ErrorKind, Copy> => ({
  'missing-param': {
    icon: '\u26A0',
    title: t.missingParamTitle,
    subtitle: t.missingParamSubtitle,
  },
  'not-found': {
    icon: '\u2718',
    title: t.notFoundTitle,
    subtitle: t.notFoundSubtitle,
  },
  network: {
    icon: '\u26A0',
    title: t.networkTitle,
    subtitle: t.networkSubtitle,
  },
});

export function ErrorState({ kind, message, onRetry }: Props) {
  const copy = COPY()[kind];
  const showRetry = kind === 'network';

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 px-6 text-center">
      <div
        className="text-4xl leading-none"
        style={{ color: 'var(--text-tertiary)' }}
        aria-hidden="true"
      >
        {copy.icon}
      </div>
      <h2
        className="text-base font-medium"
        style={{ color: 'var(--text-primary)' }}
      >
        {copy.title}
      </h2>
      <p
        className="text-sm"
        style={{ color: 'var(--text-secondary)' }}
      >
        {message ?? copy.subtitle}
      </p>
      {showRetry && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="tap-depth mt-2 rounded-full px-5 py-2 text-sm font-medium text-white"
          style={{ backgroundColor: 'var(--accent-primary)' }}
        >
          {t.retry}
        </button>
      )}
    </div>
  );
}
