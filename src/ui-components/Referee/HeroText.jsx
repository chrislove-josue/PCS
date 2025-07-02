import React from 'react';

const HeroText = ({
  className = '',
  descriptionClass = '',
  subtitleClass = '',
  titleClass = '',
  description,
  title,
  subtitle,
  content,
  topic,
}) => {
  return (
    <div className={`flex flex-col items-start w-full max-w-xl ${className}`}>
      <button className={descriptionClass}>{description}</button>
      <div className={titleClass}>{title}</div>
      <div className={subtitleClass}>{subtitle}</div>
      <div className={titleClass}>{content}</div>
      <div className={subtitleClass}>{topic}</div>
    </div>
  );
};

export default HeroText;
