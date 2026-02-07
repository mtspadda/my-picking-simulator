import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchLocations } from "../services/api";

interface PickOrSkipProps {
  onNavigateToDetails: (pickId: string) => void;
}

export default function PickOrSkip({ onNavigateToDetails }: PickOrSkipProps) {
  const [locationQueue, setLocationQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadLocations();
  }, []);

  const loadLocations = async () => {
    try {
      setLoading(true);
      setError(null);

      const locations = await fetchLocations();
      setLocationQueue(locations);
    } catch (err) {
      console.error("Error loading locations:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePick = () => {
    if (locationQueue.length === 0) return;

    const currentLocation = locationQueue[0];

    // Call navigation callback
    onNavigateToDetails(currentLocation.id);

    // Remove from queue
    setLocationQueue(locationQueue.slice(1));
  };

  const handleSkip = () => {
    if (locationQueue.length === 0) return;

    const skippedLocation = locationQueue[0];
    console.log("Skipped:", skippedLocation);

    // Move to end of queue
    setLocationQueue([...locationQueue.slice(1), skippedLocation]);
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Loading locations...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadLocations}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Empty queue
  if (locationQueue.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>All locations picked! ✓</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadLocations}>
          <Text style={styles.buttonText}>Load More</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentLocation = locationQueue[0];

  // Main UI
  return (
    <View style={styles.container}>
      <Text style={styles.locationLabel}>Location:</Text>
      <Text style={styles.location}>{currentLocation.location}</Text>
      <Text style={styles.uuid}>
        ID: {currentLocation.id.substring(0, 8)}...
      </Text>
      <Text style={styles.counter}>{locationQueue.length} remaining</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.pickButton} onPress={handlePick}>
          <Text style={styles.buttonText}>Pick</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.buttonText}>Skip</Text>
        </TouchableOpacity>
      </View>

      {locationQueue.length > 1 && (
        <View style={styles.queuePreview}>
          <Text style={styles.queueLabel}>Next up:</Text>
          {locationQueue.slice(1, 4).map((loc, index) => (
            <Text key={index} style={styles.queueItem}>
              {loc.location}
            </Text>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  locationLabel: {
    fontSize: 16,
    color: "#666",
    marginBottom: 10,
  },
  location: {
    fontSize: 48,
    fontWeight: "bold",
    marginBottom: 5,
    fontFamily: "monospace",
  },
  uuid: {
    fontSize: 12,
    color: "#999",
    fontFamily: "monospace",
    marginBottom: 5,
  },
  counter: {
    fontSize: 14,
    color: "#999",
    marginBottom: 40,
  },
  message: {
    fontSize: 24,
    color: "#4CAF50",
    fontWeight: "bold",
    marginBottom: 20,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: "#666",
  },
  errorText: {
    fontSize: 16,
    color: "#f44336",
    marginBottom: 20,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  buttonContainer: {
    flexDirection: "column",
    gap: 20,
    marginBottom: 20,
  },
  pickButton: {
    backgroundColor: "#4c74afff",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    minWidth: 200,
    alignItems: "center",
  },
  skipButton: {
    backgroundColor: "#f44336",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    minWidth: 200,
    alignItems: "center",
  },
  retryButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  queuePreview: {
    marginTop: 20,
    alignItems: "center",
  },
  queueLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 8,
  },
  queueItem: {
    fontSize: 14,
    color: "#666",
    fontFamily: "monospace",
    marginVertical: 2,
  },
});
