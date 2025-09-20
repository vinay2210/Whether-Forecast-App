import React, { useContext, useEffect, useState } from 'react';
import { WeatherContext } from '../context';
import { Box, Center, Text, VStack } from '@chakra-ui/react';
import getAISummary from '../helpers/getAISummary';
import AISummary from './AISummary';
import { useColorModeValue } from '@chakra-ui/color-mode';
import Current from './Current';
import Detail from './Detail';
import Forecast from './Forecast';
import { Spinner } from '@chakra-ui/spinner';

const Content = () => {
  const {
    state: { isLoading, error, current },
  } = useContext(WeatherContext);
  const [aiSummary, setAiSummary] = useState('');

  useEffect(() => {
    if (current) {
      getAISummary(current).then(summary => {
        setAiSummary(summary);
      });
    }
  }, [current]);

  const bg = useColorModeValue('white', 'gray.700');

  const renderContent = () => {
    if (isLoading) {
      return (
        <Center h="200px">
          <Spinner size="xl" thickness="6px" color="brand.400" />
        </Center>
      );
    }

    if (error) {
      return (
        <Center h="200px">
          <Text color="red.500">{error}</Text>
        </Center>
      );
    }

    if (!current) {
      return (
        <Center h="200px">
          <VStack>
            <Text fontSize="xl">Welcome to Weather Forecast!</Text>
            <Text>Search for a city to get started.</Text>
          </VStack>
        </Center>
      );
    }

    return (
      <>
        <Current />
        <Detail />
      </>
    );
  };

  return (
    <>
      <Box
        mt={4}
        p={6}
        bg={bg}
        shadow="base"
        borderRadius="2xl"
        transitionDuration=".25s"
        w="full"
      >
        {renderContent()}
      </Box>
      {!isLoading && !error && current && (
        <>
          {aiSummary && <AISummary summary={aiSummary} />}
          <Forecast />
        </>
      )}
    </>
  );
};

export default Content;
