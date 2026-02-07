import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchPickDetails, submitPick } from "../services/api";

interface PickDetailsProps {
  pickId: string;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function PickDetails({
  pickId,
  onCancel,
  onSuccess,
}: PickDetailsProps) {
  const [pickData, setPickData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartonId, setCartonId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (pickId) {
      loadPickDetails();
    }
  }, [pickId]);

  const loadPickDetails = async () => {
    try {
      setLoading(true);
      setError(null);

      const details = await fetchPickDetails(pickId);
      setPickData(details);
    } catch (err: any) {
      console.error("Error loading pick details:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!cartonId.trim()) {
      Alert.alert("Error", "Please enter a carton ID");
      return;
    }

    try {
      setSubmitting(true);

      const result = await submitPick(pickId, cartonId);
      console.log("Pick submitted:", result);

      Alert.alert("Success", "Pick completed successfully!", [
        { text: "OK", onPress: onSuccess },
      ]);
    } catch (err: any) {
      console.error("Error submitting pick:", err);
      Alert.alert("Error", "Failed to submit pick. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4CAF50" />
        <Text style={styles.loadingText}>Loading pick details...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadPickDetails}>
          <Text style={styles.buttonText}>Retry</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!pickData) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No data available</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Pick Details</Text>
        <Text style={styles.location}>{pickData.location}</Text>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Carton ID (GSI-128):</Text>
        <TextInput
          style={styles.input}
          value={cartonId}
          onChangeText={setCartonId}
          placeholder="(00)123456789012345678"
          placeholderTextColor="#999"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.inputLabel}>Destination:</Text>
        <TextInput
          style={styles.input}
          value={cartonId}
          onChangeText={setCartonId}
          placeholder="900SHPSTGFLOOR"
          placeholderTextColor="#999"
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <View style={styles.detailsCard}>
        <DetailRow label="Zone" value={pickData.zone} />
        <DetailRow label="Aisle" value={pickData.aisle} />
        <DetailRow label="Shelf" value={pickData.shelf} />
        <DetailRow label="Cartoon Id" value={pickData.cartonId} />
      </View>

      <View style={styles.detailsCard}>
        <Text style={styles.sectionTitle}>Item Information</Text>
        <DetailRow label="Item Name" value={pickData.itemName} />
        <DetailRow label="SKU" value={pickData.itemSKU} />
        <DetailRow label="Quantity" value={pickData.quantity.toString()} />
        <DetailRow label="Weight" value={pickData.weight} />
      </View>

      {pickData.description && (
        <View style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{pickData.description}</Text>
        </View>
      )}

      {pickData.notes && (
        <View style={styles.notesCard}>
          <Text style={styles.notesTitle}>⚠️ Notes</Text>
          <Text style={styles.notes}>{pickData.notes}</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.submitButton, submitting && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={submitting}
        >
          {submitting ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Complete Pick</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.cancelButton, submitting && styles.buttonDisabled]}
          onPress={onCancel}
          disabled={submitting}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}:</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    padding: 20,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  location: {
    fontSize: 36,
    fontWeight: "bold",
    fontFamily: "monospace",
    color: "#0076d6ff",
  },
  detailsCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 12,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  detailLabel: {
    fontSize: 14,
    color: "#666",
    fontWeight: "500",
  },
  detailValue: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
    fontFamily: "monospace",
  },
  description: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },
  notesCard: {
    backgroundColor: "#FFF3E0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#FF9800",
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#E65100",
    marginBottom: 8,
  },
  notes: {
    fontSize: 14,
    color: "#E65100",
    lineHeight: 20,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    fontWeight: "500",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    fontFamily: "monospace",
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: "#4c74afff",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "#757575",
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  retryButton: {
    backgroundColor: "#2196F3",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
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
  },
});
