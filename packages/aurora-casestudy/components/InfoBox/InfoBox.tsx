import type { ReactNode } from 'react';
import { cx } from '../../helpers/cx';

export interface InfoBoxProps {
  /**
   * Names the box: it gets the classes `<name>` and `<name>-info`, its
   * heading `<name>Title`, and the wrapper of its values `<name>Wrapper`.
   */
  name: string;
  /** The heading, translated. */
  title: string;
  /** The element around the values. */
  as?: 'p' | 'ul' | 'div';
  /** More classes for the box. */
  className?: string;
  children: ReactNode;
}

/**
 * One box of information: a heading over its values, with a border on top.
 * The base of every information box of the add-on.
 */
export default function InfoBox({
  name,
  title,
  as: Wrapper = 'p',
  className,
  children,
}: InfoBoxProps) {
  return (
    <div className={cx('info-box', name, `${name}-info`, className)}>
      <h2 className={`blockTitle ${name}Title`}>{title}</h2>
      <Wrapper className={`${name}Wrapper`}>{children}</Wrapper>
    </div>
  );
}
