import { useLocalSearchParams, useRouter } from "expo-router";
import PickDetails from "../components/pickDetails";

export default function PickDetailsScreen() {
  const router = useRouter();
  const { pickId } = useLocalSearchParams<{ pickId: string }>();

  const handleCancel = () => {
    router.back();
  };

  const handleSuccess = () => {
    router.back();
  };

  return (
    <PickDetails
      pickId={pickId as string}
      onCancel={handleCancel}
      onSuccess={handleSuccess}
    />
  );
}
