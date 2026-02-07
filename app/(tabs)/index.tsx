import { useRouter } from "expo-router";
import PickOrSkip from "../../components/pickOrSkip";

export default function PickOrSkipScreen() {
  const router = useRouter();

  const handleNavigateToDetails = (pickId: string) => {
    router.push({
      pathname: "/pickDetails",
      params: { pickId },
    });
  };

  return <PickOrSkip onNavigateToDetails={handleNavigateToDetails} />;
}
