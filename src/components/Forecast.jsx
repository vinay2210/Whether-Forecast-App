import React, { useContext } from 'react';
import { WeatherContext } from '../context';
import {
  Box,
  Flex,
  Heading,
  Spacer,
  Stack,
  StackDivider,
  Text,
  Image,
  useColorModeValue,
} from '@chakra-ui/react';
import { getDay } from '../helpers/getDay';
import { getShortDate } from '../helpers/getDate';

const ForecastItem = ({ item, isCelsius }) => {
  const bg = useColorModeValue('white', 'gray.700');
  const color = useColorModeValue('gray.600', 'gray.400');
  const borderColor = useColorModeValue('gray.200', 'gray.600');

  const { date, day } = item;
  const { condition } = day;

  const minTemp = isCelsius ? day.mintemp_c : day.mintemp_f;
  const maxTemp = isCelsius ? day.maxtemp_c : day.maxtemp_f;
  const avgTemp = isCelsius ? day.avgtemp_c : day.avgtemp_f;

  return (
    <Flex
      mt={4}
      px={6}
      py={4}
      align="center"
      bg={bg}
      shadow="base"
      borderRadius="2xl"
      transitionDuration=".25s"
    >
      <Box>
        <Heading as="h3" fontSize="lg" fontWeight="medium">
          {getDay(date)}
        </Heading>
        <Text color={color}>{getShortDate(date)}</Text>
      </Box>
      <Spacer />
      <Flex align="center" lineHeight="shorter" textAlign="center">
        <Stack mr={6} spacing={0}>
          <Text fontSize="2xl">
            {Math.round(avgTemp)}&deg;
          </Text>
          <Stack
            direction="row"
            divider={<StackDivider borderColor={borderColor} />}
            color={color}
          >
            <Text>
              Min: {Math.round(minTemp)}&deg;
            </Text>
            <Text>
              Max: {Math.round(maxTemp)}&deg;
            </Text>
          </Stack>
        </Stack>
        <Image
          boxSize="50px"
          src={condition.icon}
          alt={condition.text}
        />
      </Flex>
    </Flex>
  );
};

const Forecast = () => {
  const {
    isCelsius,
    state: { forecast },
  } = useContext(WeatherContext);

  if (!forecast.length) {
    return null; // or a loading/error state
  }

  return (
    <>
      {forecast.map((item, index) => (
        <ForecastItem key={index} item={item} isCelsius={isCelsius} />
      ))}
    </>
  );
};

export default Forecast;
