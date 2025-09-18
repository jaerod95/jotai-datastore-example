import { Button, Card, VStack, HStack, Heading, Text, Badge } from "@chakra-ui/react";
import { AppHeaderProps } from "../types";

export function AppHeader({ driversCount, onLoadNextDriver }: AppHeaderProps) {
  return (
    <Card.Root p="6" bg="white" shadow="sm">
      <VStack gap="4" align="start">
        <Heading size="lg" color="gray.800">
          Driver Data Management
        </Heading>
        <Text color="gray.600">
          Monitor and manage driver data in real-time
        </Text>
        <HStack gap="4">
          <Button 
            colorPalette="blue" 
            onClick={onLoadNextDriver}
            size="sm"
          >
            Load Next Driver
          </Button>
          <Badge colorPalette="green" variant="subtle">
            {driversCount} drivers loaded
          </Badge>
        </HStack>
      </VStack>
    </Card.Root>
  );
}
