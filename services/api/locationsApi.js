// Toggle between mock and real API
const USE_MOCK = true;

// Mock data with UUIDs
const mockLocations = [
  { id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890", location: "AB-12-A" },
  { id: "b2c3d4e5-f6g7-8901-bcde-f12345678901", location: "AB-15-B" },
  { id: "c3d4e5f6-g7h8-9012-cdef-123456789012", location: "CD-23-A" },
  { id: "d4e5f6g7-h8i9-0123-defg-234567890123", location: "CD-45-C" },
  { id: "e5f6g7h8-i9j0-1234-efgh-345678901234", location: "EF-10-D" },
  { id: "f6g7h8i9-j0k1-2345-fghi-456789012345", location: "GH-33-B" },
];

/**
 * Fetch all warehouse locations
 * @returns {Promise<Array>} Array of location objects with id and location
 */
export const fetchLocations = async () => {
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return mockLocations;
  }

  // Real API call
  try {
    const response = await fetch("https://your-backend-api.com/api/locations");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Locations API Error:", error);
    throw error;
  }
};
