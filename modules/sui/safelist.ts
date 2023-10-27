export function generateGridSafelist(columns = 12) {
  const breakpoints = ['', 'sm:', 'md:', 'lg:', 'xl:', '2xl:'];

  const safelist = [];

  for (const breakpoint of breakpoints) {
    for (let i = 1; i <= columns; i++) {
      safelist.push(`${breakpoint}grid-cols-${i}`);
      safelist.push(`${breakpoint}grid-rows-${i}`);

      safelist.push(`${breakpoint}col-span-${i}`);
      safelist.push(`${breakpoint}col-start-${i}`);
      safelist.push(`${breakpoint}col-end-${i}`);

      safelist.push(`${breakpoint}row-span-${i}`);
      safelist.push(`${breakpoint}row-start-${i}`);
      safelist.push(`${breakpoint}row-end-${i}`);
    }
  }

  safelist.push('grid-flow-row', 'grid-flow-col', 'grid-flow-row-dense', 'grid-flow-col-dense');

  return safelist;
}