import { useState } from "react";
import "./App.css";
import { Provider } from "./components/ui/provider";
import { Container, Flex, VStack } from "@chakra-ui/react";
import { DriverTable, DriverSearch } from "./components/driver";
import { AppHeader } from "./components/layout";
import MockWebsocketUpdated from "./components/MockWebsocketUpdated";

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
          <AppHeader
            driversCount={drivers.length}
            onLoadNextDriver={loadNextDriver}
          />

          {/* Main Content */}
          <Flex direction={{ base: "column", lg: "row" }} gap="6" align="start">
            {/* Primary Driver Table */}
            <DriverTable drivers={drivers} title="Active Drivers" />

            {/* Search and Results Table */}
            <DriverSearch />
          </Flex>
        </VStack>
      </Container>
      <MockWebsocketUpdated />
    </Provider>
  );
}

export default App;
