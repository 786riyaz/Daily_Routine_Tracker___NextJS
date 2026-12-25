'use client';
import { fmtDate, fmtTime } from '@/lib/due';

export default function PickerInput({ className = '', style, ...props }) {
  const isDate = props.type === 'date';
  const value = props.value ?? props.defaultValue;
  return (
    <span className={`picker ${className}`} style={style}>
      <span aria-hidden="true">{value ? (isDate ? fmtDate(value) : fmtTime(value)) : isDate ? 'DD MMM YY' : '--:-- --'}</span>
      <span aria-hidden="true">{isDate ? '📅' : '🕒'}</span>
      <input
        aria-label={isDate ? 'Date' : 'Time'}
        {...props}
        onClick={(e) => {
          try {
            e.currentTarget.showPicker?.();
          } catch {}
        }}
      />
    </span>
  );
}
