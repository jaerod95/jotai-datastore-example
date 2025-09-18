import { Table, Card, VStack, Heading } from "@chakra-ui/react";
import SuspendingErrorBoundary from "../SuspendingErrorBoundary";
import {
  DriverTableRow,
  DriverTableRowLoading,
  DriverTableRowError,
} from "./DriverTableRow";
import type { DriverTableProps } from "../types";

export function DriverTable({ drivers, title }: DriverTableProps) {
  return (
    <Card.Root flex="1" p="6" bg="white" shadow="sm">
      <VStack gap="4" align="stretch">
        <Heading size="md" color="gray.700">
          {title}
        </Heading>
        <Table.Root size="sm" variant="outline">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader width="80px">ID</Table.ColumnHeader>
              <Table.ColumnHeader>Name</Table.ColumnHeader>
              <Table.ColumnHeader width="120px" textAlign="end">
                Value
              </Table.ColumnHeader>
              <Table.ColumnHeader width="140px" textAlign="end">
                Last Updated
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {drivers.map((item) => (
              <Table.Row key={item.id}>
                <SuspendingErrorBoundary
                  loadingFallback={<DriverTableRowLoading />}
                  errorFallback={<DriverTableRowError />}
                >
                  <DriverTableRow driverId={item.id} />
                </SuspendingErrorBoundary>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </VStack>
    </Card.Root>
  );
}
