import React from 'react';
import { Box, Text, useColorModeValue, VStack, HStack } from '@chakra-ui/react';

const AISummary = ({ summary }) => {
  const bg = useColorModeValue('gray.100', 'gray.600');
  const textColor = useColorModeValue('gray.600', 'gray.300');

  return (
    <Box
      mt={4}
      p={4}
      bg={bg}
      borderRadius="lg"
      shadow="sm"
    >
      <VStack align="start" spacing={2}>
        <HStack>
          <Text fontSize="lg" fontWeight="bold">AI Feel</Text>
        </HStack>
        <Text fontSize="md" fontStyle="italic">
          {summary}
        </Text>
        <Text fontSize="xs" color={textColor} alignSelf="flex-end">
          Powered by Gemini
        </Text>
      </VStack>
    </Box>
  );
};

export default AISummary;
