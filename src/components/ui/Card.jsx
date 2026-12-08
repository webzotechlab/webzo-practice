import { useState } from 'react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

export function Card({
  children,
  className = '',
  enableTilt = false,
  as: Component = 'div',
  ...props
}) {
  const { canTilt } = useDeviceCapabilities();
  const [tiltStyle, setTiltStyle] = useState({});

  const activeTilt = enableTilt && canTilt;

  const handleMouseMove = (e) => {
    if (!activeTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateX = (-y * 5).toFixed(2);
    const rotateY = (x * 5).toFixed(2);
    setTiltStyle({
      transform: `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`,
    });
  };

  const handleMouseLeave = () => {
    if (!activeTilt) return;
    setTiltStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    });
  };

  return (
    <Component
      onMouseMove={activeTilt ? handleMouseMove : undefined}
      onMouseLeave={activeTilt ? handleMouseLeave : undefined}
      style={activeTilt ? tiltStyle : undefined}
      className={`rounded-2xl border border-border-subtle bg-bg-card transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
