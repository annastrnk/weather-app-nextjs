import {
  getWeatherIconUrl,
  formatTemperature,
  formatTime,
  formatDate,
  capitalizeFirstLetter,
  getWindDirection,
} from '../weather';

describe('weather utilities', () => {
  describe('getWeatherIconUrl', () => {
    it('should return correct icon URL', () => {
      const url = getWeatherIconUrl('01d');
      expect(url).toBe('https://openweathermap.org/img/wn/01d@2x.png');
    });
  });

  describe('formatTemperature', () => {
    it('should format temperature with degree symbol', () => {
      expect(formatTemperature(20.5)).toBe('21°C');
      expect(formatTemperature(-5.3)).toBe('-5°C');
      expect(formatTemperature(0)).toBe('0°C');
    });

    it('should round temperature to nearest integer', () => {
      expect(formatTemperature(20.4)).toBe('20°C');
      expect(formatTemperature(20.6)).toBe('21°C');
    });
  });

  describe('formatTime', () => {
    it('should format unix timestamp to time string', () => {
      const timestamp = 1609459200;
      const result = formatTime(timestamp, 0);
      expect(result).toMatch(/\d{2}:\d{2}\s(?:AM|PM)/);
    });
  });

  describe('formatDate', () => {
    it('should format unix timestamp to date string', () => {
      const timestamp = 1609459200; 
      const result = formatDate(timestamp);
      expect(result).toContain('Jan');
      expect(result).toContain('1');
    });
  });

  describe('capitalizeFirstLetter', () => {
    it('should capitalize first letter', () => {
      expect(capitalizeFirstLetter('hello')).toBe('Hello');
      expect(capitalizeFirstLetter('HELLO')).toBe('HELLO');
      expect(capitalizeFirstLetter('h')).toBe('H');
    });

    it('should handle empty string', () => {
      expect(capitalizeFirstLetter('')).toBe('');
    });
  });

  describe('getWindDirection', () => {
    it('should return correct wind direction', () => {
      expect(getWindDirection(0)).toBe('N');
      expect(getWindDirection(45)).toBe('NE');
      expect(getWindDirection(90)).toBe('E');
      expect(getWindDirection(135)).toBe('SE');
      expect(getWindDirection(180)).toBe('S');
      expect(getWindDirection(225)).toBe('SW');
      expect(getWindDirection(270)).toBe('W');
      expect(getWindDirection(315)).toBe('NW');
    });

    it('should handle 360 degrees as North', () => {
      expect(getWindDirection(360)).toBe('N');
    });
  });
});

