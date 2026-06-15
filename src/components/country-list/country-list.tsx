import type { Country, YearData } from '../../types';
import { CountryCard } from '../country-card/country-card';
import { getPopulationForYear, createYearDataMap } from '../../utils/data-transformers';
import { List } from 'react-window';
import { AutoSizer } from 'react-virtualized-auto-sizer';

import styles from './country-list.module.css';
import { memo, useMemo, type CSSProperties } from 'react';

type CountryListProps = {
  countries: Country[];
  searchQuery: string;
  selectedColumns: string[];
  selectedYear: number;
  sortField: 'name' | 'population';
  sortOrder: 'asc' | 'desc';
};

export const CountryListComponent = ({
  countries,
  searchQuery,
  selectedColumns,
  selectedYear,
  sortField,
  sortOrder,
}: CountryListProps) => {
  const countriesYearDataMap = useMemo(() => {
    const countriesData: Record<string, Map<number, YearData>> = {};
    countries.forEach((c) => {
      countriesData[c.id] = createYearDataMap(c.data);
    });
    return countriesData;
  }, [countries]);

  const filteredCountries = useMemo(() => {
    const filtered = countries.filter((c) => {
      const matchesSearch = c.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });

    return filtered;
  }, [searchQuery, countries]);

  const sortedCountries = useMemo(() => {
    return [...filteredCountries].sort((a, b) => {
      if (sortField === 'name') {
        return sortOrder === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
      } else {
        const popA = getPopulationForYear(countriesYearDataMap[a.id], selectedYear) || 0;
        const popB = getPopulationForYear(countriesYearDataMap[b.id], selectedYear) || 0;
        return sortOrder === 'asc' ? popA - popB : popB - popA;
      }
    });
  }, [filteredCountries, sortField, sortOrder, selectedYear, countriesYearDataMap]);

  return (
    <div className={styles.countryList}>
      <CountryListVirtualized
        sortedCountries={sortedCountries}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
        countriesYearDataMap={countriesYearDataMap}
      />
    </div>
  );
};

export const CountryList = memo(CountryListComponent);

type RowProps = {
  sortedCountries: Country[];
  selectedYear: number;
  selectedColumns: string[];
  countriesYearDataMap: Record<string, Map<number, YearData>>;
};

const Row = ({
  index,
  style,
  sortedCountries,
  selectedYear,
  selectedColumns,
  countriesYearDataMap,
}: {
  index: number;
  style: CSSProperties;
} & RowProps) => {
  const country = sortedCountries[index];
  return (
    <div style={style}>
      <CountryCard
        country={country}
        selectedYear={selectedYear}
        selectedColumns={selectedColumns}
        yearDataMap={countriesYearDataMap}
      />
    </div>
  );
};

const CountryListVirtualized = ({
  sortedCountries,
  selectedYear,
  selectedColumns,
  countriesYearDataMap,
}: RowProps) => {
  return (
    <AutoSizer
      renderProp={({ height, width }) => (
        <List<RowProps>
          style={{ height: height ?? 0, width: width ?? 0 }}
          rowCount={sortedCountries.length}
          rowHeight={300}
          rowComponent={Row}
          rowProps={{ sortedCountries, selectedYear, selectedColumns, countriesYearDataMap }}
        />
      )}
    />
  );
};
