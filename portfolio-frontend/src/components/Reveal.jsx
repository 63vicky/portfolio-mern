import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_EASE = [0.22, 1, 0.36, 1];

export const Reveal = ({
  children,
  delay = 0,
  duration = 0.5,
  y = 20,
  className = '',
  as = 'div',
}) => {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: DEFAULT_EASE }}
      className={className}
    >
      {children}
    </Component>
  );
};

export const StaggerGroup = ({
  children,
  stagger = 0.08,
  delayChildren = 0.04,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerItem = ({ children, y = 18, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: DEFAULT_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
