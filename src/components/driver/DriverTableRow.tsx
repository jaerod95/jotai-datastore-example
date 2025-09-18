import { useAtomValue } from "jotai";
import { Table, Text, Badge, HStack, Spinner } from "@chakra-ui/react";
import driverDataStore from "../../datastore/driverDataStore";
import type { DriverTableRowProps } from "../types";

export function DriverTableRow({ driverId }: DriverTableRowProps) {
  const driver = useAtomValue(driverDataStore(driverId));

  return (
    <>
      <Table.Cell>
        <Badge colorPalette="blue" variant="subtle" size="sm">
          #{driver.id}
        </Badge>
      </Table.Cell>
      <Table.Cell>
        <Text fontWeight="medium" color="gray.800">
          {driver.label}
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text fontWeight="semibold" color="green.600">
          {driver.value}
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text fontSize="sm" color="gray.600">
          {driver.timestamp.toLocaleTimeString()}
        </Text>
      </Table.Cell>
    </>
  );
}

export function DriverTableRowLoading() {
  return (
    <>
      <Table.Cell>
        <HStack gap="2">
          <Spinner size="xs" />
          <Text color="gray.500" fontSize="sm">
            Loading...
          </Text>
        </HStack>
      </Table.Cell>
      <Table.Cell>
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
    </>
  );
}

export function DriverTableRowError() {
  return (
    <>
      <Table.Cell>
        <HStack gap="2">
          <Text color="red.500" fontSize="sm">
            Error
          </Text>
          <Badge colorPalette="red" variant="subtle" size="sm">
            Failed to load
          </Badge>
        </HStack>
      </Table.Cell>
      <Table.Cell>
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
      <Table.Cell textAlign="end">
        <Text color="gray.400" fontSize="sm">
          -
        </Text>
      </Table.Cell>
    </>
  );
}
