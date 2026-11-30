import { money, rangeLabel, type PriceGroup } from '@/app/lib/price-guide';

/** Server-rendered price table (crawlable). One row per service group, or per service when `detailed`. */
export function PriceGuideTable({
  groups,
  detailed = false,
}: {
  groups: PriceGroup[];
  detailed?: boolean;
}) {
  if (!groups.length) return null;
  return (
    <div className="table-responsive">
      <table className="qt-price-table">
        <thead>
          <tr>
            <th scope="col">{detailed ? 'Service' : 'Service type'}</th>
            <th scope="col">Price</th>
            <th scope="col" className={detailed ? undefined : 'qt-col-opt'}>
              {detailed ? 'Time' : 'Options'}
            </th>
          </tr>
        </thead>
        <tbody>
          {detailed
            ? groups.flatMap((g) =>
                g.services.map((s) => (
                  <tr key={s.id}>
                    <td>
                      <a href={`/services/${s.slug}/`}>{s.name}</a>
                    </td>
                    <td>{s.price || money(s.amount) || 'Ask Jae'}</td>
                    <td>{s.duration || '—'}</td>
                  </tr>
                )),
              )
            : groups.map((g) => (
                <tr key={g.key}>
                  <td>
                    <a href={g.href}>{g.label}</a>
                  </td>
                  <td>{rangeLabel(g)}</td>
                  <td className="qt-col-opt">
                    {g.services.length}{' '}
                    {g.services.length === 1 ? 'option' : 'options'}
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
