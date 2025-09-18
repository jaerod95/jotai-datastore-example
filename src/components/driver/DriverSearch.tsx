import { useState } from "react";
import {
  Card,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  Badge,
  Table,
} from "@chakra-ui/react";
import SuspendingErrorBoundary from "../SuspendingErrorBoundary";
import {
  DriverTableRow,
  DriverTableRowLoading,
  DriverTableRowError,
} from "./DriverTableRow";

export function DriverSearch() {
  const [number, setNumber] = useState<number>(10);
  const [searchResults, setSearchResults] = useState<{ id: number }[]>([]);

  return (
    <Card.Root flex="1" p="6" bg="white" shadow="sm">
      <VStack gap="4" align="stretch">
        <Text fontSize="lg" fontWeight="semibold" color="gray.700">
          Search Drivers
        </Text>

        {/* Search Controls */}
        <Card.Root p="4" bg="gray.50" variant="outline">
          <VStack gap="3" align="stretch">
            <Text fontSize="sm" fontWeight="medium" color="gray.600">
              Search by Driver ID
            </Text>
            <HStack gap="3">
              <Input
                type="number"
                placeholder="Enter driver ID"
                value={number}
                onChange={(e) => setNumber(Number(e.target.value))}
                width="200px"
              />
              <Button
                colorPalette="blue"
                onClick={() =>
                  setSearchResults([...searchResults, { id: number }])
                }
                size="sm"
              >
                Add Driver
              </Button>
            </HStack>
            {searchResults.length > 0 && (
              <HStack gap="2">
                <Text fontSize="sm" color="gray.600">
                  Results:
                </Text>
                <Badge colorPalette="blue" variant="subtle">
                  {searchResults.length} drivers
                </Badge>
              </HStack>
            )}
          </VStack>
        </Card.Root>

        {/* Results Table */}
        {searchResults.length > 0 ? (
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
              {searchResults.map((item, index) => (
                <Table.Row key={`${item.id}-${index}`}>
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
        ) : (
          <Card.Root p="8" bg="gray.50" variant="outline">
            <VStack gap="2">
              <Text color="gray.500" fontSize="sm">
                No search results yet
              </Text>
              <Text color="gray.400" fontSize="xs">
                Enter a driver ID and click "Add Driver" to get started
              </Text>
            </VStack>
          </Card.Root>
        )}
      </VStack>
    </Card.Root>
  );
}
