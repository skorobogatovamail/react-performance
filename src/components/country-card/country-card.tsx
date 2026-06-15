import type { Country, YearData } from '../../types';
import { DataTable } from '../data-table/data-table';
import {
  getPopulationForYear,
  getCo2ForYear,
  // createYearDataMap,
} from '../../utils/data-transformers';
import { formatNumber } from '../../utils/format-utils';

import styles from './country-card.module.css';
import { memo } from 'react';

type CountryCardProps = {
  country: Country;
  selectedYear: number;
  selectedColumns: string[];
  yearDataMap: Record<string, Map<number, YearData>>;
};

export const CountryCardComponent = ({
  country,
  selectedYear,
  selectedColumns,
  yearDataMap,
}: CountryCardProps) => {
  const population = getPopulationForYear(yearDataMap[country.id], selectedYear);
  const co2 = getCo2ForYear(yearDataMap[country.id], selectedYear);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{country.id}</h3>
        {country.iso_code && <span className={styles.isoCode}>{country.iso_code}</span>}
      </div>

      <div className={styles.stats}>
        <div>
          Population ({selectedYear}): {formatNumber(population)}
        </div>
        <div>
          CO₂ Emissions ({selectedYear}): {formatNumber(co2)} tonnes
        </div>
      </div>

      <DataTable data={country.data} year={selectedYear} columns={selectedColumns} />
    </div>
  );
};

export const CountryCard = memo(CountryCardComponent);
