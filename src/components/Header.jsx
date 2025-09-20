import { Button } from '@chakra-ui/button';
import { useColorMode } from '@chakra-ui/color-mode';
import { Flex, Heading } from '@chakra-ui/layout';
import { Box } from '@chakra-ui/react';
import SearchBar from './SearchBar';
import { SunIcon, MoonIcon } from '@chakra-ui/icons';

const Header = () => {
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <Flex
      as="header"
      align="center"
      justify="space-between"
      w="full"
      py={4}
    >
      <Heading as="h1" flex="1" fontWeight="semibold" fontSize="xl">
        Weather Forecast
      </Heading>
      <Box flex="1" w={['full', 'auto']}>
        <SearchBar />
      </Box>
      <Button
        ml={4}
        variant="ghost"
        onClick={toggleColorMode}
        aria-label={`Switch to ${
          colorMode === 'light' ? 'dark' : 'light'
        } mode`}
      >
        {colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
      </Button>
    </Flex>
  );
};

export default Header;
