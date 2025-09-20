import React, { useContext, useState, useCallback } from 'react';
import { WeatherContext } from '../context';
import { useDebounce } from '../hooks/useDebounce';
import {
  InputGroup,
  InputRightElement,
  Spinner,
  Text,
  useColorModeValue,
  Center,
} from '@chakra-ui/react';
import { SearchIcon } from '@chakra-ui/icons';
import {
  AutoComplete,
  AutoCompleteInput,
  AutoCompleteItem,
  AutoCompleteList,
} from '@choc-ui/chakra-autocomplete';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 500);

  const { getForecast } = useContext(WeatherContext);
  const color = useColorModeValue('gray.400', 'gray.600');

  const fetchSuggestions = useCallback(async (searchQuery) => {
    if (!searchQuery) {
      setOptions([]);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/search.json?key=${process.env.REACT_APP_API_KEY}&q=${searchQuery}`
      );
      if (!response.ok) {
        throw new Error(response.statusText);
      }
      const data = await response.json();
      setOptions(data);
    } catch (error) {
      console.error(`Error fetching suggestions: ${error}`);
      setOptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    fetchSuggestions(debouncedQuery);
  }, [debouncedQuery, fetchSuggestions]);

  const handleSelect = (option) => {
    getForecast(option.item.value);
    setQuery(option.item.value);
  };

  return (
    <AutoComplete
      rollNavigation
      maxSuggestions={5}
      onSelectOption={handleSelect}
      emptyState={
        loading ? (
          <Center py={2}>
            <Spinner size="sm" />
          </Center>
        ) : (
          <Center py={2}>
            <Text color="gray.500">No results found.</Text>
          </Center>
        )
      }
    >
      <InputGroup>
        <AutoCompleteInput
          variant="outline"
          placeholder="Search for a city..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <InputRightElement>
          <SearchIcon color={color} />
        </InputRightElement>
      </InputGroup>
      <AutoCompleteList>
        {options.map((option) => (
          <AutoCompleteItem
            key={option.id}
            value={option.name}
            label={option.name}
            _focus={{
              bg: 'brand.400',
              color: 'white',
            }}
          >
            {option.name}, {option.country}
          </AutoCompleteItem>
        ))}
      </AutoCompleteList>
    </AutoComplete>
  );
};

export default SearchBar;
