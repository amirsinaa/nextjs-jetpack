import { Fragment } from 'react';

export function BreakablePath({ children }: { children: string }) {
  return children.split(/(?<=[^:/]\/)/).map((segment) => (
    <Fragment key={segment}>
      {segment}
      <wbr />
    </Fragment>
  ));
}
