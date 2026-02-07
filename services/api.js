// Toggle between mock and real API
const USE_MOCK = true;

// Mock data for testing
const mockLocations = [
  'AB-12-A',
  'AB-15-B',
  'CD-23-A',
  'CD-45-C',
  'EF-10-D',
  'GH-33-B'
];

export const fetchLocations = async () => {
  if (USE_MOCK) {
    // Simulate network delay (500ms-1500ms)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate occasional error (10% chance) - optional
    // if (Math.random() < 0.1) {
    //   throw new Error('Mock network error');
    // }
    
    return mockLocations;
  }
  
  // Real API call (when USE_MOCK = false)
  try {
    const response = await fetch('https://your-api.com/api/locations');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Adjust based on your API response structure:
    // If API returns: { locations: [...] }
    return data.locations;
    
    // If API returns array directly: [...]
    // return data;
    
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// You can add more API functions here later
export const submitPickedLocation = async (location) => {
  if (USE_MOCK) {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Mock: Submitted picked location:', location);
    return { success: true };
  }
  
  // Real API call
  const response = await fetch('https://your-api.com/api/locations/pick', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ location }),
  });
  
  return response.json();
};