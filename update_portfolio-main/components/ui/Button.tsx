import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

type BaseProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
};

type ButtonAsButtonProps = BaseProps &
  Omit<HTMLMotionProps<'button'>, 'children'> & {
    as?: 'button';
  };

type ButtonAsAnchorProps = BaseProps &
  Omit<HTMLMotionProps<'a'>, 'children'> & {
    as: 'a';
  };

type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const Button: React.FC<ButtonProps> = (props) => {
  const { className, ...rest } = props;
  
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A101E] focus-visible:ring-pink-400';
  
  const styles = 'bg-gradient-to-r from-pink-500 to-blue-500 text-white shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/40';
  
  const defaultPadding = 'px-6 py-3';
  
  const combinedClasses = `${baseClasses} ${styles} ${className || defaultPadding}`;

  if (props.as === 'a') {
    const { children, icon, as, ...restProps } = rest as ButtonAsAnchorProps;
    return (
      <motion.a
        className={combinedClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        {...restProps}
      >
        {icon}
        {children}
      </motion.a>
    );
  }

  const { children, icon, as, ...restProps } = rest as ButtonAsButtonProps;
  return (
    <motion.button
      className={combinedClasses}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...restProps}
    >
      {icon}
      {children}
    </motion.button>
  );
};

export default Button;