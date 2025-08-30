"use client";
import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import clsx from 'classnames';

export default function Card({
  title,
  subtitle,
  children,
  className,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.section
      className={clsx(
        'card-transition rounded-xl bg-white/80 dark:bg-white/5 backdrop-blur shadow-card border border-gray-100/80 dark:border-white/10 hover:shadow-glow',
        className,
      )}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {(title || subtitle) && (
        <header className="px-5 pt-4">
          {title && <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{subtitle}</p>}
        </header>
      )}
      <div className={clsx('p-5', title || subtitle ? 'pt-3' : '')}>{children}</div>
    </motion.section>
  );
}
