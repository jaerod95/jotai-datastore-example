import { useState } from "react";
import "./App.css";
import { Provider } from "./components/ui/provider";
import {
  Button,
  Container,
  Flex,
  Input,
  Table,
  Heading,
  Text,
  Card,
  VStack,
  HStack,
  Badge,
  Spinner,
} from "@chakra-ui/react";
import driverDataStore from "./datastore/driverDataStore";
import { useAtomValue } from "jotai";
import SuspendingErrorBoundary from "./SuspendingErrorBoundary";
import MockWebsocketUpdated from "./MockWebsocketUpdated";

function App() {
  "use client";

  const [drivers, setDrivers] = useState([{ id: 1 }]);

  const loadNextDriver = async () => {
    setDrivers([...drivers, { id: drivers.length + 1 }]);
  };

  return (
    <Provider>
      <Container maxW="container.xl" p="6" minH="100vh" bg="gray.50">
        <VStack gap="8" align="stretch">
          {/* Header */}
          <Card.Root p="6" bg="white" shadow="sm">
            <VStack gap="4" align="start">
              <Heading size="lg" color="gray.800">
                Driver Data Management
              </Heading>
              <Text color="gray.600">
                Monitor and manage driver data in real-time
              </Text>
              <HStack gap="4">
                <Button colorPalette="blue" onClick={loadNextDriver} size="sm">
                  Load Next Driver
                </Button>
                <Badge colorPalette="green" variant="subtle">
                  {drivers.length} drivers loaded
                </Badge>
              </HStack>
            </VStack>
          </Card.Root>

          {/* Main Content */}
          <Flex direction={{ base: "column", lg: "row" }} gap="6" align="start">
            {/* Primary Driver Table */}
            <Card.Root flex="1" p="6" bg="white" shadow="sm">
              <VStack gap="4" align="stretch">
                <Heading size="md" color="gray.700">
                  Active Drivers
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

            {/* Search and Results Table */}
            <AnotherTable />
          </Flex>
        </VStack>
      </Container>
      <MockWebsocketUpdated />
    </Provider>
  );
}

export default App;

function DriverTableRowError() {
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

function DriverTableRowLoading() {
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

function DriverTableRow({ driverId }: { driverId: number }) {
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

function AnotherTable() {
  const [number, setNumber] = useState<number>(10);
  const [searchResults, setSearchResults] = useState<{ id: number }[]>([]);

  return (
    <Card.Root flex="1" p="6" bg="white" shadow="sm">
      <VStack gap="4" align="stretch">
        <Heading size="md" color="gray.700">
          Search Drivers
        </Heading>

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
