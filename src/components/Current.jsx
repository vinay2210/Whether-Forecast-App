import React, { useContext } from 'react';
import { WeatherContext } from '../context';
import {
  Box,
  Flex,
  Spacer,
  Stack,
  StackDivider,
  Text,
  Image,
  Button,
  ButtonGroup,
  useColorModeValue,
} from '@chakra-ui/react';
import { getFullDate } from '../helpers/getDate';

const Current = () => {
  const {
    isCelsius,
    setIsCelsius,
    state: { current, forecast },
  } = useContext(WeatherContext);

  const date = getFullDate();

  // Light mode | Dark mode style
  const color = useColorModeValue('gray.600', 'gray.400');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  if (!current || !forecast.length) {
    return null; // or a loading/error state
  }

  const { condition } = current;
  const todayForecast = forecast[0].day;

  const temperature = isCelsius ? current.temp_c : current.temp_f;
  const minTemp = isCelsius ? todayForecast.mintemp_c : todayForecast.mintemp_f;
  const maxTemp = isCelsius ? todayForecast.maxtemp_c : todayForecast.maxtemp_f;

  return (
    <Box lineHeight="shorter">
      {/* Header: Date and Temperature Unit Toggle */}
      <Flex justify="space-between" align="center" mb={4}>
        <Stack>
          <Text fontSize="2xl" fontWeight="medium">
            Today
          </Text>
          <Text fontSize="sm" color={color}>
            {date}
          </Text>
        </Stack>
        <ButtonGroup spacing={0} variant="outline" size="sm">
          <Button
            borderRightRadius="0"
            isActive={isCelsius}
            onClick={() => setIsCelsius(true)}
          >
            &deg;C
          </Button>
          <Button
            borderLeftRadius="0"
            isActive={!isCelsius}
            onClick={() => setIsCelsius(false)}
          >
            &deg;F
          </Button>
        </ButtonGroup>
      </Flex>

      {/* Main Weather Info: Temperature and Icon */}
      <Flex align="center" mb={4}>
        <Text fontSize="6xl" fontWeight="semibold" lineHeight="shorter">
          {Math.round(temperature)}&deg;
        </Text>
        <Spacer />
        <Image
          boxSize="100px"
          src={condition.icon}
          alt={condition.text}
        />
      </Flex>

      {/* Details: Min/Max Temp and Condition Text */}
      <Flex direction="row" justify="space-between" align="center">
        <Stack
          direction="row"
          divider={<StackDivider borderColor={borderColor} />}
          spacing={3}
          color={color}
        >
          <Text>
            Min: {Math.round(minTemp)}&deg;
          </Text>
          <Text>
            Max: {Math.round(maxTemp)}&deg;
          </Text>
        </Stack>
        <Text
          minW="100px"
          textAlign="right"
          casing="capitalize"
          fontWeight="medium"
        >
          {condition.text}
        </Text>
      </Flex>
    </Box>
  );
};

export default Current;
