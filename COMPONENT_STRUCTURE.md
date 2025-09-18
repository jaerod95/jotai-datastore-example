# Component Structure Documentation

This document outlines the organized component structure of the datastore-example application.

## Directory Structure

```
src/
├── components/
│   ├── driver/                    # Driver-related components
│   │   ├── DriverTable.tsx       # Main driver table component
│   │   ├── DriverTableRow.tsx    # Table row components (loading, error, data)
│   │   ├── DriverSearch.tsx      # Driver search functionality
│   │   └── index.ts              # Barrel exports
│   ├── layout/                   # Layout components
│   │   ├── AppHeader.tsx         # Application header
│   │   └── index.ts              # Barrel exports
│   ├── ui/                       # UI utility components
│   │   ├── color-mode.tsx
│   │   ├── provider.tsx
│   │   ├── toaster.tsx
│   │   └── tooltip.tsx
│   └── types.ts                  # Shared TypeScript interfaces
├── datastore/                    # Data management
│   ├── datastore.ts
│   ├── driverDataStore.ts
│   └── symbols.ts
├── App.tsx                       # Main application component
└── ...
```

## Component Hierarchy

```
App.tsx
├── AppHeader (layout)
│   ├── Title & Description
│   ├── Load Next Driver Button
│   └── Driver Count Badge
├── DriverTable (driver)
│   ├── Table Header
│   └── Table Body
│       └── DriverTableRow (driver)
│           ├── DriverTableRowLoading
│           ├── DriverTableRowError
│           └── DriverTableRow (data)
└── DriverSearch (driver)
    ├── Search Controls
    ├── Results Counter
    └── Results Table
        └── DriverTableRow (driver)
            ├── DriverTableRowLoading
            ├── DriverTableRowError
            └── DriverTableRow (data)
```

## Component Overview

### Driver Components (`/components/driver/`)

#### `DriverTable.tsx`

- **Purpose**: Renders a complete driver table with header and data rows
- **Props**: `DriverTableProps`
  - `drivers`: Array of driver items to display
  - `title`: Table title/heading
- **Features**:
  - Responsive table layout
  - Error boundary integration
  - Loading states

#### `DriverTableRow.tsx`

- **Purpose**: Individual table row components for different states
- **Exports**:
  - `DriverTableRow`: Main data row component
  - `DriverTableRowLoading`: Loading state row
  - `DriverTableRowError`: Error state row
- **Props**: `DriverTableRowProps`
  - `driverId`: ID of the driver to display

#### `DriverSearch.tsx`

- **Purpose**: Search interface for finding drivers by ID
- **Features**:
  - Input validation
  - Results counter
  - Empty state handling
  - Real-time search results

### Layout Components (`/components/layout/`)

#### `AppHeader.tsx`

- **Purpose**: Application header with title, description, and actions
- **Props**: `AppHeaderProps`
  - `driversCount`: Number of loaded drivers
  - `onLoadNextDriver`: Callback for loading next driver
- **Features**:
  - Dynamic driver count display
  - Action buttons
  - Responsive design

### Shared Types (`/components/types.ts`)

Centralized TypeScript interfaces used across components:

- `Driver`: Core driver data structure
- `DriverItem`: Simplified driver item for lists
- `AppHeaderProps`: Header component props
- `DriverTableProps`: Table component props
- `DriverTableRowProps`: Row component props

## Benefits of This Structure

### 1. **Separation of Concerns**

- Each component has a single responsibility
- Business logic is separated from presentation
- Data management is isolated in the datastore layer

### 2. **Reusability**

- Components can be easily reused across the application
- Props interfaces make components flexible
- Barrel exports simplify imports

### 3. **Maintainability**

- Easy to locate and modify specific functionality
- Clear component boundaries
- Centralized type definitions

### 4. **Scalability**

- Easy to add new driver-related components
- Layout components can be extended
- Type system ensures consistency

### 5. **Testing**

- Components can be tested in isolation
- Clear interfaces make mocking easier
- Smaller components are easier to test

## Usage Examples

### Importing Components

```typescript
// Import specific components
import { DriverTable } from "./components/driver";
import { AppHeader } from "./components/layout";

// Import multiple components
import { DriverTable, DriverSearch } from "./components/driver";
```

### Using Components

```typescript
// In App.tsx
<AppHeader
  driversCount={drivers.length}
  onLoadNextDriver={loadNextDriver}
/>

<DriverTable
  drivers={drivers}
  title="Active Drivers"
/>
```

## Best Practices

1. **Keep components focused**: Each component should have a single responsibility
2. **Use TypeScript interfaces**: Define clear prop interfaces for all components
3. **Leverage barrel exports**: Use index.ts files for clean imports
4. **Consistent naming**: Use descriptive, consistent component names
5. **Document props**: Include JSDoc comments for complex props
6. **Error boundaries**: Wrap components that might fail with error boundaries
7. **Loading states**: Always provide loading and error states for async operations

## Future Enhancements

- Add unit tests for each component
- Implement Storybook for component documentation
- Add accessibility features
- Create a design system with shared styling
- Add component-level state management if needed
