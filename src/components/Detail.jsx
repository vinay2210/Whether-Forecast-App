import React, { useContext } from 'react';
import { Grid, GridItem, Text, useColorModeValue } from '@chakra-ui/react';
import { WeatherContext } from '../context';

const DetailItem = ({ title, value, unit }) => {
  const color = useColorModeValue('gray.600', 'gray.400');
  return (
    <GridItem>
      <Text fontSize="sm" color={color} textAlign="center" isTruncated>
        {title}
      </Text>
      <Text fontSize="xl" fontWeight="bold" textAlign="center">
        {value}
        {unit && (
          <Text as="span" fontSize="sm" fontWeight="normal">
            {unit}
          </Text>
        )}
      </Text>
    </GridItem>
  );
};

const Detail = () => {
  const {
    isCelsius,
    state: { current },
  } = useContext(WeatherContext);

  if (!current) {
    return null; // or a loading/error state
  }

  const feelsLike = isCelsius ? current.feelslike_c : current.feelslike_f;

  return (
    <Grid mt={8} templateColumns="repeat(4, 1fr)" gap={2}>
      <DetailItem title="Feels Like" value={Math.round(feelsLike)} unit="&deg;" />
      <DetailItem title="Wind" value={current.wind_kph} unit=" km/h" />
      <DetailItem title="Precipitation" value={current.precip_in} unit=" in" />
      <DetailItem title="Humidity" value={current.humidity} unit="%" />
    </Grid>
  );
};

export default Detail;
