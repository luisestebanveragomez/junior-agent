import { useState } from 'react';
import './AsyncButton.css';

export type AsyncButtonProps = {
  onClick: () => Promise<void> | void;
  label: string;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
};

export default function AsyncButton({
  onClick,
  label,
  className = '',
  type = 'button',
}: AsyncButtonProps) {
  const [isBusy, setIsBusy] = useState(false);

  const handleClick = async () => {
    if (isBusy) {
      return;
    }

    setIsBusy(true);
    try {
      await onClick();
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <button
      type={type}
      className={`async-button ${className}`}
      disabled={isBusy}
      onClick={handleClick}
    >
      {isBusy ? 'Procesando…' : label}
    </button>
  );
}
