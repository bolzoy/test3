import React from 'react';

interface DateSeparatorProps {
  date: string;
}

export const DateSeparator: React.FC<DateSeparatorProps> = ({ date }) => {
  return (
    <div className="date-separator">
      <span className="date-text">{date}</span>
    </div>
  );
};
