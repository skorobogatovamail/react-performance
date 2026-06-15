# Performance Optimization Report

## Baseline Measurements

### Interaction A: Sort countries

- **Commit duration**: 3 s
- **Render duration**: 738 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/baseline/Interaction%20A:%20Sort%20countries.png)

### Interaction B: Search countries

- **Commit duration**: 1.8 s
- **Render duration**: 425 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/baseline/Interaction%20B:%20Search%20countries.png)

### Interaction C: Change year

- **Commit duration**: 3.2 s
- **Render duration**: 717 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/baseline/Interaction%20C:%20Change%20Year.png)

### Interaction D: Toggle column

- **Commit duration**: 2 s
- **Render duration**: 712 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/baseline/Interaction%20D:%20Toggle%20column.png)

## Optimized Measurements

### Interaction A: Sort countries

- **Commit duration**: 1.1 s
- **Render duration**: 28 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/optimized/Interaction%20A:%20Sort%20countries.png)

### Interaction B: Search countries

- **Commit duration**: 1.5 s
- **Render duration**: 32.8 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/optimized/Interaction%20B:%20Search%20countries.png)

### Interaction C: Change year

- **Commit duration**: 2.6 s
- **Render duration**: 59 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/optimized/Interaction%20C:%20Change%20Year.png)

### Interaction D: Toggle column

- **Commit duration**: 1.5 s
- **Render duration**: 17.5 ms
- **Screenshot**: ![screenshot](./performance-starter/screenshots/optimized/Interaction%20D:%20Toggle%20column.png)

## Summary of Improvements

| Interaction      | Baseline (ms) | Optimized (ms) | Improvement |
| ---------------- | ------------- | -------------- | ----------- |
| Sort countries   | 738           | 28             | 96.2%       |
| Search countries | 425           | 32.8           | 92.3%       |
| Change year      | 717           | 59             | 91.8%       |
| Toggle column    | 712           | 17.5           | 97.5%       |
| **Average**      | **648**       | **34.3**       | **94.7%**   |
