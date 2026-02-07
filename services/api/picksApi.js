// Toggle between mock and real API
const USE_MOCK = true;

// Mock pick details data
const mockPickDetails = {
  "a1b2c3d4-e5f6-7890-abcd-ef1234567890": {
    cartonId: "L000000012893",
    id: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    location: "AB-12-A",
    zone: "Zone A",
    aisle: "12",
    shelf: "A",
    itemName: "Widget X-200",
    itemSKU: "WGT-X200-BLU",
    quantity: 24,
    weight: "12.5 kg",
    description: "Blue widgets for assembly line",
    notes: "Handle with care - fragile items",
  },
  "b2c3d4e5-f6g7-8901-bcde-f12345678901": {
    cartonId: "L000000012899",
    id: "b2c3d4e5-f6g7-8901-bcde-f12345678901",
    location: "AB-15-B",
    zone: "Zone A",
    aisle: "15",
    shelf: "B",
    itemName: "Gadget Pro 500",
    itemSKU: "GDG-P500-RED",
    quantity: 12,
    weight: "8.3 kg",
    description: "Red gadgets premium edition",
    notes: "Temperature sensitive - keep cool",
  },
  "c3d4e5f6-g7h8-9012-cdef-123456789012": {
    cartonId: "L000000012896",
    id: "c3d4e5f6-g7h8-9012-cdef-123456789012",
    location: "CD-23-A",
    zone: "Zone C",
    aisle: "23",
    shelf: "A",
    itemName: "Component Z-100",
    itemSKU: "CMP-Z100-GRN",
    quantity: 48,
    weight: "5.2 kg",
    description: "Green components standard size",
    notes: null,
  },
  "d4e5f6g7-h8i9-0123-defg-234567890123": {
    cartonId: "L000000012866",
    id: "d4e5f6g7-h8i9-0123-defg-234567890123",
    location: "CD-45-C",
    zone: "Zone C",
    aisle: "45",
    shelf: "C",
    itemName: "Part Assembly Kit",
    itemSKU: "PAK-ASM-001",
    quantity: 36,
    weight: "15.7 kg",
    description: "Complete assembly kit with tools",
    notes: "Heavy - use dolly for transport",
  },
  "e5f6g7h8-i9j0-1234-efgh-345678901234": {
    cartonId: "L0000000128655",
    id: "e5f6g7h8-i9j0-1234-efgh-345678901234",
    location: "EF-10-D",
    zone: "Zone E",
    aisle: "10",
    shelf: "D",
    itemName: "Electronic Module",
    itemSKU: "ELM-MOD-X50",
    quantity: 60,
    weight: "3.2 kg",
    description: "Electronic control modules",
    notes: "ESD sensitive - use anti-static handling",
  },
  "f6g7h8i9-j0k1-2345-fghi-456789012345": {
    cartonId: "L000000013393",
    id: "f6g7h8i9-j0k1-2345-fghi-456789012345",
    location: "GH-33-B",
    zone: "Zone G",
    aisle: "33",
    shelf: "B",
    itemName: "Premium Toolkit",
    itemSKU: "TLK-PRM-500",
    quantity: 18,
    weight: "22.1 kg",
    description: "Professional grade tool collection",
    notes: null,
  },
};

/**
 * Fetch pick details by ID
 * @param {string} pickId - UUID of the pick
 * @returns {Promise<Object>} Pick details object
 */
export const fetchPickDetails = async (pickId) => {
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Get mock details or return default
    const details = mockPickDetails[pickId] || {
      id: pickId,
      location: "Unknown",
      zone: "N/A",
      aisle: "N/A",
      shelf: "N/A",
      itemName: "Unknown Item",
      itemSKU: "N/A",
      quantity: 0,
      weight: "N/A",
      description: "No details available",
      notes: null,
    };

    return details;
  }

  // Real API call
  try {
    const response = await fetch(
      `https://your-backend-api.com/api/picks/${pickId}`,
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Pick Details API Error:", error);
    throw error;
  }
};

/**
 * Submit a completed pick with carton ID
 * @param {string} pickId - UUID of the pick
 * @param {string} cartonId - GSI-128 format carton ID
 * @returns {Promise<Object>} Submission result
 */
export const submitPick = async (pickId, cartonId) => {
  if (USE_MOCK) {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log("Mock: Submitted pick", { pickId, cartonId });

    return {
      success: true,
      message: "Pick submitted successfully",
      data: {
        pickId,
        cartonId,
        timestamp: new Date().toISOString(),
      },
    };
  }

  // Real API call
  try {
    const response = await fetch(
      "https://your-backend-api.com/api/picks/submit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pickId: pickId,
          cartonId: cartonId,
          timestamp: new Date().toISOString(),
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Submit Pick API Error:", error);
    throw error;
  }
};
