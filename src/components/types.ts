// Common types used across components

export interface Driver {
  id: number;
  label: string;
  value: string;
  timestamp: Date;
}

export interface DriverItem {
  id: number;
}

export interface AppHeaderProps {
  driversCount: number;
  onLoadNextDriver: () => void;
}

export interface DriverTableProps {
  drivers: DriverItem[];
  title: string;
}

export interface DriverTableRowProps {
  driverId: number;
}
