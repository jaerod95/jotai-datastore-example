import { useState } from "react";
import "./App.css";
import { Provider } from "./components/ui/provider";
import {
  Button,
  Container,
  Field,
  Fieldset,
  Flex,
  Input,
  NumberInput,
  Table,
} from "@chakra-ui/react";
import driverDataStore from "./datastore/driverDataStore";
import { useAtomValue } from "jotai";
import SuspendingErrorBoundary from "./SuspendingErrorBoundary";
import MockWebsocketUpdated from "./MockWebsocketUpdated";
import type { Driver } from "./types";

function App() {
  "use client";

  const [drivers, setDrivers] = useState([{ id: 1 }]);
  const [otherDrivers, setOtherDrivers] = useState([{ id: 1 }]);

  const loadNextDriver = async () => {
    setDrivers([...drivers, { id: drivers.length + 1 }]);
  };

  return (
    <Provider>
      <Container left={0} right={0} top={0} bottom={0} position="fixed">
        <Flex direction="row" gap="4" p="4">
          <Table.Root size="sm" maxWidth="400px" maxHeight="500px">
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader width="100px">ID</Table.ColumnHeader>
                <Table.ColumnHeader width="100px">Name</Table.ColumnHeader>
                <Table.ColumnHeader width="100px" textAlign="end">
                  Value
                </Table.ColumnHeader>
                <Table.ColumnHeader width="100px" textAlign="end">
                  Updated
                </Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {drivers.map((item) => (
                <Table.Row key={item.id} height="20px" maxHeight="20px">
                  {/* CODE THAT MATTERS */}
                  <SuspendingErrorBoundary
                    loadingFallback={<DriverTableRowLoading />}
                    errorFallback={<DriverTableRowError driverId={item.id} />}
                  >
                    <DriverTableRow driverId={item.id} />
                  </SuspendingErrorBoundary>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Root>
          <Button onClick={loadNextDriver}>Load Next Driver</Button>

          <AnotherTable />
        </Flex>
      </Container>
      <MockWebsocketUpdated />
    </Provider>
  );
}

export default App;

function DriverTableRowError({ driverId }: { driverId: number }) {
  return (
    <>
      <Table.Cell color="red">Error, failed to load...</Table.Cell>
      <Table.Cell></Table.Cell>
      <Table.Cell textAlign="end"></Table.Cell>
      <Table.Cell textAlign="end"></Table.Cell>
    </>
  );
}

function DriverTableRowLoading() {
  return (
    <>
      <Table.Cell>Loading...</Table.Cell>
      <Table.Cell></Table.Cell>
      <Table.Cell textAlign="end"></Table.Cell>
      <Table.Cell textAlign="end"></Table.Cell>
    </>
  );
}

function DriverTableRow({ driverId }: { driverId: number }) {
  const driver = useAtomValue(driverDataStore(driverId));

  return (
    <>
      <Table.Cell>{driver.id}</Table.Cell>
      <Table.Cell>{driver.label}</Table.Cell>
      <Table.Cell textAlign="end">{driver.value}</Table.Cell>
      <Table.Cell textAlign="end">
        {driver.timestamp.toLocaleTimeString()}
      </Table.Cell>
    </>
  );
}

function AnotherTable() {
  const [number, setNumber] = useState<number>(10);
  const [searchResults, setSearchResults] = useState<{ id: number }[]>([]);
  return (
    <Flex direction="row" gap="4">
      <Table.Root size="sm" maxWidth="400px" maxHeight="500px">
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader width="100px">ID</Table.ColumnHeader>
            <Table.ColumnHeader width="100px">Name</Table.ColumnHeader>
            <Table.ColumnHeader width="100px" textAlign="end">
              Value
            </Table.ColumnHeader>
            <Table.ColumnHeader width="100px" textAlign="end">
              Updated
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {searchResults.map((item) => (
            <Table.Row key={crypto.randomUUID()} height="20px">
              {/* CODE THAT MATTERS */}
              <SuspendingErrorBoundary
                loadingFallback={<DriverTableRowLoading />}
                errorFallback={<DriverTableRowError driverId={item.id} />}
              >
                <DriverTableRow driverId={item.id} />
              </SuspendingErrorBoundary>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      <Input
        type="number"
        defaultValue="10"
        width="200px"
        onChange={(e) => setNumber(Number(e.target.value))}
      />
      <Button
        alignSelf="flex-start"
        onClick={() => setSearchResults([...searchResults, { id: number }])}
      >
        Get Row By Id
      </Button>
    </Flex>
  );
}
