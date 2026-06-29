import React from 'react';

/**
 * GlassPanel renders a translucent container utilizing backdrop filters.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} [props.className] - Additional class names
 * @param {'purple'|'teal'|'none'} [props.glowColor='none'] - Optional subtle neon border glow
 * @param {boolean} [props.interactive=false] - If true, adds hover float and shadow transitions
 */
export default function GlassPanel({ children, className = '', glowColor = 'none', interactive = false }) {
  let glowClass = 'glass-panel';
  if (glowColor === 'purple') {
    glowClass = 'glass-panel-glow-purple';
  } else if (glowColor === 'teal') {
    glowClass = 'glass-panel-glow-teal';
  }

  const interactiveClass = interactive ? 'glass-panel-interactive' : '';

  return (
    <div className={`${glowClass} ${interactiveClass} rounded-2xl p-6 md:p-8 ${className}`}>
      {children}
    </div>
  );
}
